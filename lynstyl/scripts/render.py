import numpy as np, cv2, json, subprocess, sys, math
from PIL import Image, ImageDraw, ImageFont

S = "/tmp/claude-0/s/596493301175/scratchpad"
U = "/root/.claude/uploads/1880d164-d5a3-5b99-be79-028862b98c69"
W, H, FPS = 1080, 1920, 30
TEMPO = 1.06
END = 30.2
rng = np.random.default_rng(3)

ROYAL = np.array([0x12, 0x30, 0x8A], np.float32)
NIGHT = np.array([0x0A, 0x1A, 0x4F], np.float32)
GOLD = np.array([0xD4, 0xA2, 0x4C], np.float32)
AMBER = np.array([0xE8, 0x89, 0x2B], np.float32)
CREAM = np.array([0xF5, 0xEF, 0xE3], np.float32)
GOLD_HI = np.array([250, 226, 160], np.float32)
GOLD_DK = np.array([150, 98, 34], np.float32)

F = lambda n: f"{S}/fonts/{n}.ttf"

# ---------------------------------------------------------------- words
words = json.load(open(f"{S}/words.json"))
words = [(w, a / TEMPO, b / TEMPO) for w, a, b in words]


def wt(token, occ=1, end=False):
    c = 0
    for w, a, b in words:
        if w.lower().strip(",.?!") == token.lower().strip(",.?!"):
            c += 1
            if c == occ:
                return b if end else a
    raise KeyError(token)


# ---------------------------------------------------------------- helpers
def ease(x):
    x = min(max(x, 0.0), 1.0)
    return x * x * (3 - 2 * x)


def ease_out(x):
    x = min(max(x, 0.0), 1.0)
    return 1 - (1 - x) ** 3


def over(dst, rgba, x, y, alpha=1.0):
    """composite straight-alpha float RGBA (h,w,4 0..1 alpha) onto dst float RGB at x,y"""
    h, w = rgba.shape[:2]
    x0, y0 = max(0, x), max(0, y)
    x1, y1 = min(W, x + w), min(H, y + h)
    if x1 <= x0 or y1 <= y0:
        return
    src = rgba[y0 - y:y1 - y, x0 - x:x1 - x]
    a = src[..., 3:4] * alpha
    dst[y0:y1, x0:x1] = dst[y0:y1, x0:x1] * (1 - a) + src[..., :3] * a


def gold_grad(h):
    t = np.linspace(0, 1, h)[:, None]
    c = np.where(t < 0.45, GOLD_HI + (GOLD - GOLD_HI) * (t / 0.45),
                 GOLD + (GOLD_DK - GOLD) * ((t - 0.45) / 0.55))
    return c


def text_rgba(runs, tracking=0, shadow=True, pad=40):
    """runs: list of (text, fontname, size, color) on one line -> float RGBA"""
    items = []
    for txt, fn, sz, col in runs:
        f = ImageFont.truetype(F(fn), sz)
        items.append((txt, f, col))
    asc = max(it[1].getmetrics()[0] for it in items)
    desc = max(it[1].getmetrics()[1] for it in items)
    # measure
    def adv(t, f):
        return f.getlength(t)
    total = 0
    for txt, f, col in items:
        for ch in txt:
            total += adv(ch, f) + tracking
    total -= tracking
    w = int(total + 2 * pad)
    h = int(asc + desc + 2 * pad)
    mask = Image.new("L", (w, h), 0)
    cols = np.zeros((h, w, 3), np.float32)
    x = pad
    for txt, f, col in items:
        m = Image.new("L", (w, h), 0)
        d = ImageDraw.Draw(m)
        x0 = x
        for ch in txt:
            d.text((x, pad + asc), ch, font=f, fill=255, anchor="ls")
            x += adv(ch, f) + tracking
        mm = np.array(m, np.float32) / 255
        if isinstance(col, str) and col == "gold":
            cc = np.broadcast_to(gold_grad(h)[:, None, :][:, 0][:, None, :], (h, w, 3))
            # gold gradient relative to glyph box
            g = np.zeros((h, 1, 3), np.float32)
            top, bot = pad + 0.12 * asc, pad + asc
            tt = np.clip((np.arange(h) - top) / (bot - top), 0, 1)
            gg = np.where(tt[:, None] < 0.45, GOLD_HI + (GOLD - GOLD_HI) * (tt[:, None] / 0.45),
                          GOLD + (GOLD_DK * 1.15 - GOLD) * ((tt[:, None] - 0.45) / 0.55))
            cc = np.broadcast_to(gg[:, None, :], (h, w, 3))
        else:
            cc = np.broadcast_to(np.array(col, np.float32), (h, w, 3))
        cols = cols * (1 - mm[..., None]) + cc * mm[..., None]
        mask = Image.fromarray(np.maximum(np.array(mask), np.array(m)))
    a = np.array(mask, np.float32) / 255
    out = np.dstack([cols, a])
    if shadow:
        sh = cv2.GaussianBlur(a, (0, 0), 10) * 0.55
        sh = np.roll(sh, 5, axis=0)
        base = np.dstack([np.zeros((h, w, 3), np.float32), sh])
        # composite text over shadow
        aa = a[..., None]
        rgb = cols * aa
        alpha = aa + sh[..., None] * (1 - aa)
        rgb = rgb / np.maximum(alpha, 1e-4)
        out = np.dstack([rgb, alpha[..., 0]])
    return out


