import numpy as np, cv2, json, subprocess, sys, math
from PIL import Image, ImageDraw, ImageFont

S = "/tmp/claude-0/s/596493301175/scratchpad/m2"
FD = "/tmp/claude-0/s/596493301175/scratchpad/fonts"
LOGO_PATH = "/home/user/jp-motion-video/lynstyl/assets/logo.png"
W, H, FPS = 1080, 1920, 30
END = 49.45
FREEZE = 48.95

NAVY = np.array([0x0E, 0x1A, 0x3A], np.float32)
GOLD = np.array([0xC9, 0xA0, 0x4E], np.float32)
GOLD_HI = np.array([248, 224, 160], np.float32)
GOLD_DK = np.array([128, 92, 34], np.float32)
IVORY = np.array([0xF4, 0xEE, 0xE4], np.float32)
WHITE = np.array([255, 255, 255], np.float32)

YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)


def font(n, s): return ImageFont.truetype(f"{FD}/{n}.ttf", s)


def ease(x):
    x = min(max(x, 0.0), 1.0); return x * x * (3 - 2 * x)


def eout(x, p=3):
    x = min(max(x, 0.0), 1.0); return 1 - (1 - x) ** p


def ein(x, p=3):
    x = min(max(x, 0.0), 1.0); return x ** p


def ramp(lt, fast=0.35):
    """speed ramp: fast at the cut, then slow. returns 0..~1 progress-ish"""
    return 0.75 * (1 - math.exp(-max(lt, 0) / (fast / 3))) + 0.25 * min(max(lt, 0) / 3.0, 1)


def over(dst, rgba, x, y, alpha=1.0):
    h, w = rgba.shape[:2]
    DH, DW = dst.shape[:2]
    x, y = int(round(x)), int(round(y))
    x0, y0 = max(0, x), max(0, y)
    x1, y1 = min(DW, x + w), min(DH, y + h)
    if x1 <= x0 or y1 <= y0 or alpha <= 0: return
    src = rgba[y0 - y:y1 - y, x0 - x:x1 - x]
    a = src[..., 3:4] * alpha
    dst[y0:y1, x0:x1, :3] = dst[y0:y1, x0:x1, :3] * (1 - a) + src[..., :3] * a


def add_light(dst, rgb, x, y, alpha=1.0):
    h, w = rgb.shape[:2]
    x, y = int(round(x)), int(round(y))
    x0, y0 = max(0, x), max(0, y)
    x1, y1 = min(W, x + w), min(H, y + h)
    if x1 <= x0 or y1 <= y0: return
    dst[y0:y1, x0:x1] += rgb[y0 - y:y1 - y, x0 - x:x1 - x] * alpha


def warp_rgba(img, scale, angle, cx, cy):
    """returns full-frame-placed rgba via affine; img centered at (cx,cy)"""
    h, w = img.shape[:2]
    M = cv2.getRotationMatrix2D((w / 2, h / 2), angle, scale)
    M[0, 2] += cx - w / 2
    M[1, 2] += cy - h / 2
    return M


def place_rgba(dst, img, scale, angle, cx, cy, alpha=1.0):
    h, w = img.shape[:2]
    # compute bbox on screen
    r = math.radians(angle)
    bw = (abs(w * math.cos(r)) + abs(h * math.sin(r))) * scale
    bh = (abs(w * math.sin(r)) + abs(h * math.cos(r))) * scale
    x0 = int(max(0, cx - bw / 2 - 2)); x1 = int(min(W, cx + bw / 2 + 2))
    y0 = int(max(0, cy - bh / 2 - 2)); y1 = int(min(H, cy + bh / 2 + 2))
    if x1 <= x0 or y1 <= y0: return
    M = cv2.getRotationMatrix2D((w / 2, h / 2), angle, scale)
    M[0, 2] += cx - w / 2 - x0
    M[1, 2] += cy - h / 2 - y0
    out = cv2.warpAffine(img, M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    over(dst, out, x0, y0, alpha)


# ------------------------------------------------------------------ text
def gold_fill(h, top, bot):
    tt = np.clip((np.arange(h) - top) / max(bot - top, 1), 0, 1)[:, None]
    return np.where(tt < 0.45, GOLD_HI + (GOLD - GOLD_HI) * (tt / 0.45), GOLD + (GOLD_DK - GOLD) * ((tt - 0.45) / 0.55))


def text_img(s, fn, size, color="ivory", tracking=0, shadow=0.55, pad=None):
    f = font(fn, size)
    asc, desc = f.getmetrics()
    pad = pad if pad is not None else int(size * 0.35)
    wds = [f.getlength(c) for c in s]
    tw = sum(wds) + tracking * (len(s) - 1)
    w, h = int(tw + 2 * pad), int(asc + desc + 2 * pad)
    m = Image.new("L", (w, h), 0); d = ImageDraw.Draw(m)
    x = pad
    for c, cw in zip(s, wds):
        d.text((x, pad + asc), c, font=f, fill=255, anchor="ls"); x += cw + tracking
    a = np.array(m, np.float32) / 255
    if isinstance(color, str) and color == "gold":
        col = np.broadcast_to(gold_fill(h, pad + asc * 0.15, pad + asc)[:, None, :], (h, w, 3)).astype(np.float32)
    else:
        c = {"ivory": IVORY, "white": WHITE, "navy": NAVY}.get(color, color) if isinstance(color, str) else color
        col = np.broadcast_to(np.array(c, np.float32), (h, w, 3)).astype(np.float32)
    if shadow:
        sh = cv2.GaussianBlur(a, (0, 0), max(3, size * 0.06)) * shadow
        sh = np.roll(sh, max(2, size // 30), 0)
        al = a + sh * (1 - a)
        rgb = col * (a / np.maximum(al, 1e-4))[..., None]
        return np.dstack([rgb, al]).astype(np.float32)
    return np.dstack([col, a]).astype(np.float32)


TXT_CACHE = {}


def T(s, fn, size, color="ivory", tracking=0, shadow=0.55):
    k = (s, fn, size, str(color), tracking, shadow)
    if k not in TXT_CACHE: TXT_CACHE[k] = text_img(s, fn, size, color, tracking, shadow)
    return TXT_CACHE[k]


HIT = [1.32, 0.9, 1.05, 1.0]


def draw_word(fr, img, cx, cy, t, t0, t1=1e9, style="hit", fade_out=0.12):
    if t < t0 or t > t1: return
    lt = t - t0
    fi = int(lt * FPS)
    a = 1.0
    if t1 < 1e8: a = min(1, max(0, (t1 - t) / fade_out)) if fade_out > 0 else 1
    if style == "hit":
        s = HIT[fi] if fi < len(HIT) else 1.0
        a *= 1.0 if fi > 0 else 0.85
    elif style == "rise":
        k = eout(lt / 0.3); s = 1.0; cy = cy + 30 * (1 - k); a *= k
    elif style == "fade":
        s = 1.0; a *= eout(lt / 0.35)
    elif style == "zoomin":  # large -> settle, with blur
        k = eout(lt / 0.4); s = 1.6 - 0.6 * k; a *= k
    else:
        s = 1.0
    if s != 1.0:
        img = cv2.resize(img, (max(1, int(img.shape[1] * s)), max(1, int(img.shape[0] * s))), interpolation=cv2.INTER_LINEAR)
    over(fr, img, cx - img.shape[1] / 2, cy - img.shape[0] / 2, a)


def label(fr, s, cx, cy, t, t0, t1=1e9, size=40):
    """Montserrat Light caps, wide tracking, gold hairlines"""
    if t < t0 or t > t1: return
    lt = t - t0
    k = eout(lt / 0.45)
    a = k * (min(1, (t1 - t) / 0.15) if t1 < 1e8 else 1)
    tr = int(size * 0.55 + size * 0.5 * (1 - k))
    img = T(s, "Mont-400", size, "ivory", tracking=tr, shadow=0.7)
    bw, bh = img.shape[1] - size * 0.2, size * 2.3
    x0, x1 = int(max(0, cx - bw / 2)), int(min(W, cx + bw / 2))
    y0, y1 = int(cy - bh / 2), int(cy + bh / 2 + size * 0.35)
    if x1 > x0:
        fr[y0:y1, x0:x1] = fr[y0:y1, x0:x1] * (1 - 0.62 * a) + NAVY * 0.6 * 0.62 * a
        fr[y0:y0 + 1, x0:x1] = fr[y0:y0 + 1, x0:x1] * (1 - 0.6 * a) + GOLD * 0.6 * a
    over(fr, img, cx - img.shape[1] / 2, cy - img.shape[0] / 2, a)
    lw = int((img.shape[1] * 0.42) * k)
    y = int(cy + size * 0.95)
    if lw > 2:
        fr[y:y + 2, int(cx - lw):int(cx + lw)] = fr[y:y + 2, int(cx - lw):int(cx + lw)] * (1 - a) + GOLD * a
        # diamond
        d = 6
        for i in range(-d, d + 1):
            yy = y + 1 + i; ww = d - abs(i)
            fr[yy, int(cx - ww):int(cx + ww + 1)] = fr[yy, int(cx - ww):int(cx + ww + 1)] * (1 - a) + GOLD_HI * a


# ------------------------------------------------------------------ velvet + particles
def make_velvet(w, h, seed=1, base=NAVY):
    r = np.random.default_rng(seed)
    xs = np.arange(w)[None, :].astype(np.float32); ys = np.arange(h)[:, None].astype(np.float32)
    s = np.zeros((h, w), np.float32)
    for k in range(7):
        s += np.sin((xs + r.uniform(20, 80) * np.sin(ys * r.uniform(0.001, 0.003) + r.uniform(0, 6))) * r.uniform(0.004, 0.016) + r.uniform(0, 6)) * r.uniform(0.4, 1)
    s = (s - s.min()) / (s.max() - s.min())
    lowf = cv2.resize(r.random((6, 4)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    s = s * 0.7 + lowf * 0.3
    c = base * (0.55 + 0.9 * s[..., None])
    c += (np.clip(s - 0.8, 0, 1) * 2.5)[..., None] * np.array([30, 45, 90], np.float32)
    d = np.sqrt(((np.arange(w)[None, :] - w / 2) / (w * 0.72)) ** 2 + ((np.arange(h)[:, None] - h / 2) / (h * 0.68)) ** 2)
    c *= (1 - 0.62 * np.clip(d, 0, 1.2) ** 2)[..., None]
    return np.clip(c, 0, 255).astype(np.float32)


VELVET = make_velvet(W + 240, H + 240, 3)
GRAIN = [cv2.GaussianBlur(np.random.default_rng(i).normal(0, 1, (H, W)).astype(np.float32), (0, 0), 0.8) * 5 for i in range(6)]


def velvet(t, dx=0.0, dy=0.0):
    ox = int(np.clip(120 + 70 * math.sin(t * 0.21) + dx, 0, 240))
    oy = int(np.clip(120 + 50 * math.cos(t * 0.17) + dy, 0, 240))
    return VELVET[oy:oy + H, ox:ox + W].copy()


def sprite(r, blur):
    s = int(r * 2 + blur * 6 + 4)
    im = np.zeros((s, s), np.float32)
    cv2.circle(im, (s // 2, s // 2), max(1, int(r)), 1, -1, lineType=cv2.LINE_AA)
    if blur > 0: im = cv2.GaussianBlur(im, (0, 0), blur)
    im /= max(im.max(), 1e-4)
    return im


class Particles:
    def __init__(self, n, r, blur, speed, alpha, seed, drift=1.0):
        rr = np.random.default_rng(seed)
        self.x = rr.uniform(0, W, n); self.y = rr.uniform(0, H, n)
        self.vx = rr.uniform(-0.3, 0.3, n) * speed * drift; self.vy = rr.uniform(-1.0, -0.3, n) * speed
        self.ph = rr.uniform(0, 6.28, n); self.a = rr.uniform(0.4, 1, n) * alpha
        self.sz = rr.uniform(0.6, 1.3, n)
        self.spr = [sprite(r * s, blur) for s in (0.7, 1.0, 1.3)]

    def draw(self, fr, t, amp=1.0, ox=0, oy=0):
        for i in range(len(self.x)):
            x = (self.x[i] + self.vx[i] * t * 30 + 25 * math.sin(t * 0.7 + self.ph[i]) + ox) % (W + 100) - 50
            y = (self.y[i] + self.vy[i] * t * 30 + oy) % (H + 100) - 50
            sp = self.spr[int(self.sz[i] * 1.5) % 3]
            tw = 0.6 + 0.4 * math.sin(t * 3 + self.ph[i] * 3)
            h = sp.shape[0]
            a = self.a[i] * tw * amp
            col = (GOLD_HI * 0.7 + GOLD * 0.3)
            add_light(fr, sp[..., None] * col[None, None] * a, x - h / 2, y - h / 2)


P_BACK = Particles(110, 1.4, 0.4, 0.6, 0.55, 1)
P_MID = Particles(40, 3.5, 1.5, 1.2, 0.35, 2)
P_FRONT = Particles(12, 16, 9, 2.2, 0.22, 3)


def particles(fr, t, amp=1.0, ox=0):
    P_BACK.draw(fr, t, amp, ox * 0.3)
    P_MID.draw(fr, t, amp, ox * 0.7)
    P_FRONT.draw(fr, t, amp, ox * 1.4)


def grain(fr, t):
    fr += GRAIN[int(t * FPS) % 6][..., None]


def light_sweep(fr, t, t0, dur=0.9, strength=0.35, angle=0.55):
    p = (t - t0) / dur
    if not (0 < p < 1): return
    d = XX * angle + YY * (1 - angle) * 0.6
    span = W * angle + H * (1 - angle) * 0.6
    pos = -300 + p * (span + 600)
    band = np.exp(-((d - pos) / 110) ** 2) * strength * math.sin(math.pi * p)
    fr += band[..., None] * (GOLD_HI * 0.9)


def sparkle_img(r=40):
    s = r * 2 + 1
    im = np.zeros((s, s), np.float32)
    c = r
    for ang, ln in ((0, r), (90, r), (45, r * 0.45), (135, r * 0.45)):
        a = math.radians(ang)
        for sgn in (-1, 1):
            cv2.line(im, (c, c), (int(c + sgn * ln * math.cos(a)), int(c + sgn * ln * math.sin(a))), 1, 2, cv2.LINE_AA)
    im = cv2.GaussianBlur(im, (0, 0), 1.2) + cv2.GaussianBlur(im, (0, 0), 5) * 1.5
    cv2.circle(im, (c, c), 3, 1, -1, cv2.LINE_AA)
    g = np.zeros((s, s), np.float32); cv2.circle(g, (c, c), r // 3, 1, -1); g = cv2.GaussianBlur(g, (0, 0), r / 5)
    im = im + g * 0.6
    return np.clip(im, 0, 2)


SPARK = sparkle_img(46)


def sparkle(fr, x, y, t, t0, dur=0.7, size=1.0):
    p = (t - t0) / dur
    if not (0 < p < 1): return
    a = math.sin(math.pi * p)
    img = SPARK
    sc = size * (0.6 + 0.6 * a)
    M = cv2.getRotationMatrix2D((img.shape[1] / 2, img.shape[0] / 2), p * 70, sc)
    out = cv2.warpAffine(img, M, img.shape[::-1])
    h = out.shape[0]
    add_light(fr, out[..., None] * np.array([255, 245, 215], np.float32)[None, None] * a * 0.9, x - h / 2, y - h / 2)


# ------------------------------------------------------------------ assets
def loadrgba(p):
    im = np.array(Image.open(p).convert("RGBA")).astype(np.float32)
    im[..., 3] /= 255
    return im


def loadrgb(p): return np.array(Image.open(p).convert("RGB")).astype(np.float32)


LOGO = loadrgba(LOGO_PATH)
LOGO_SMALL = cv2.resize(LOGO, (150, int(LOGO.shape[0] * 150 / LOGO.shape[1])), interpolation=cv2.INTER_AREA)
LOGO_BIG = cv2.resize(LOGO, (560, int(LOGO.shape[0] * 560 / LOGO.shape[1])), interpolation=cv2.INTER_AREA)

PH = {}
for n in ["photo-bleu-bordeaux", "photo-noir-ivoire", "photo-couple-bleu", "photo-ndop-1", "photo-ndop-2"]:
    c = loadrgba(f"{S}/cut/{n}_cut.png")
    PH[n] = dict(cut=c, white=loadrgb(f"{S}/cut/{n}_blanc.jpg"))


def mannequin_layers(n):
    img = loadrgb(f"{S}/src/{n}.jpg")
    m = np.array(Image.open(f"{S}/cut/{n}_mask.png")).astype(np.float32) / 255
    big = cv2.resize(img, (W, H), interpolation=cv2.INTER_CUBIC)
    big = cv2.addWeighted(big, 1.5, cv2.GaussianBlur(big, (0, 0), 1.6), -0.5, 0)
    mb = cv2.resize(m, (W, H), interpolation=cv2.INTER_LINEAR)
    dil = cv2.dilate((mb > 0.1).astype(np.uint8) * 255, np.ones((41, 41), np.uint8))
    bg = cv2.inpaint(np.clip(big, 0, 255).astype(np.uint8), dil, 5, cv2.INTER_LINEAR if False else cv2.INPAINT_TELEA).astype(np.float32)
    bg = cv2.GaussianBlur(bg, (0, 0), 2.5)
    fg = np.dstack([big, mb])
    return dict(img=big, bg=bg, fg=fg)


MQ = {n: mannequin_layers(n) for n in ["mannequin-prune", "mannequin-ndop", "mannequin-emeraude"]}


def load_video(p):
    pr = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True)
    return np.frombuffer(pr.stdout, np.uint8).reshape(-1, 720, 1280, 3)


VEO = load_video(f"{S}/src/veo-emeraude.mp4")


def veo_frame(ts, cx, zoom=1.0, cy=0.5, focus=None):
    fr = VEO[int(np.clip(round(ts * 24), 0, len(VEO) - 1))]
    cw = 720 * W / H / zoom; ch = 720 / zoom
    x0 = np.clip(cx * 1280 - cw / 2, 0, 1280 - cw); y0 = np.clip(cy * 720 - ch / 2, 0, 720 - ch)
    sc = W / cw
    M = np.array([[sc, 0, -x0 * sc], [0, sc, -y0 * sc]], np.float32)
    out = cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    out = cv2.addWeighted(out, 1.55, cv2.GaussianBlur(out, (0, 0), 1.6), -0.55, 0)
    return out.astype(np.float32)


def card(n, w=560, h=700, margin=22):
    """editorial white card: white bg photo, white margin, gold 4px liseré"""
    src = PH[n]["white"]
    pw, ph_ = w - 2 * margin, h - 2 * margin
    sh, sw = src.shape[:2]
    sc = max(pw / sw, ph_ / sh)
    im = cv2.resize(src, (int(sw * sc), int(sh * sc)), interpolation=cv2.INTER_AREA)
    oy = 0  # keep heads
    ox = (im.shape[1] - pw) // 2
    im = im[oy:oy + ph_, ox:ox + pw]
    c = np.ones((h, w, 3), np.float32) * 255
    c[margin:margin + ph_, margin:margin + pw] = im
    # gold liseré 4px inside margin
    g = 8
    c[g:g + 4, g:w - g] = GOLD; c[h - g - 4:h - g, g:w - g] = GOLD
    c[g:h - g, g:g + 4] = GOLD; c[g:h - g, w - g - 4:w - g] = GOLD
    rgba = np.dstack([c, np.ones((h, w), np.float32)])
    # soft shadow, padded
    P = 60
    out = np.zeros((h + 2 * P, w + 2 * P, 4), np.float32)
    sh_a = np.zeros((h + 2 * P, w + 2 * P), np.float32)
    sh_a[P + 18:P + h + 18, P + 10:P + w + 10] = 0.55
    sh_a = cv2.GaussianBlur(sh_a, (0, 0), 18)
    out[..., 3] = sh_a
    out[P:P + h, P:P + w] = rgba
    return out


CARDS = {n: card(n) for n in ["photo-bleu-bordeaux", "photo-noir-ivoire", "photo-couple-bleu"]}
CARDS_D = {n: card(n, 470, 580, 18) for n in ["photo-ndop-1", "photo-ndop-2"]}


# ------------------------------------------------------------------ curtain
def make_curtain_half(w, h, seed=7):
    r = np.random.default_rng(seed)
    xs = np.arange(w)[None, :].astype(np.float32); ys = np.arange(h)[:, None].astype(np.float32)
    s = np.zeros((h, w), np.float32)
    for k in range(4):
        fr = r.uniform(0.018, 0.04)
        s += np.sin((xs + 8 * np.sin(ys * 0.004 + k)) * fr + r.uniform(0, 6)) * r.uniform(0.5, 1)
    s = (s - s.min()) / (s.max() - s.min())
    s = s ** 1.6
    c = NAVY * (0.35 + 1.25 * s[..., None])
    c += (np.clip(s - 0.75, 0, 1) * 3)[..., None] * np.array([35, 50, 100], np.float32)
    # top shading
    c *= (0.65 + 0.35 * np.clip(ys / 500, 0, 1))[..., None]
    # gold fringe at bottom edge
    fringe = np.zeros((h, w), np.float32)
    fringe[h - 40:h - 10] = 1
    c = c * (1 - fringe[..., None]) + (GOLD * (0.7 + 0.3 * np.sin(xs * 0.6)[..., None])) * fringe[..., None]
    gr = r.normal(0, 1, (h, w)).astype(np.float32)
    c += cv2.GaussianBlur(gr, (0, 0), 0.8)[..., None] * 3
    return np.clip(c, 0, 255)


CURT = make_curtain_half(W // 2 + 120, H + 60)


def curtain(fr, t, open_amt=0.0, tremble=0.0):
    """draw closed/opening curtain halves. open_amt 0 closed, 1 fully open"""
    hw = CURT.shape[1]
    off = int(open_amt * (hw + 40))
    # tremble: horizontal ripple
    for side in (0, 1):
        img = CURT if side == 0 else CURT[:, ::-1]
        if tremble > 0.01:
            shift = (np.sin(np.arange(CURT.shape[0], dtype=np.float32)[:, None] * 0.007 + t * 22) * tremble * 5).astype(np.float32)
            mapx = np.tile(np.arange(hw, dtype=np.float32)[None, :], (CURT.shape[0], 1)) + shift
            mapy = np.tile(np.arange(CURT.shape[0], dtype=np.float32)[:, None], (1, hw))
            img = cv2.remap(img, mapx, mapy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        if side == 0:
            x = -120 - off
        else:
            x = W // 2 + off
        y = -30
        a = np.ones(img.shape[:2], np.float32)
        rgba = np.dstack([img, a])
        # inner-edge shadow
        over(fr, rgba, x, y)
    # seam shadow
    if open_amt < 0.02:
        band = np.exp(-((XX[0] - W / 2) / 14) ** 2) * 0.55
        fr *= (1 - band)[None, :, None]


def curtain_tremble_amount(t, hits):
    a = 0
    for h0, amp in hits:
        if t >= h0: a += amp * math.exp(-(t - h0) / 0.18)
    return min(a, 1.5)


# ------------------------------------------------------------------ calendar
def calendar_page(top, sub, top_fn="Playfair-900", top_size=150):
    w, h = 760, 900
    c = np.ones((h, w, 3), np.float32) * IVORY
    c[:150] = NAVY * 1.1
    c[150:156] = GOLD
    rgba = np.dstack([c, np.ones((h, w), np.float32)])
    # rings
    for x in range(110, w, 108):
        cv2.ellipse(rgba, (x, 18), (16, 30), 0, 0, 360, tuple(float(v) for v in GOLD_HI) + (1.0,), 6, cv2.LINE_AA)
    t1 = T(top, top_fn, top_size, "navy", shadow=0)
    over(rgba, t1, (w - t1.shape[1]) / 2, 330 - t1.shape[0] / 2)
    t2 = T(sub, "Mont-500", 54, GOLD * 0.85, tracking=22, shadow=0)
    over(rgba, t2, (w - t2.shape[1]) / 2, 560 - t2.shape[0] / 2)
    # header small
    t3 = T("LYNSTYL · AGENDA", "Mont-300", 30, IVORY, tracking=14, shadow=0)
    over(rgba, t3, (w - t3.shape[1]) / 2, 95 - t3.shape[0] / 2)
    # bottom lines (notes)
    for y in range(680, 860, 44):
        rgba[y:y + 2, 70:w - 70, :3] = rgba[y:y + 2, 70:w - 70, :3] * 0.4 + GOLD * 0.6
    P = 50
    out = np.zeros((h + 2 * P, w + 2 * P, 4), np.float32)
    sh = np.zeros(out.shape[:2], np.float32); sh[P + 20:P + h + 20, P + 12:P + w + 12] = 0.6
    out[..., 3] = cv2.GaussianBlur(sh, (0, 0), 20)
    out[P:P + h, P:P + w] = rgba
    return out


CAL1 = calendar_page("SAMEDI", "· DOT ·")
CAL2 = calendar_page("WEDDING", "IN 2 WEEKS", top_size=140)

# ------------------------------------------------------------------ sketch path
def catmull(pts, n=40):
    pts = np.array(pts, np.float32)
    out = []
    P = np.vstack([pts[0], pts, pts[-1]])
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for t in np.linspace(0, 1, n, endpoint=False):
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(P[-2])
    return np.array(out)


def sketch_paths():
    sx = lambda x: x * W
    sy = lambda y: y * H
    strokes = []
    def S_(pts, n=40): strokes.append(catmull([(sx(x), sy(y)) for x, y in pts], n))
    # dress form neck & head
    S_([(0.47, 0.16), (0.465, 0.20), (0.44, 0.235)], 20)
    S_([(0.53, 0.16), (0.535, 0.20), (0.56, 0.235)], 20)
    S_([(0.455, 0.16), (0.5, 0.15), (0.545, 0.16)], 20)
    # neckline (one shoulder)
    S_([(0.40, 0.25), (0.45, 0.27), (0.52, 0.275), (0.60, 0.245)], 30)
    # left side bodice -> mermaid
    S_([(0.40, 0.25), (0.385, 0.31), (0.405, 0.40), (0.39, 0.48), (0.40, 0.58), (0.415, 0.68), (0.38, 0.76), (0.31, 0.86)], 40)
    # right side
    S_([(0.60, 0.245), (0.615, 0.31), (0.595, 0.40), (0.61, 0.48), (0.60, 0.58), (0.585, 0.68), (0.62, 0.76), (0.70, 0.86)], 40)
    # hem
    S_([(0.31, 0.86), (0.38, 0.875), (0.45, 0.865), (0.52, 0.88), (0.60, 0.865), (0.70, 0.86)], 30)
    # waist line
    S_([(0.405, 0.40), (0.5, 0.41), (0.595, 0.40)], 20)
    # bow on left shoulder
    S_([(0.41, 0.25), (0.33, 0.21), (0.31, 0.26), (0.35, 0.29), (0.41, 0.255)], 30)
    S_([(0.41, 0.255), (0.47, 0.20), (0.50, 0.23), (0.47, 0.28), (0.41, 0.26)], 30)
    S_([(0.40, 0.26), (0.37, 0.33), (0.355, 0.39)], 20)
    S_([(0.42, 0.26), (0.43, 0.33), (0.42, 0.37)], 20)
    # drape on skirt
    S_([(0.56, 0.42), (0.52, 0.52), (0.55, 0.62), (0.50, 0.74), (0.53, 0.86)], 30)
    S_([(0.59, 0.43), (0.62, 0.55), (0.60, 0.66), (0.64, 0.80)], 30)
    # brooch
    S_([(0.565, 0.415), (0.58, 0.405), (0.595, 0.415), (0.58, 0.428), (0.565, 0.415)], 16)
    return strokes


STROKES = sketch_paths()
SEGS = []
for st in STROKES:
    for i in range(len(st) - 1):
        SEGS.append((st[i], st[i + 1], float(np.linalg.norm(st[i + 1] - st[i]))))
CUM = np.cumsum([s[2] for s in SEGS]); TOTAL_LEN = CUM[-1]
DUST_PTS = np.array([s[0] for s in SEGS])[::2]
rngd = np.random.default_rng(5)
DUST_V = np.stack([rngd.uniform(-60, 160, len(DUST_PTS)), rngd.uniform(-260, -40, len(DUST_PTS))], 1)
DUST_D = rngd.uniform(0, 0.35, len(DUST_PTS))
DOT = sprite(2.2, 0.8)


def draw_sketch(fr, prog, alpha=1.0):
    L = prog * TOTAL_LEN
    k = int(np.searchsorted(CUM, L))
    m = np.zeros((H, W), np.float32)
    for i in range(min(k + 1, len(SEGS))):
        a, b, _ = SEGS[i]
        if i == k:
            f = 1 - (CUM[i] - L) / max(SEGS[i][2], 1e-3); b = a + (b - a) * f
        cv2.line(m, (int(a[0] * 4), int(a[1] * 4)), (int(b[0] * 4), int(b[1] * 4)), 1.0, 4 * 4, cv2.LINE_AA, shift=2)
    glow = cv2.GaussianBlur(m, (0, 0), 9)
    col = GOLD_HI * 0.6 + GOLD * 0.4
    fr[:] = fr * (1 - (m * alpha)[..., None]) + col * (m * alpha)[..., None]
    fr += glow[..., None] * GOLD[None, None] * 0.8 * alpha
    if 0 < prog < 1 and k < len(SEGS):
        p = SEGS[k][0]
        sparkle(fr, p[0], p[1], 0.35, 0.0, 0.7, 0.6)
        return p
    return None


def draw_dust(fr, lt):
    for i, (p, v, d) in enumerate(zip(DUST_PTS, DUST_V, DUST_D)):
        tt = lt - d
        if tt < 0:
            continue
        a = max(0, 1 - tt / 1.0)
        if a <= 0: continue
        x = p[0] + v[0] * tt + 30 * math.sin(tt * 4 + i)
        y = p[1] + v[1] * tt
        add_light(fr, DOT[..., None] * GOLD_HI[None, None] * a * 1.2, x - DOT.shape[1] / 2, y - DOT.shape[0] / 2)


# ------------------------------------------------------------------ crown
def make_crown(w=150):
    s = 4; h = int(w * 0.75)
    im = Image.new("L", (w * s, h * s), 0); d = ImageDraw.Draw(im)
    base_y = h * s * 0.72
    pts = [(0.06, 0.72), (0.06, 0.30), (0.27, 0.52), (0.5, 0.10), (0.73, 0.52), (0.94, 0.30), (0.94, 0.72)]
    d.polygon([(x * w * s, y * h * s) for x, y in pts], fill=255)
    d.rectangle((0.04 * w * s, 0.70 * h * s, 0.96 * w * s, 0.92 * h * s), fill=255)
    for x, y in ((0.06, 0.26), (0.5, 0.06), (0.94, 0.26)):
        d.ellipse(((x - 0.05) * w * s, (y - 0.06) * h * s, (x + 0.05) * w * s, (y + 0.06) * h * s), fill=255)
    a = np.array(im.resize((w, h), Image.LANCZOS), np.float32) / 255
    col = np.broadcast_to(gold_fill(h, 0, h)[:, None, :], (h, w, 3)).copy()
    # jewels
    for x, c in ((0.3, (40, 170, 120)), (0.5, (170, 40, 90)), (0.7, (40, 90, 200))):
        cv2.circle(col, (int(x * w), int(0.81 * h)), max(3, w // 22), tuple(float(v) for v in c), -1, cv2.LINE_AA)
    out = np.dstack([col, a])
    sh = cv2.GaussianBlur(a, (0, 0), 4) * 0.5
    al = a + sh * (1 - a)
    return np.dstack([col * (a / np.maximum(al, 1e-4))[..., None], al]).astype(np.float32)


CROWN = make_crown(130)

# ------------------------------------------------------------------ timeline
A2, SK, A3C, OPEN = 7.30, 10.45, 14.50, 15.60
BROOCH = 25.62
C_BB, C_NI, C_ND, C_DIP, C_3M, C_CPL, C_END = 28.40, 30.70, 31.95, 33.95, 36.62, 39.42, 41.00

SCENES = [0, A2, SK, A3C, OPEN, BROOCH, C_BB, C_NI, C_ND, C_DIP, C_3M, C_CPL, C_END, 1e9]
TRANS = {A2: "glint", SK: "flash", A3C: "glint", OPEN: "curtain_open", BROOCH: "zoom", C_BB: "glint", C_NI: "flash",
         C_ND: "curtain", C_DIP: "glint", C_3M: "flash", C_CPL: "curtain", C_END: "glint"}
SHAKES = [(0.40, 10), (1.16, 8), (1.48, 10), (3.46, 6), (4.04, 8), (4.62, 22), (12.10, 10), (15.28, 8), (OPEN, 26), (38.56, 14),
          (37.80, 6), (38.25, 6), (38.70, 6), (C_BB, 6), (C_NI, 8)]

HALF = END / 2


def shake_offset(t):
    dx = dy = 0.0
    for t0, amp in SHAKES:
        if 0 <= t - t0 < 0.35:
            k = math.exp(-(t - t0) / 0.09)
            dx += amp * k * math.sin((t - t0) * 95 + t0)
            dy += amp * k * math.cos((t - t0) * 120 + t0 * 2)
    return dx, dy


# ---- scenes
def sc_act1(t):
    fr = velvet(t)
    trem = curtain_tremble_amount(t, [(0.0, 0.8), (0.40, 1.0), (1.16, 0.7), (1.48, 0.8), (3.46, 0.5), (4.62, 1.4), (5.46, 0.9), (6.06, 0.5)])
    curtain(fr, t, 0.0, trem)
    # warm spotlight on curtain
    spot = np.exp(-(((XX - W / 2) / 520) ** 2 + ((YY - 900) / 800) ** 2)) * 0.35
    fr *= (0.75 + spot)[..., None]
    particles(fr, t, 0.8)
    # cards falling
    cards = [("photo-bleu-bordeaux", 1.90, 300, 1250, -12), ("photo-noir-ivoire", 2.25, 760, 1330, 10), ("photo-couple-bleu", 2.60, 520, 1180, -3)]
    dim = 1.0 - 0.55 * eout((t - 3.40) / 0.2) if t > 3.4 else 1.0
    for n, t0, x, y, ang in cards:
        if t < t0: continue
        lt = t - t0
        k = eout(lt / 0.42, 4)
        cy = -500 + (y + 500) * k
        bounce = math.sin(min(lt, 0.6) / 0.6 * math.pi * 2) * 10 * math.exp(-lt * 5) if lt > 0.42 else 0
        a_ = ang + (1 - k) * (ang * 3 + 25)
        cx = x
        if t > 5.20:
            o = ein((t - 5.20) / 0.45, 2)
            cx = x + (1 if x > 540 else -1) * o * 1300 + (300 if x == 520 else 0) * o
            cy = cy + o * 300
        tmp = fr if dim >= 0.999 else None
        place_rgba(fr, CARDS[n], 0.78, a_, cx, cy + bounce, 1.0)
    if dim < 1:
        fr *= dim if t < 5.25 else (dim + (1 - dim) * eout((t - 5.25) / 0.3))
    # words
    draw_word(fr, T("NON MAIS…", "Playfair-900", 120, "ivory"), 540, 760, t, 0.00, 1.10)
    draw_word(fr, T("ATTENDS.", "Playfair-900", 196, "gold"), 540, 960, t, 0.40, 1.10)
    draw_word(fr, T("THREE", "Playfair-900", 210, "ivory"), 540, 470, t, 1.16, 3.40)
    draw_word(fr, T("DRESSES.", "Playfair-900", 190, "gold"), 540, 680, t, 1.48, 3.40)
    big = [("« I HAVE", 3.46, 690, 150, "ivory"), ("NOTHING", 4.04, 900, 196, "gold"), ("TO WEAR ?! »", 4.36, 1110, 150, "ivory")]
    for s, t0, y, sz, c in big:
        draw_word(fr, T(s, "Playfair-900", sz, c), 540, y, t, t0, 5.30, fade_out=0.15)
    ws = [("WE'VE", 6.06), ("ALL", 6.30), ("BEEN", 6.44), ("THERE.", 6.58)]
    f = font("Playfair-400i", 104); sp = f.getlength(" ")
    widths = [f.getlength(w) for w, _ in ws]
    lines = [(ws[:2], 860), (ws[2:], 1000)]
    for grp, y in lines:
        ww = [f.getlength(w) for w, _ in grp]; tot = sum(ww) + sp * (len(grp) - 1); x = 540 - tot / 2
        for (w_, t0), wd in zip(grp, ww):
            draw_word(fr, T(w_, "Playfair-400i", 104, "ivory" if w_ != "THERE." else "gold"), x + wd / 2, y, t, t0, 7.25, style="rise")
            x += wd + sp
    return fr


def sc_calendar(t):
    fr = velvet(t, 40)
    particles(fr, t, 0.9)
    lt = t - A2
    cx, cy = 540, 980
    k = ramp(lt)
    # page 2 underneath once tearing begins
    t_tear1 = 8.92
    if t >= t_tear1 - 0.05:
        place_rgba(fr, CAL2, 1.0, 1.5, cx, cy)
    if t < t_tear1 + 0.6:
        p = max(0, (t - t_tear1) / 0.6)
        ang = -2 - 35 * ein(p, 2); dy = 1100 * ein(p, 2); dx = -200 * ein(p, 2)
        sc = 1.12 - 0.12 * eout(lt / 0.4) if t < t_tear1 else 1.0
        place_rgba(fr, CAL1, sc, ang, cx + dx, cy + dy, 1.0 - 0.3 * p)
    # second tear right before the flash
    if t >= 10.15:
        p = (t - 10.15) / 0.35
        fr2 = velvet(t, 40); particles(fr2, t, 0.9)
        place_rgba(fr2, CAL2, 1.0, 1.5 + 30 * ein(p, 2), cx + 260 * ein(p, 2), cy + 900 * ein(p, 2), 1)
        fr = fr2
    sparkle(fr, cx + 300, cy - 420, t, A2 + 0.2, 0.8, 0.9)
    sparkle(fr, cx - 280, cy + 380, t, 9.15, 0.8, 0.8)
    return fr


def sc_sketch(t):
    fr = velvet(t, 80) * 0.9
    particles(fr, t, 0.7)
    lt = t - SK
    prog = min(1, max(0, (t - 10.55) / (12.05 - 10.55)))
    alpha = 1.0
    if t > 13.74:
        alpha = max(0, 1 - (t - 13.74) / 0.35)
    if alpha > 0:
        draw_sketch(fr, prog, alpha)
    if t > 13.74:
        draw_dust(fr, t - 13.74)
    # words
    f1 = T("ET LA ROBE", "Playfair-400i", 84, "ivory")
    f2 = T("QUE TU AS EN TÊTE ?", "Playfair-400i", 84, "gold")
    draw_word(fr, f1, 540, 175, t, 10.58, 12.05, style="rise")
    draw_word(fr, f2, 540, 270, t, 11.16, 12.05, style="rise")
    draw_word(fr, T("IT DOESN'T", "Playfair-900", 150, "ivory"), 540, 1560, t, 12.10, 13.70)
    draw_word(fr, T("EXIST.", "Playfair-900", 170, "gold"), 540, 1735, t, 12.60, 13.70)
    draw_word(fr, T("ANYWHERE.", "Playfair-900", 170, "gold"), 540, 960, t, 13.74, 14.55, style="zoomin")
    return fr


def sc_closed(t):
    fr = velvet(t)
    curtain(fr, t, 0.0, curtain_tremble_amount(t, [(14.68, 0.5), (15.28, 0.9)]))
    spot = np.exp(-(((XX - W / 2) / 480) ** 2 + ((YY - 960) / 700) ** 2)) * 0.45
    fr *= (0.7 + spot)[..., None]
    particles(fr, t, 1.0)
    draw_word(fr, T("MOI,", "Playfair-400i", 120, "ivory"), 540, 720, t, 14.68)
    draw_word(fr, T("J'AI LA", "Playfair-900", 170, "ivory"), 540, 920, t, 15.28)
    draw_word(fr, T("SOLUTION.", "Playfair-900", 170, "gold"), 540, 1110, t, 15.46)
    return fr


def emerald_cam(lt):
    # veo plays 1:1 from OPEN. dress centred ~0.5, ends on brooch at x .4125
    ts = lt
    cx = 0.5 if ts < 7.0 else 0.5 + (0.4125 - 0.5) * ease((ts - 7.0) / 2.2)
    return ts, cx


def sc_emerald(t):
    lt = t - OPEN
    ts, cx = emerald_cam(lt)
    zoom = 1.0 + 0.04 * min(lt / 10, 1)
    # zoom-through brooch at the end
    zt = (t - (BROOCH - 0.38)) / 0.38
    bx, by = 540, 768
    if zt > 0:
        zoom *= 1 + 7 * ein(zt, 3)
    fr = veo_frame(ts, cx, zoom=zoom if zt <= 0 else 1.04)
    if zt > 0:
        s = 1 + 7 * ein(zt, 3)
        M = np.array([[s, 0, bx - s * bx], [0, s, by - s * by]], np.float32)
        fr = cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        fr = cv2.GaussianBlur(fr, (0, 0), 1 + 10 * zt)
        fr += (GOLD_HI * 0.5 + WHITE * 0.5) * ein(zt, 2) * 0.9
    # projector light + opening curtain
    if lt < 1.2:
        beam = np.exp(-(((XX - W / 2) / (300 + 900 * eout(lt / 1.0))) ** 2)) * (1 - eout(lt / 1.2)) * 0.6
        fr += beam[..., None] * GOLD_HI[None, None]
        curtain(fr, t, ein(min(lt / 0.75, 1), 2.2) * 1.0, 0.3 * (1 - lt))
    particles(fr, t, 0.55)
    light_sweep(fr, t, 16.80, 1.1, 0.42)
    light_sweep(fr, t, 23.9, 0.9, 0.25)
    # title (darken the top for legibility)
    if 16.6 <= t < 21.9:
        k2 = min(eout((t - 16.6) / 0.4), min(1, (21.9 - t) / 0.3))
        g = np.ones(H, np.float32); g[:620] = 1 - 0.55 * k2 * (1 - np.linspace(0, 1, 620)) ** 1.3
        fr *= g[:, None, None]
    if 16.74 <= t < 21.75:
        k = eout((t - 16.74) / 0.6)
        img = T("LYNSTYL", "Playfair-900", 196, "gold", tracking=10)
        a = k * min(1, (21.75 - t) / 0.25)
        glow = cv2.GaussianBlur(img[..., 3], (0, 0), 18) * (0.9 * (1 - eout((t - 16.74) / 1.2)) + 0.25)
        y = 300
        add_light(fr, glow[..., None] * GOLD_HI[None, None] * a, 540 - img.shape[1] / 2, y - img.shape[0] / 2)
        draw_word(fr, img, 540, y, t, 16.74, 21.75, style="zoomin")
    label(fr, "COUTURE · MADE TO MEASURE", 540, 460, t, 17.98, 21.75, size=34)
    label(fr, "ÉMERAUDE", 540, 1690, t, 22.44, BROOCH - 0.4, size=52)
    words = [("A BOW THAT", 23.80, 1470, 92, "ivory"), ("STOPS THE ROOM.", 24.40, 1580, 104, "gold")]
    for s, t0, y, sz, c in words:
        draw_word(fr, T(s, "Playfair-900", sz, c), 540, y, t, t0, BROOCH - 0.4)
    sparkle(fr, 540, 768, t, 24.0, 0.8, 1.2)
    sparkle(fr, 560, 760, t, 24.9, 0.6, 0.9)
    return fr


def sc_mannequin(t, n, t0, focus, z0, z1, label_s=None, label_t=None, extra=None, t1=None):
    """2.5D mannequin: bg slides, fg detached. focus=(x,y) in 1080x1920 coords"""
    lt = t - t0
    L = MQ[n]
    k = ramp(lt)
    z = z0 + (z1 - z0) * k
    fx, fy = focus
    par = (k - 0.5)
    fr = np.zeros((H, W, 3), np.float32)
    # background: slightly bigger, opposite slide
    zb = z * 1.04
    M = np.array([[zb, 0, fx - zb * fx - 40 * par], [0, zb, fy - zb * fy]], np.float32)
    fr = cv2.warpAffine(L["bg"], M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    fr = fr.astype(np.float32)
    particles(fr, t, 0.6, ox=-par * 80)
    M2 = np.array([[z, 0, fx - z * fx + 30 * par], [0, z, fy - z * fy]], np.float32)
    fg = cv2.warpAffine(L["fg"], M2, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    # contact shadow behind fg
    sh = cv2.GaussianBlur(fg[..., 3], (0, 0), 18)
    fr *= (1 - 0.45 * np.roll(np.roll(sh, 14, 0), 10, 1))[..., None]
    a = fg[..., 3:4]
    fr = fr * (1 - a) + fg[..., :3] * a
    P_FRONT.draw(fr, t, 0.8, ox=par * 160)
    return fr


def sc_prune(t):
    # starts zoomed into belt brooch (288,410 in 576x1024 -> 540,769)
    lt = t - BROOCH
    z0 = 4.0
    k = 1 - math.exp(-lt / 0.13)
    z = z0 + (1.0 - z0) * k
    z = z - 0.06 * min(lt / 2.8, 1) + 0.06  # slow push after
    fr = sc_mannequin(t, "mannequin-prune", BROOCH, (540, 769), z, z)
    if lt < 0.25:
        fr += (GOLD_HI * 0.5 + WHITE * 0.5) * (1 - lt / 0.25) ** 2 * 0.9
        fr = cv2.GaussianBlur(fr, (0, 0), 0.5 + 8 * (1 - lt / 0.25))
    for i, (x, y, d) in enumerate([(470, 640, 26.10), (640, 980, 26.35), (520, 1250, 26.60), (690, 1450, 26.85), (430, 1500, 27.2), (600, 560, 27.6)]):
        sparkle(fr, x, y, t, d, 0.6, 0.7)
    light_sweep(fr, t, 26.2, 1.0, 0.3)
    label(fr, "PRUNE", 540, 1700, t, 25.88, C_BB - 0.1, size=56)
    label(fr, "BRODÉE D'OR", 540, 230, t, 26.06, 27.05, size=32)
    label(fr, "PÉPLUM À DOUBLE VOLANT", 540, 230, t, 27.10, C_BB - 0.1, size=32)
    return fr


def person_scene(t, n, t0, scale_fit, z_from, z_to, focus=None, bottom=H + 10):
    lt = t - t0
    k = ramp(lt, 0.4)
    par = k - 0.5
    fr = velvet(t, -par * 120)
    particles(fr, t, 0.9, ox=-par * 60)
    c = PH[n]["cut"]
    h, w = c.shape[:2]
    z = z_from + (z_to - z_from) * k
    s = scale_fit * z
    # anchor: bottom centre, but when zoomed, around focus
    if focus is None:
        cx, cy = 540 + par * 25, bottom - h * s / 2
        place_rgba(fr, c, s, 0, cx, cy)
    else:
        fx, fy = focus  # point in source px that should be at screen centre at z_from
        # interpolate screen pos of image centre
        base_cx, base_cy = 540, bottom - h * scale_fit / 2
        tgt_cx = 540 - (fx - w / 2) * s
        tgt_cy = 960 - (fy - h / 2) * s
        m = (z - z_to) / max(z_from - z_to, 1e-3)
        cx = base_cx + (tgt_cx - base_cx) * m
        cy = base_cy * (1 - m) + tgt_cy * m + (bottom - h * s / 2 - (bottom - h * scale_fit / 2)) * (1 - m)
        place_rgba(fr, c, s, 0, cx, cy)
    P_FRONT.draw(fr, t, 0.8, ox=par * 180)
    return fr, s


def map_pt(n, s, x, y, bottom=H + 10, dx=0):
    h, w = PH[n]["cut"].shape[:2]
    return 540 + dx + (x - w / 2) * s, bottom - h * s + y * s


def sc_bleu_bordeaux(t):
    n = "photo-bleu-bordeaux"
    fr, s = person_scene(t, n, C_BB, 1.10, 1.12, 1.0)
    for (x, y), d in [((272, 410), 28.55), ((415, 650), 28.95), ((643, 668), 30.15), ((272, 410), 30.5)]:
        px, py = map_pt(n, s, x, y)
        sparkle(fr, px, py, t, d, 0.7, 1.0)
    light_sweep(fr, t, 28.6, 0.9, 0.3)
    label(fr, "BLEU ROI", 300, 330, t, 28.50, C_NI - 0.08, size=44)
    label(fr, "BORDEAUX", 790, 330, t, 30.08, C_NI - 0.08, size=44)
    return fr


def sc_noir_ivoire(t):
    n = "photo-noir-ivoire"
    lt = t - C_NI
    fr, s = person_scene(t, n, C_NI, 1.0, 3.0, 1.0, focus=(470, 470))
    label(fr, "NOIR & IVOIRE", 540, 1700, t, 30.86, C_ND - 0.08, size=46)
    return fr


def sc_ndop(t):
    # zoom in on golden placket (370,330 of 576x1024 -> ~ 694,619)
    lt = t - C_ND
    z = 1.0 + 0.9 * ease(lt / 1.9) + 0.08 * (1 - math.exp(-lt / 0.1))
    fr = sc_mannequin(t, "mannequin-ndop", C_ND, (694, 640), z, z)
    for (x, y, d) in [(694, 640, 32.4), (640, 560, 32.8), (740, 720, 33.2)]:
        sparkle(fr, x, y, t, d, 0.6, 0.8)
    light_sweep(fr, t, 32.3, 0.9, 0.3)
    label(fr, "NDOP COUTURE", 540, 1700, t, 32.28, C_DIP - 0.08, size=52)
    return fr


def sc_diptych(t):
    lt = t - C_DIP
    fr = velvet(t, 30)
    particles(fr, t, 1.0)
    k = eout(lt / 0.55, 4)
    close = 40 * ease(lt / 2.6)
    xl = -400 + (300 + 400) * k + close
    xr = 1480 - (1480 - 780) * k - close
    place_rgba(fr, CARDS_D["photo-ndop-1"], 1.0, -5 + 2 * k, xl, 930 - 20 * k)
    place_rgba(fr, CARDS_D["photo-ndop-2"], 1.0, 5 - 2 * k, xr, 960 + 10 * k)
    sparkle(fr, xl + 180, 690, t, 34.5, 0.7, 0.9)
    sparkle(fr, xr - 160, 760, t, 35.6, 0.7, 0.9)
    label(fr, "FOR HER", 300, 1420, t, 34.12, C_3M - 0.08, size=44)
    label(fr, "FOR HIM", 780, 1420, t, 35.50, C_3M - 0.08, size=44)
    if t >= 35.5:
        a = eout((t - 35.5) / 0.3) * min(1, (C_3M - 0.08 - t) / 0.15)
        d = T("·", "Mont-500", 60, GOLD, shadow=0)
        over(fr, d, 540 - d.shape[1] / 2, 1420 - d.shape[0] / 2, a)
    return fr


TRIO = [("mannequin-emeraude", 0.107), ("mannequin-prune", 0.176), ("mannequin-ndop", 0.15)]
TRIO_IMG = {n: cv2.resize(loadrgb(f"{S}/src/{n}.jpg"), (320, 569), interpolation=cv2.INTER_AREA) for n, _ in TRIO}


def sc_trio(t):
    lt = t - C_3M
    fr = velvet(t, -40)
    particles(fr, t, 0.9)
    colw, colh, gap = 320, 569, 20
    x0 = (W - (3 * colw + 2 * gap)) // 2
    y0 = 700
    for i, (n, hy) in enumerate(TRIO):
        k = eout((lt - i * 0.08) / 0.35, 4)
        if k <= 0: continue
        x = x0 + i * (colw + gap)
        y = int(y0 + 120 * (1 - k))
        im = np.dstack([TRIO_IMG[n], np.ones((colh, colw), np.float32)])
        over(fr, im, x, y, k)
        g = GOLD
        fr[y - 3:y, x - 3:x + colw + 3] = g; fr[y + colh:y + colh + 3, x - 3:x + colw + 3] = g
        fr[y:y + colh, x - 3:x] = g; fr[y:y + colh, x + colw:x + colw + 3] = g
        # crown
        tc = [37.80, 38.25, 38.70][i]
        if t >= tc - 0.3:
            p = (t - (tc - 0.3)) / 0.3
            head_y = y + hy * colh
            if p < 1:
                cy = -200 + (head_y - 60 + 200) * ein(p, 2)
                sc = 1.0
            else:
                q = t - tc
                cy = head_y - 60 - 26 * abs(math.sin(q * 10)) * math.exp(-q * 6)
                sc = 1.0 + 0.12 * math.exp(-q * 12)
            place_rgba(fr, CROWN, sc * 0.8, 6 * math.sin((t - tc) * 8) * math.exp(-max(t - tc, 0) * 4), x + colw / 2, cy)
            sparkle(fr, x + colw / 2, head_y - 90, t, tc, 0.6, 1.0)
    draw_word(fr, T("HONNÊTEMENT…", "Playfair-400i", 96, "ivory"), 540, 470, t, 36.72, C_CPL - 0.05, style="rise")
    draw_word(fr, T("LA GROSSE", "Playfair-900", 150, "ivory"), 540, 1460, t, 38.56, C_CPL - 0.05)
    draw_word(fr, T("TÊTE.", "Playfair-900", 190, "gold"), 540, 1640, t, 38.72, C_CPL - 0.05)
    return fr


def sc_couple(t):
    n = "photo-couple-bleu"
    fr, s = person_scene(t, n, C_CPL, 0.93, 1.3, 1.0)
    draw_word(fr, T("ÉCRIS-NOUS", "Playfair-900", 120, "ivory"), 540, 380, t, 39.52, C_END + 0.1)
    draw_word(fr, T("SUR WHATSAPP", "Playfair-900", 104, "gold"), 540, 520, t, 39.86, C_END + 0.1)
    return fr


BURST_N = 260
rb = np.random.default_rng(9)
BURST_A = rb.uniform(0, 6.283, BURST_N); BURST_S = rb.uniform(200, 900, BURST_N); BURST_R = rb.uniform(0.6, 1.4, BURST_N)
BURST_T = 48.25


def sc_end(t):
    lt = t - C_END
    fr = velvet(t)
    particles(fr, t, 1.1)
    k = eout(lt / 0.7)
    ly = 560
    img = LOGO_BIG
    glow = cv2.GaussianBlur(img[..., 3], (0, 0), 25) * (0.5 + 0.5 * math.exp(-max(t - 45.18, 0) / 0.6) * (t > 45.18))
    add_light(fr, glow[..., None] * GOLD[None, None] * 0.6 * k, 540 - img.shape[1] / 2, ly - img.shape[0] / 2)
    sc = 0.92 + 0.08 * k
    place_rgba(fr, img, sc, 0, 540, ly, k)
    # sweep on logo
    for t0 in (C_END + 0.35, 45.18):
        st = (t - t0) / 0.9
        if 0 < st < 1:
            h, w = img.shape[:2]
            yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
            band = np.exp(-(((xx + yy * 0.45) - (-200 + st * (w + 600))) / 60) ** 2)
            sw = np.dstack([np.broadcast_to(np.array([255, 246, 220], np.float32), (h, w, 3)), band * img[..., 3] * 0.85])
            place_rgba(fr, sw, sc, 0, 540, ly, k)
    label(fr, "DISCOVER THE CATALOGUE", 540, 1170, t, 41.04, size=36)
    if t >= 41.55:
        a = eout((t - 41.55) / 0.4)
        w1 = T("WHATSAPP", "Mont-500", 34, GOLD, tracking=14, shadow=0.6)
        w2 = T("671 445 049  ·  690 546 111", "Mont-400", 50, "ivory", tracking=3, shadow=0.6)
        over(fr, w1, 540 - w1.shape[1] / 2, 1265 - w1.shape[0] / 2 + 12 * (1 - a), a)
        over(fr, w2, 540 - w2.shape[1] / 2, 1335 - w2.shape[0] / 2 + 12 * (1 - a), a)
    # middle line: english then slogan
    draw_word(fr, T("Turn your idea", "Playfair-400i", 76, "ivory"), 540, 960, t, 42.56, 45.10, style="rise")
    draw_word(fr, T("into the real thing.", "Playfair-400i", 76, "gold"), 540, 1050, t, 43.04, 45.10, style="rise")
    draw_word(fr, T("La haute couture aux allures", "Playfair-400i", 66, "ivory"), 540, 960, t, 46.16, style="rise")
    draw_word(fr, T("d'antan et de modernité", "Playfair-400i", 66, "gold"), 540, 1045, t, 47.32, style="rise")
    # ornament bottom
    if t > 41.6:
        a = eout((t - 41.6) / 0.6)
        fr[1640:1642, 340:740] = fr[1640:1642, 340:740] * (1 - a) + GOLD * a
        tg = T("HAUTE COUTURE · CRÉATION · ÉLÉGANCE", "Mont-300", 26, GOLD, tracking=10, shadow=0)
        over(fr, tg, 540 - tg.shape[1] / 2, 1690 - tg.shape[0] / 2, a)
    # burst
    if t >= BURST_T:
        q = t - BURST_T
        for i in range(BURST_N):
            dist = BURST_S[i] * (1 - math.exp(-q * 2.2)) / 2.2 * 2.2
            x = 540 + math.cos(BURST_A[i]) * dist
            y = ly + math.sin(BURST_A[i]) * dist * 1.1 + 60 * q * q
            a = max(0, 1 - q / 1.4) * BURST_R[i]
            spr = P_MID.spr[i % 3]
            add_light(fr, spr[..., None] * GOLD_HI[None, None] * a, x - spr.shape[1] / 2, y - spr.shape[0] / 2)
    return fr


def scene(t):
    if t < A2: return sc_act1(t)
    if t < SK: return sc_calendar(t)
    if t < A3C: return sc_sketch(t)
    if t < OPEN: return sc_closed(t)
    if t < BROOCH: return sc_emerald(t)
    if t < C_BB: return sc_prune(t)
    if t < C_NI: return sc_bleu_bordeaux(t)
    if t < C_ND: return sc_noir_ivoire(t)
    if t < C_DIP: return sc_ndop(t)
    if t < C_3M: return sc_diptych(t)
    if t < C_CPL: return sc_trio(t)
    if t < C_END: return sc_couple(t)
    return sc_end(t)


GLINT_TEX = None


def transition(fr, t):
    for c, kind in TRANS.items():
        dt = t - c
        if kind == "glint" and -0.18 <= dt < 0.25:
            p = (dt + 0.18) / 0.43
            d = XX * 0.62 + YY * 0.38
            span = W * 0.62 + H * 0.38
            pos = -250 + p * (span + 500)
            band = np.exp(-((d - pos) / 70) ** 2) + 0.5 * np.exp(-((d - pos) / 260) ** 2)
            peak = math.exp(-(dt / 0.06) ** 2)
            fr = fr + band[..., None] * GOLD_HI[None, None] * 1.1 + (GOLD_HI * 0.6) * peak * 0.85
        elif kind == "flash" and -1.5 / FPS <= dt < 0.3:
            if dt < 0:
                a = 0.5
            else:
                a = math.exp(-dt / 0.07)
            fr = fr * (1 - a) + WHITE * a
        elif kind == "curtain" and -0.3 <= dt < 0.36:
            # curtain closes before cut, opens after
            if dt < 0:
                amt = 1 - eout((dt + 0.3) / 0.3, 2)
            else:
                amt = ein(dt / 0.36, 2)
            curtain(fr, t, amt, 0.4)
        # motion blur on cut (speed ramp feel)
        if kind in ("glint", "flash", "curtain") and 0 <= dt < 4 / FPS:
            L = int(70 * (1 - dt * FPS / 4)) | 1
            if L > 3:
                kk = np.ones((L, 1), np.float32) / L
                fr = cv2.filter2D(fr, -1, kk)
    return fr


def frame(t):
    if t >= FREEZE: t = FREEZE
    fr = scene(t)
    fr = transition(fr, t)
    # small logo top-right until half
    if t < HALF:
        a = 0.7 * min(1, (HALF - t) / 0.3)
        over(fr, LOGO_SMALL, W - LOGO_SMALL.shape[1] - 44, 44, a)
    grain(fr, t)
    dx, dy = shake_offset(t)
    if abs(dx) + abs(dy) > 0.5:
        M = np.array([[1.02, 0, -W * 0.01 + dx], [0, 1.02, -H * 0.01 + dy]], np.float32)
        fr = cv2.warpAffine(fr, M, (W, H), borderMode=cv2.BORDER_REFLECT)
    return np.clip(fr, 0, 255).astype(np.uint8)


if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "stills":
        import os
        os.makedirs(f"{S}/st", exist_ok=True)
        for a in sys.argv[2:]:
            t = float(a)
            Image.fromarray(frame(t)).save(f"{S}/st/t{t:05.2f}.jpg", quality=90)
        print("ok")
    elif mode == "chunk":
        i0, i1, out = int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
        p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                              "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(FPS), out], stdin=subprocess.PIPE)
        for i in range(i0, i1):
            p.stdin.write(frame(i / FPS).tobytes())
        p.stdin.close(); p.wait()
        print("chunk done", i0, i1)