class Txt:
    def __init__(self, runs, cx, cy, t0, t1, tracking=0, rise=26, blur=7, fade=0.22, shadow=True, anchor="c", fout=0.15):
        self.img = text_rgba(runs, tracking, shadow)
        self.cx, self.cy, self.t0, self.t1 = cx, cy, t0, t1
        self.rise, self.blur, self.fade, self.fout = rise, blur, fade, fout

    def draw(self, fr, t):
        if t < self.t0 or t > self.t1:
            return
        k = ease_out((t - self.t0) / self.fade)
        ko = ease((self.t1 - t) / self.fout) if self.fout > 0 else 1.0
        a = min(k, ko)
        if a <= 0:
            return
        img = self.img
        b = self.blur * (1 - k)
        if b > 0.4:
            img = cv2.GaussianBlur(img, (0, 0), b)
        h, w = img.shape[:2]
        y = int(self.cy - h / 2 + self.rise * (1 - k))
        x = int(self.cx - w / 2)
        over(fr, img, x, y, a)


# ---------------------------------------------------------------- backgrounds
def make_velvet(w, h, seed=1):
    r = np.random.default_rng(seed)
    xs = np.arange(w)[None, :].astype(np.float32)
    ys = np.arange(h)[:, None].astype(np.float32)
    s = np.zeros((h, w), np.float32)
    for k in range(7):
        fr = r.uniform(0.004, 0.018)
        ph = r.uniform(0, 6.28)
        wob = r.uniform(20, 90) * np.sin(ys * r.uniform(0.001, 0.003) + r.uniform(0, 6))
        s += np.sin((xs + wob) * fr + ph) * r.uniform(0.4, 1.0)
    s = (s - s.min()) / (s.max() - s.min())
    s = s ** 1.4
    lowf = cv2.resize(r.random((8, 5)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    s = s * 0.75 + lowf * 0.25
    c = NIGHT[None, None] * (1 - s[..., None]) + ROYAL[None, None] * s[..., None]
    c += (np.clip(s - 0.75, 0, 1) * 2.2)[..., None] * np.array([40, 70, 150], np.float32)
    grain = r.normal(0, 1, (h, w)).astype(np.float32)
    grain = cv2.GaussianBlur(grain, (0, 0), 0.7) * 3.0
    c += grain[..., None]
    # vignette
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((xx - w / 2) / (w * 0.75)) ** 2 + ((yy - h / 2) / (h * 0.7)) ** 2)
    c *= (1 - 0.45 * np.clip(d, 0, 1) ** 2)[..., None]
    return np.clip(c, 0, 255)


def make_satin(w, h, seed=5):
    """gold satin drape RGBA covering top-left corner"""
    r = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    # fold coordinate perpendicular to diagonal
    u = (xx * 0.8 - yy * 0.6)
    v = (xx * 0.6 + yy * 0.8)
    s = np.zeros((h, w), np.float32)
    for k in range(6):
        s += np.sin(u * r.uniform(0.018, 0.045) + np.sin(v * r.uniform(0.003, 0.008) + k) * r.uniform(1.5, 4) + r.uniform(0, 6)) * r.uniform(0.4, 1)
    s = (s - s.min()) / (s.max() - s.min())
    s = np.clip((s - 0.5) * 1.5 + 0.5, 0, 1)
    hi = np.clip((s - 0.72) / 0.28, 0, 1) ** 1.5
    c = np.where(s[..., None] < 0.5, GOLD_DK[None, None] * 0.55 + (GOLD - GOLD_DK * 0.55) * (s[..., None] / 0.5),
                 GOLD + (GOLD_HI - GOLD) * ((s[..., None] - 0.5) / 0.5))
    c = c + hi[..., None] * 70
    # mask: curved edge from (0, h*0.95) to (w*0.95, 0)
    edge = (xx / (w * 0.95)) ** 1.6 + (yy / (h * 0.95)) ** 1.6
    wav = 0.04 * np.sin(np.arctan2(yy, xx) * 9)
    a = np.clip((1 + wav - edge) / 0.05, 0, 1)
    a = cv2.GaussianBlur(a, (0, 0), 3)
    # inner shadow near edge
    shade = np.clip((1 + wav - edge) / 0.25, 0, 1)
    c = c * (0.55 + 0.45 * shade[..., None])
    return np.dstack([np.clip(c, 0, 255), a]).astype(np.float32)


print("building backgrounds", flush=True)
VELVET = make_velvet(W + 200, H + 200, 2)
SATIN = make_satin(900, 820)
SATIN_BLUR = cv2.GaussianBlur(SATIN, (0, 0), 14)
SATIN_SHADOW = None


def velvet_bg(t, drift=0.0):
    ox = int(100 + 60 * math.sin(t * 0.25 + drift))
    oy = int(100 + 40 * math.cos(t * 0.2 + drift))
    return VELVET[oy:oy + H, ox:ox + W].copy()


def satin_layer(fr, t, t0, blur=False, glide=True):
    k = ease_out((t - t0) / 1.4) if glide else 1
    img = SATIN_BLUR if blur else SATIN
    x = int(-470 + 150 * k + 10 * math.sin(t * 0.7))
    y = int(-450 + 130 * k + 8 * math.cos(t * 0.6))
    # soft shadow of the drape
    over(fr, np.dstack([np.zeros(img.shape[:2] + (3,), np.float32), cv2.GaussianBlur(img[..., 3], (0, 0), 25) * 0.35]), x + 25, y + 30)
    over(fr, img, x, y, 1.0 if not blur else 0.85)


# ---------------------------------------------------------------- video sources
def load(path):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True)
    a = np.frombuffer(p.stdout, np.uint8).reshape(-1, 720, 1280, 3)
    return a


print("loading videos", flush=True)
V2 = load(f"{U}/4e1e6985-gemini_generated_video_9f526f75.mp4")  # real dress
V1 = load(f"{U}/b8b7c1f9-gemini_generated_video_ad863869.mp4")  # 3 creations


def vframe(V, ts):
    i = int(np.clip(round(ts * 24), 0, len(V) - 1))
    return V[i]


def sharpen(img, amt=0.6, sig=1.4):
    bl = cv2.GaussianBlur(img, (0, 0), sig)
    return cv2.addWeighted(img, 1 + amt, bl, -amt, 0)


def fullbleed(V, ts, cx, zoom=1.0, cy=0.5, blur=0):
    fr = vframe(V, ts)
    cw = 720 * W / H / zoom
    ch = 720 / zoom
    x0 = np.clip(cx * 1280 - cw / 2, 0, 1280 - cw)
    y0 = np.clip(cy * 720 - ch / 2, 0, 720 - ch)
    M = np.array([[W / cw, 0, -x0 * W / cw], [0, H / ch, -y0 * H / ch]], np.float32)
    out = cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    out = sharpen(out, 0.55, 1.6).astype(np.float32)
    if blur > 0.3:
        out = cv2.GaussianBlur(out, (0, 0), blur)
    return out


def banded(V, ts, cx, cw, by, zoom=1.0):
    """video band of width W showing crop width cw, top at by. Background = blurred tinted version."""
    fr = vframe(V, ts)
    cw2 = cw / zoom
    ch = 720 / zoom
    sc = W / cw2
    bh = int(720 * sc * zoom) if False else int(ch * sc)
    x0 = np.clip(cx * 1280 - cw2 / 2, 0, 1280 - cw2)
    y0 = (720 - ch) / 2
    M = np.array([[sc, 0, -x0 * sc], [0, sc, -y0 * sc]], np.float32)
    band = cv2.warpAffine(fr, M, (W, bh), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    band = sharpen(band, 0.5, 1.5).astype(np.float32)
    # background
    small = cv2.resize(fr, (160, 90), interpolation=cv2.INTER_AREA).astype(np.float32)
    bg = cv2.resize(small[:, int(80 - 25):int(80 + 25)], (W, H), interpolation=cv2.INTER_CUBIC)
    bg = cv2.GaussianBlur(bg, (0, 0), 30)
    bg = bg * 0.35 + NIGHT * 0.65
    bg = bg * 0.8
    fr2 = bg
    y1 = min(H, by + bh)
    fr2[by:y1] = band[:y1 - by]
    # feathered edge + gold hairlines
    for yy, d in ((by, 1), (y1, -1)):
        for i in range(24):
            r = yy + d * i if d > 0 else yy - 1 - i
            if 0 <= r < H:
                f = (1 - i / 24) * 0.55
                fr2[r] = fr2[r] * (1 - f) + bg[r] * f
        r = yy if d > 0 else yy - 2
        fr2[max(r, 0):r + 2, 60:W - 60] = fr2[max(r, 0):r + 2, 60:W - 60] * 0.2 + GOLD * 0.8
    return fr2


# ---------------------------------------------------------------- the girl
def load_cut(n):
    im = np.array(Image.open(f"{S}/cut/{n}_cut.png")).astype(np.float32)
    im[..., :3] = im[..., :3]
    im[..., 3] /= 255
    a = im[..., 3]
    ys, xs = np.where(a > 0.5)
    return im[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy()


GIRL = {n: load_cut(n) for n in ("fille1", "fille2")}
HALO = None


def girl_scene(n, t, t0, from_right=True, text_top=True):
    fr = velvet_bg(t)
    satin_layer(fr, t, t0 - 1.0, blur=True, glide=False)
    g = GIRL[n]
    gh, gw = g.shape[:2]
    target_h = 1330
    z = 1.0 + 0.06 * min(max((t - t0) / 2.4, 0), 1)
    s = target_h / gh * z
    nw, nh = int(gw * s), int(gh * s)
    img = cv2.resize(g, (nw, nh), interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC)
    img[..., 3] = np.clip(img[..., 3], 0, 1)
    k = ease_out((t - t0) / 0.6)
    feet_y = 1745
    x = int(W / 2 - nw / 2 + (1 if from_right else -1) * 90 * (1 - k))
    y = feet_y - nh
    # warm halo
    yy, xx = np.ogrid[0:H, 0:W]
    cy = y + nh * 0.42
    d = np.sqrt(((xx - W / 2) / 520.0) ** 2 + ((yy - cy) / 820.0) ** 2)
    halo = np.clip(1 - d, 0, 1) ** 2 * 0.22 * k
    fr += halo[..., None] * (GOLD * 1.1 - fr) * 0.9
    # ground shadow
    sh = np.zeros((H, W), np.float32)
    bw = nw * 0.46
    cv2.ellipse(sh, (int(W / 2 + (x - (W / 2 - nw / 2))), feet_y - 6), (int(bw), 34), 0, 0, 360, 1, -1)
    sh = cv2.GaussianBlur(sh, (0, 0), 22) * 0.75
    sh2 = np.zeros((H, W), np.float32)
    cv2.ellipse(sh2, (int(W / 2 + (x - (W / 2 - nw / 2))), feet_y - 2), (int(bw * 0.7), 12), 0, 0, 360, 1, -1)
    sh += cv2.GaussianBlur(sh2, (0, 0), 7) * 0.5
    fr *= (1 - np.clip(sh, 0, 0.85) * k)[..., None]
    over(fr, img, x, y, k ** 0.6)
    return fr


# ---------------------------------------------------------------- end card graphics
LOGO = np.array(Image.open(f"{S}/assets/logo.png")).astype(np.float32)
LOGO[..., 3] /= 255
lw = 660
LOGO = cv2.resize(LOGO, (lw, int(LOGO.shape[0] * lw / LOGO.shape[1])), interpolation=cv2.INTER_AREA)


def pill_rgba(lines, fn="Cinzel-600", size=35, padx=56, pady=30, gap=14):
    imgs = [text_rgba([(l, fn, size, "gold")], tracking=2, shadow=False, pad=8) for l in lines]
    tw = max(i.shape[1] for i in imgs)
    th = sum(i.shape[0] for i in imgs) + gap * (len(imgs) - 1)
    w, h = tw + 2 * padx, th + 2 * pady
    m = Image.new("L", (w * 2, h * 2), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle((3, 3, w * 2 - 4, h * 2 - 4), radius=h, outline=255, width=5)
    m = np.array(m.resize((w, h), Image.LANCZOS), np.float32) / 255
    out = np.zeros((h, w, 4), np.float32)
    out[..., :3] = GOLD
    out[..., 3] = m
    # small diamonds at left/right
    for cx in (0 + 2, w - 3):
        pass
    y = pady
    for i in imgs:
        x = (w - i.shape[1]) // 2
        sub = out[y:y + i.shape[0], x:x + i.shape[1]]
        a = i[..., 3:4]
        sub[..., :3] = sub[..., :3] * (1 - a) * (sub[..., 3:4] > 0) + i[..., :3] * a + sub[..., :3] * (1 - a) * (sub[..., 3:4] <= 0)
        sub[..., 3:4] = np.maximum(sub[..., 3:4], a)
        y += i.shape[0] + gap
    # translucent navy fill inside
    fill = Image.new("L", (w * 2, h * 2), 0)
    ImageDraw.Draw(fill).rounded_rectangle((8, 8, w * 2 - 9, h * 2 - 9), radius=h - 4, fill=255)
    fill = np.array(fill.resize((w, h), Image.LANCZOS), np.float32) / 255
    base = np.zeros((h, w, 4), np.float32)
    base[..., :3] = NIGHT * 0.8
    base[..., 3] = fill * 0.55
    a = out[..., 3:4]
    rgb = out[..., :3] * a + base[..., :3] * base[..., 3:4] * (1 - a)
    al = a + base[..., 3:4] * (1 - a)
    return np.dstack([rgb / np.maximum(al, 1e-4), al[..., 0]])


def icon_rgba(kind, size=56):
    s = size * 4
    m = Image.new("L", (s, s), 0)
    d = ImageDraw.Draw(m)
    lw_ = 10
    d.ellipse((4, 4, s - 5, s - 5), outline=255, width=lw_)
    c = s / 2
    if kind == "pin":
        d.ellipse((c - 38, c - 62, c + 38, c + 14), outline=255, width=lw_)
        d.polygon([(c - 33, c - 6), (c + 33, c - 6), (c, c + 62)], fill=255)
        d.ellipse((c - 30, c - 54, c + 30, c + 6), fill=0)
        d.ellipse((c - 38, c - 62, c + 38, c + 14), outline=255, width=lw_)
        d.ellipse((c - 13, c - 37, c + 13, c - 11), fill=255)
    elif kind == "phone":
        d.rounded_rectangle((c - 34, c - 62, c + 34, c + 62), radius=14, outline=255, width=lw_)
        d.line((c - 14, c + 42, c + 14, c + 42), fill=255, width=lw_)
    elif kind == "mail":
        d.rectangle((c - 62, c - 40, c + 62, c + 40), outline=255, width=lw_)
        d.line((c - 60, c - 38, c, c + 8, c + 60, c - 38), fill=255, width=lw_, joint="curve")
    m = np.array(m.resize((size, size), Image.LANCZOS), np.float32) / 255
    out = np.zeros((size, size, 4), np.float32)
    out[..., :3] = GOLD
    out[..., 3] = m
    return out


def ornament_rgba(w=560):
    s = 3
    m = Image.new("L", (w * s, 40 * s), 0)
    d = ImageDraw.Draw(m)
    cy = 20 * s
    d.line((0, cy, w * s / 2 - 40 * s, cy), fill=255, width=2 * s)
    d.line((w * s / 2 + 40 * s, cy, w * s, cy), fill=255, width=2 * s)
    cx = w * s / 2
    for dx, r in ((0, 14), (-26, 7), (26, 7)):
        x = cx + dx * s
        rr = r * s
        d.polygon([(x, cy - rr), (x + rr, cy), (x, cy + rr), (x - rr, cy)], outline=255, fill=255 if r == 7 else 0, width=2 * s)
    m = np.array(m.resize((w, 40), Image.LANCZOS), np.float32) / 255
    out = np.zeros((40, w, 4), np.float32)
    out[..., :3] = GOLD
    out[..., 3] = m
    return out


PILL = pill_rgba(["LA HAUTE COUTURE", "AUX ALLURES D'ANTAN ET DE MODERNITÉ"])
ICONS = {k: icon_rgba(k, 62) for k in ("pin", "phone", "mail")}
ORN = ornament_rgba()


def fade_el(fr, img, cx, cy, t, t0, rise=20, dur=0.35):
    if t < t0:
        return
    k = ease_out((t - t0) / dur)
    h, w = img.shape[:2]
    over(fr, img, int(cx - w / 2), int(cy - h / 2 + rise * (1 - k)), k)


# ---------------------------------------------------------------- timeline
T_SALLE_END = wt("salle", end=True)
T_TOUT = wt("tout")
CUT1 = T_SALLE_END + 0.0            # hard cut -> silence -> "tout le monde se tait"
T_LES = wt("Les")
P2 = T_LES - 0.12
T_CHEZ = wt("Chez")
P3a = T_CHEZ - 0.10
P3b = wt("pièce") - 0.06
P4 = wt("le", 4) - 0.06              # "Le panne"
T_NDOP = wt("le", 5) - 0.04          # "le nedop"
T_TOGHU = wt("le", 6) - 0.04         # "le togoût"
T_TRAD = wt("la", 2) - 0.04          # "la tradition"
T_ALLURE = wt("'allure")
T_ET = wt("Et") - 0.06
T_ANNIV = wt("Anniversaire") - 0.08
T_MARIAGE = wt("mariage") - 0.08
T_CULTE = wt("culte") - 0.08
P5 = wt("Pour") - 0.08
T_SIX = wt("6", 1)
P6 = wt("Line", 2) - 0.10
T_LA_HC = wt("la", 4)
T_NDOG = wt("Un") + 0.15
T_APPEL = wt("Appelez")
T_50 = wt("50")
T_END_VO = wt("49.", end=True)
print({k: round(v, 2) for k, v in dict(CUT1=CUT1, P2=P2, P3a=P3a, P3b=P3b, P4=P4, NDOP=T_NDOP, TOGHU=T_TOGHU, TRAD=T_TRAD, ET=T_ET, ANNIV=T_ANNIV, MAR=T_MARIAGE, CULTE=T_CULTE, P5=P5, P6=P6, LAHC=T_LA_HC, NDOG=T_NDOG, APPEL=T_APPEL, END_VO=T_END_VO).items()}, flush=True)

GOLDC, CR = "gold", tuple(CREAM)
TX = []
# hook words
def line_words(ws, y, size, times):
    f = ImageFont.truetype(F("Playfair-700"), size)
    sp = f.getlength(" ")
    widths = [f.getlength(w) for w in ws]
    total = sum(widths) + sp * 1.5 * (len(ws) - 1)
    x = W / 2 - total / 2
    out = []
    for w, wd, t0 in zip(ws, widths, times):
        out.append(Txt([(w, "Playfair-700", size, GOLDC)], x + wd / 2, y, t0, CUT1, rise=30, fout=0))
        x += wd + sp * 1.5
    return out
TX += line_words(["Le", "jour"], 215, 138, [wt("Le", 1), wt("jour")])
TX += line_words(["où", "elle"], 365, 138, [wt("où"), wt("elle")])
TX += [Txt([("entre…", "Playfair-700", 170, GOLDC)], 540, 1650, wt("entre"), CUT1, rise=30, fout=0)]
TX += [Txt([("tout le monde", "Playfair-700", 118, GOLDC)], 540, 880, CUT1 + 0.02, P2, rise=0, blur=0, fade=0.01, fout=0),
       Txt([("se tait.", "Playfair-700", 118, CR)], 540, 1040, CUT1 + 0.02, P2, rise=0, blur=0, fade=0.01, fout=0)]
# P2 low texts
TX += [Txt([("Les ", "Playfair-700", 92, CR), ("fêtes", "Playfair-700", 92, GOLDC), (" arrivent.", "Playfair-700", 92, CR)], 540, 1680, T_LES, wt("c'", 1) - 0.05 if False else wt("c") - 0.02),
       Txt([("PROFITEZ-EN.", "Cinzel-700", 96, GOLDC)], 540, 1680, wt("c"), P3a, tracking=6)]
# P3
TX += [Txt([("SUR MESURE.", "Cinzel-700", 104, GOLDC)], 540, 215, wt("cousue"), P3b, tracking=6),
       Txt([("Pièce ", "Playfair-700", 96, CR), ("par", "Playfair-700", 96, GOLDC), (" pièce.", "Playfair-700", 96, CR)], 540, 215, P3b + 0.04, P4)]
# P4
TX += [Txt([("PAGNE.", "Cinzel-700", 130, GOLDC)], 540, 1690, P4 + 0.08, T_NDOP, tracking=10, rise=18),
       Txt([("NDOP.", "Cinzel-700", 130, GOLDC)], 540, 1690, T_NDOP + 0.04, T_TOGHU, tracking=10, rise=18),
       Txt([("TOGHU.", "Cinzel-700", 130, GOLDC)], 540, 1690, T_TOGHU + 0.04, T_TRAD, tracking=10, rise=18),
       Txt([("Tradition.", "Playfair-700", 110, CR)], 540, 1640, wt("tradition") - 0.05, T_ET),
       Txt([("Modernité.", "Playfair-700", 110, GOLDC)], 540, 1790, T_ALLURE, T_ET),
       Txt([("Et après les ", "Playfair-700", 92, CR), ("fêtes", "Playfair-700", 92, GOLDC), (" ?", "Playfair-700", 92, CR)], 540, 1760, wt("Et"), T_ANNIV),
       Txt([("ANNIVERSAIRE.", "Cinzel-700", 100, GOLDC)], 540, 215, wt("Anniversaire"), T_MARIAGE, tracking=6, rise=18),
       Txt([("MARIAGE.", "Cinzel-700", 112, GOLDC)], 540, 1770, wt("mariage"), T_CULTE, tracking=8, rise=18),
       Txt([("DIMANCHE.", "Cinzel-700", 104, GOLDC)], 540, 215, wt("culte"), P5, tracking=8, rise=18)]
# P5
TX += [Txt([("POUR LES FILLES DE", "Inter-400", 40, CR)], 540, 1405, wt("Pour"), P6, tracking=10, shadow=False),
       Txt([("6 – 12 ANS", "Cinzel-700", 168, GOLDC)], 540, 1560, T_SIX - 0.05, P6, tracking=6, rise=10, blur=10, fade=0.3)]
# P6 info lines
INFO_FONT = "Inter-300"
TX_END = []
info = [("pin", "Ndogpassi, Bon Blanc – Douala", T_NDOG, 1380),
        ("phone", "671 445 049  /  690 546 111", T_APPEL, 1480),
        ("mail", "lynstyl@gmail.com", T_50, 1580)]
INFO_IMGS = [(k, text_rgba([(s, INFO_FONT, 48, CR)], tracking=1, shadow=False, pad=10), t0, y) for k, s, t0, y in info]
TAG = text_rgba([("HAUTE COUTURE  •  CRÉATION  •  ÉLÉGANCE", "Inter-500", 30, GOLDC)], tracking=7, shadow=False, pad=8)
T_TAG = T_50 + 0.55

SHOTS = []


def scene_at(t):
    # returns frame float32
    if t < CUT1:
        # hook: laçage close-up, blur -> sharp, slow push
        b = 22 * (1 - ease((t - 0.0) / 0.9))
        fr = fullbleed(V2, 0.15 + t * 0.85, 0.53, zoom=1.0 + 0.04 * t / CUT1, blur=b)
        fr *= 0.78
        # top & bottom gradient for legibility
        g = np.ones(H, np.float32)
        g[:700] = 0.42 + 0.58 * np.linspace(0, 1, 700) ** 0.8
        g[1350:] = 1 - 0.55 * np.linspace(0, 1, H - 1350)
        fr *= g[:, None, None]
        return fr
    if t < P2:
        fr = velvet_bg(t) * 0.55
        return fr
    if t < P3a:
        lt = t - P2
        fr = banded(V2, 2.0 + lt * 1.0, 0.505, 640, 170, zoom=1.0 + 0.03 * lt)
        return fr
    if t < P3b:
        return girl_scene("fille1", t, P3a, True)
    if t < P4:
        return girl_scene("fille2", t, P3b, False)
    if t < T_NDOP:   # pagne: petal dress
        lt = t - P4
        return banded(V1, 3.25 + lt, 0.56 - 0.12 * lt / 0.8, 640, 170)
    if t < T_TOGHU:  # ndop: bow dress
        lt = t - T_NDOP
        return banded(V1, 0.55 + lt, 0.56 - 0.06 * lt / 0.8, 600, 170)
    if t < T_TRAD:   # toghu: black dress
        lt = t - T_TOGHU
        return banded(V1, 4.95 + lt, 0.645 + 0.01 * lt, 600, 170)
    if t < T_ET:     # wide pan over the three
        lt = (t - T_TRAD) / (T_ET - T_TRAD)
        return banded(V1, 6.6 + (t - T_TRAD) * 0.9, 0.36 + 0.36 * ease(lt), 760, 260)
    if t < T_ANNIV:  # real dress full bleed, "et après les fêtes ?"
        lt = t - T_ET
        fr = fullbleed(V2, 5.9 + lt, 0.475, zoom=1.0)
        g = np.ones(H, np.float32)
        g[1500:] = 1 - 0.5 * np.linspace(0, 1, H - 1500)
        return fr * g[:, None, None]
    if t < T_MARIAGE:
        return girl_scene("fille2", t, T_ANNIV, True)
    if t < T_CULTE:
        lt = t - T_MARIAGE
        fr = fullbleed(V2, 8.2 + lt, 0.47, zoom=1.0)
        g = np.ones(H, np.float32)
        g[1500:] = 1 - 0.5 * np.linspace(0, 1, H - 1500)
        return fr * g[:, None, None]
    if t < P5:
        return girl_scene("fille1", t, T_CULTE, False)
    if t < P6:
        lt = t - P5
        fr = velvet_bg(t) * 0.85
        ts = 8.0 + lt
        src = vframe(V1, ts)
        cols = [355, 630, 912]
        cw, chh = 270, 720
        colw, colh = 316, 860
        gap = 26
        x0 = (W - (3 * colw + 2 * gap)) // 2
        for i, cx in enumerate(cols):
            k = ease_out((lt - i * 0.12) / 0.5)
            if k <= 0:
                continue
            crop = src[:, cx - cw // 2:cx + cw // 2]
            # fit crop to column (cover)
            sc = max(colw / cw, colh / chh)
            im = cv2.resize(crop, (int(cw * sc), int(chh * sc)), interpolation=cv2.INTER_CUBIC)
            oy = (im.shape[0] - colh) // 2
            ox = (im.shape[1] - colw) // 2
            im = sharpen(im[oy + 40:oy + 40 + colh, ox:ox + colw], 0.5, 1.4).astype(np.float32)
            xx = x0 + i * (colw + gap)
            yy = 330 + int(60 * (1 - k))
            rgba = np.dstack([im, np.ones(im.shape[:2], np.float32)])
            over(fr, rgba, xx, yy, k)
            # gold frame
            fr[yy - 3:yy, xx - 3:xx + colw + 3] = GOLD * k + fr[yy - 3:yy, xx - 3:xx + colw + 3] * (1 - k)
            fr[yy + colh:yy + colh + 3, xx - 3:xx + colw + 3] = GOLD * k + fr[yy + colh:yy + colh + 3, xx - 3:xx + colw + 3] * (1 - k)
            fr[yy:yy + colh, xx - 3:xx] = GOLD * k + fr[yy:yy + colh, xx - 3:xx] * (1 - k)
            fr[yy:yy + colh, xx + colw:xx + colw + 3] = GOLD * k + fr[yy:yy + colh, xx + colw:xx + colw + 3] * (1 - k)
        return fr
    # P6 end card
    fr = velvet_bg(t)
    satin_layer(fr, t, P6, blur=False, glide=True)
    k = ease_out((t - P6) / 0.7)
    ly = 360 + int(30 * (1 - k))
    over(fr, LOGO, (W - LOGO.shape[1]) // 2, ly, k)
    # gold sweep reflection over the logo
    st = (t - P6 - 0.35) / 0.9
    if 0 < st < 1:
        h, w = LOGO.shape[:2]
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        pos = -200 + st * (w + 400)
        band = np.exp(-(((xx + yy * 0.45) - pos) / 55) ** 2)
        sweep = np.dstack([np.broadcast_to(np.array([255, 245, 215], np.float32), (h, w, 3)), band * LOGO[..., 3] * 0.85])
        over(fr, sweep, (W - w) // 2, ly, 1)
    fade_el(fr, PILL, W // 2, 1175, t, T_LA_HC - 0.05)
    for kind, img, t0, y in INFO_IMGS:
        if t >= t0:
            kk = ease_out((t - t0) / 0.35)
            ic = ICONS[kind]
            tw = img.shape[1]
            total = ic.shape[1] + 18 + tw
            xs = (W - total) // 2
            over(fr, ic, xs, int(y - ic.shape[0] / 2 + 14 * (1 - kk)), kk)
            over(fr, img, xs + ic.shape[1] + 18, int(y - img.shape[0] / 2 + 14 * (1 - kk)), kk)
    if t >= T_TAG:
        kk = ease_out((t - T_TAG) / 0.5)
        over(fr, ORN, (W - ORN.shape[1]) // 2, 1715, kk)
        over(fr, TAG, (W - TAG.shape[1]) // 2, 1772, kk)
    return fr


# transitions
CUTS_WHIP = [P4, T_NDOP, T_TOGHU, T_TRAD, T_MARIAGE, T_CULTE, T_ANNIV]
WIPES = [P3a, P5, P6]
SATIN_WIPE = make_satin(1400, 1400, 11)[..., :3]


def satin_wipe(t, tc, dur=0.5):
    """returns (progress, mask_new, band_rgba) or None"""
    p = (t - (tc - dur / 2)) / dur
    if p <= 0 or p >= 1:
        return None
    return p


def render(t):
    # satin wipe: compose old & new along a moving diagonal band
    for tc in WIPES:
        p = satin_wipe(t, tc)
        if p is not None:
            old = scene_at(tc - 1 / FPS) if t >= tc else scene_at(t)
            new = scene_at(t) if t >= tc else scene_at(tc + 0.001)
            if t < tc:
                old = scene_at(t)
            yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
            dcoord = (xx * 0.5 + yy * 0.866)  # 0..~2200
            span = 2200 + 700
            lead = -350 + ease(p) * span
            trail = lead - 420
            m_new = np.clip((trail - dcoord) / 30 + 0.5, 0, 1)
            m_band = np.clip((lead - dcoord) / 30 + 0.5, 0, 1) - m_new
            sat = cv2.resize(SATIN_WIPE, (W, H))
            sat = np.roll(sat, int(lead * 0.3), axis=1)
            fr = old * (1 - m_new[..., None]) + new * m_new[..., None]
            fr = fr * (1 - m_band[..., None]) + sat * m_band[..., None]
            # soft shadow on trailing side
            sh = np.clip(1 - np.abs(dcoord - trail + 30) / 60, 0, 1) * 0.35
            fr *= (1 - sh[..., None])
            return fr
    fr = scene_at(t)
    # whip motion blur on quick cuts
    for tc in CUTS_WHIP:
        dt = t - tc
        if 0 <= dt < 4 / FPS:
            L = int(90 * (1 - dt * FPS / 4)) | 1
            if L > 3:
                k = np.zeros((1, L), np.float32)
                k[0, :] = 1 / L
                fr = cv2.filter2D(fr, -1, k)
        if -2 / FPS <= dt < 0:
            L = int(60 * (1 + dt * FPS / 2)) | 1
            if L > 3:
                k = np.zeros((1, L), np.float32)
                k[0, :] = 1 / L
                fr = cv2.filter2D(fr, -1, k)
    return fr


def finalize(fr, t):
    for tx in TX:
        tx.draw(fr, t)
    # gold flash on the hook cut (3 frames)
    fi = int(round((t - CUT1) * FPS))
    if 0 <= fi < 3 and t >= CUT1:
        a = [0.9, 0.55, 0.22][fi]
        fr = fr * (1 - a) + (GOLD_HI * 0.6 + AMBER * 0.4) * a
    # global fade in/out
    if t > END - 0.5:
        fr *= max(0, (END - t) / 0.5) * 0.25 + 0.75
    # film grain light
    return np.clip(fr, 0, 255).astype(np.uint8)


if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "stills":
        for name, t in [(a.split("=")[0], float(a.split("=")[1])) for a in sys.argv[2:]]:
            fr = finalize(render(t), t)
            Image.fromarray(fr).save(f"{S}/out/{name}.jpg", quality=92)
            print("saved", name, t)
    elif mode == "video":
        out = sys.argv[2]
        n = int(END * FPS)
        p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                              "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
        for i in range(n):
            t = i / FPS
            p.stdin.write(finalize(render(t), t).tobytes())
            if i % 60 == 0:
                print("frame", i, "/", n, flush=True)
        p.stdin.close()
        p.wait()
        json.dump(dict(CUT1=CUT1, P2=P2, P3a=P3a, P3b=P3b, P4=P4, NDOP=T_NDOP, TOGHU=T_TOGHU, TRAD=T_TRAD, ET=T_ET, ANNIV=T_ANNIV,
                       MAR=T_MARIAGE, CULTE=T_CULTE, P5=P5, P6=P6, LOGO_SWEEP=P6 + 0.35, END=END), open(f"{S}/cuts.json", "w"))
