// Décors de JP 24 dessinés en code (remplacent les plans Veo P6 et P3 s'ils manquent).
import {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, ease, hasard, mix, prog} from '../motion/commun';
import {JP24} from './config';

const L = 1080;
const H = 1920;
const C = JP24.couleurs;

type Ctx = CanvasRenderingContext2D;
const Toile: React.FC<{dessin: (c: Ctx) => void}> = ({dessin}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, L, H);
    dessin(c);
  });
  return <canvas ref={ref} width={L} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** Halo lumineux additif. */
const halo = (c: Ctx, x: number, y: number, r: number, rvb: string, a: number) => {
  if (r < 0.4 || a < 0.01) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rvb},${a})`);
  g.addColorStop(0.25, `rgba(${rvb},${a * 0.35})`);
  g.addColorStop(1, `rgba(${rvb},0)`);
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
};
const OR = '255,190,80';

const ampoule = (c: Ctx, x: number, y: number, r: number, n: number, t: number) => {
  const eclat = 0.72 + 0.28 * Math.sin(t * 3.2 + hasard(n) * 6.28);
  c.globalCompositeOperation = 'lighter';
  halo(c, x, y, r * 7, OR, 0.55 * eclat);
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = `rgba(255,238,196,${eclat})`;
  c.beginPath();
  c.ellipse(x, y, r, r * 1.25, 0, 0, 7);
  c.fill();
};

/** Guirlande suspendue entre deux points. */
export const guirlande = (c: Ctx, x1: number, y1: number, x2: number, y2: number, fleche: number, n: number, r: number, graine: number, t: number) => {
  const pt = (u: number) => [mix(x1, x2, u), mix(y1, y2, u) + fleche * 4 * u * (1 - u)] as const;
  c.strokeStyle = 'rgba(8,12,30,0.9)';
  c.lineWidth = Math.max(1, r * 0.35);
  c.beginPath();
  for (let i = 0; i <= 40; i++) {
    const [x, y] = pt(i / 40);
    if (i) c.lineTo(x, y);
    else c.moveTo(x, y);
  }
  c.stroke();
  for (let i = 0; i <= n; i++) {
    const [x, y] = pt(i / n);
    ampoule(c, x, y + r, r, graine * 50 + i, t);
  }
};

const ciel = (c: Ctx, bas = H) => {
  const g = c.createLinearGradient(0, 0, 0, bas);
  g.addColorStop(0, C.nuitProfonde);
  g.addColorStop(0.65, C.nuit);
  g.addColorStop(1, '#16307C');
  c.fillStyle = g;
  c.fillRect(0, 0, L, H);
};

/** Arrière du SUV bleu nuit, dessiné au trait et aux reflets. Base au sol en (x, y), largeur l. */
const suvArriere = (c: Ctx, x: number, y: number, l: number, t: number) => {
  c.save();
  c.translate(x, y + Math.sin(t * 9) * l * 0.003);
  c.scale(l / 200, l / 200);
  // ombre et lumière au sol
  c.fillStyle = 'rgba(0,2,12,0.8)';
  c.beginPath();
  c.ellipse(0, 2, 112, 13, 0, 0, 7);
  c.fill();
  // roues
  c.fillStyle = '#02040c';
  for (const s of [-1, 1]) {
    c.beginPath();
    c.roundRect(s * 78 - 17, -36, 34, 38, 8);
    c.fill();
  }
  // caisse
  const g = c.createLinearGradient(0, -165, 0, -14);
  g.addColorStop(0, '#2B478F');
  g.addColorStop(0.4, '#14265F');
  g.addColorStop(1, '#070F2C');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-96, -16);
  c.bezierCurveTo(-106, -50, -103, -84, -91, -101);
  c.lineTo(-73, -151);
  c.bezierCurveTo(-66, -164, 66, -164, 73, -151);
  c.lineTo(91, -101);
  c.bezierCurveTo(103, -84, 106, -50, 96, -16);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(255,205,120,0.85)';
  c.lineWidth = 1.8;
  c.stroke();
  // rails de toit
  c.strokeStyle = 'rgba(220,230,255,0.6)';
  c.lineWidth = 2.4;
  for (const s of [-1, 1]) {
    c.beginPath();
    c.moveTo(s * 62, -161);
    c.lineTo(s * 44, -166);
    c.stroke();
  }
  // lunette
  const v = c.createLinearGradient(0, -150, 0, -104);
  v.addColorStop(0, '#0A1230');
  v.addColorStop(1, '#4A3A2A');
  c.fillStyle = v;
  c.beginPath();
  c.moveTo(-64, -146);
  c.lineTo(64, -146);
  c.lineTo(79, -103);
  c.lineTo(-79, -103);
  c.closePath();
  c.fill();
  c.save();
  c.clip();
  for (let i = 0; i < 7; i++) {
    const u = (hasard(i) + t * 0.5) % 1;
    halo(c, mix(-80, 80, hasard(i * 3)), mix(-150, -100, u), 11, OR, 0.6);
  }
  // appuie-têtes
  c.fillStyle = 'rgba(3,6,18,0.9)';
  for (const s of [-1, 1]) {
    c.beginPath();
    c.roundRect(s * 36 - 13, -124, 26, 24, 8);
    c.fill();
  }
  c.restore();
  // bandeau lumineux ambré (le rouge est réservé au logo)
  c.fillStyle = '#FFD78A';
  c.beginPath();
  c.roundRect(-92, -90, 184, 5, 3);
  c.fill();
  for (const s of [-1, 1]) {
    c.beginPath();
    c.roundRect(s * 80 - 15, -92, 30, 12, 5);
    c.fill();
  }
  c.fillStyle = 'rgba(2,5,16,0.75)';
  c.beginPath();
  c.roundRect(-30, -72, 60, 18, 3);
  c.fill();
  c.beginPath();
  c.roundRect(-84, -34, 168, 16, 6);
  c.fill();
  c.strokeStyle = 'rgba(160,190,255,0.35)';
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(-94, -46);
  c.lineTo(94, -46);
  c.stroke();
  c.globalCompositeOperation = 'lighter';
  for (const s of [-1, 1]) halo(c, s * 80, -86, 62, '255,170,60', 0.75);
  c.restore();
};

/** P6 : route de nuit vue de derrière, guirlandes dorées tendues au-dessus. `vue` change le cadrage. */
export const RouteNuit: React.FC<{t: number; vue?: 1 | 2}> = ({t, vue = 1}) => (
  <Toile
    dessin={(c) => {
      const hy = vue === 1 ? 800 : 620;
      const f = vue === 1 ? 1400 : 1150;
      const cam = vue === 1 ? 3.1 : 5.4;
      const roulis = vue === 1 ? 0 : -0.035;
      const vit = 19;
      c.translate(L / 2, hy);
      c.rotate(roulis);
      c.scale(1.06, 1.06);
      c.translate(-L / 2, -hy);
      const P = (x: number, h: number, z: number) => [L / 2 + (x * f) / z, hy + ((cam - h) * f) / z] as const;
      ciel(c, hy);
      // étoiles
      for (let i = 0; i < 60; i++) {
        c.fillStyle = `rgba(210,225,255,${0.2 + 0.5 * hasard(i * 7)})`;
        c.fillRect(hasard(i) * L, hasard(i + 99) * hy * 0.8, 3, 3);
      }
      // lueur et ville à l'horizon
      c.globalCompositeOperation = 'lighter';
      halo(c, L / 2, hy, 760, '255,170,70', 0.4);
      c.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 34; i++) {
        const x = -60 + i * 36;
        const h = 40 + hasard(i * 5) * 150 * (0.5 + Math.abs(x - 540) / 800);
        c.fillStyle = '#081339';
        c.fillRect(x, hy - h, 34, h + 4);
        for (let k = 0; k < 9; k++)
          if (hasard(i * 31 + k) > 0.45) {
            c.fillStyle = `rgba(255,205,120,${0.35 + 0.5 * hasard(i + k)})`;
            c.fillRect(x + 5 + (k % 3) * 9, hy - h + 9 + Math.floor(k / 3) * 14, 5, 7);
          }
      }
      // sol
      const s = c.createLinearGradient(0, hy, 0, H);
      s.addColorStop(0, '#1C3274');
      s.addColorStop(0.25, '#0B173F');
      s.addColorStop(1, '#040A20');
      c.fillStyle = s;
      c.fillRect(-200, hy, L + 400, H);
      const quad = (x1: number, x2: number, z1: number, z2: number, coul: string) => {
        c.fillStyle = coul;
        c.beginPath();
        const pts = [P(x1, 0, z1), P(x2, 0, z1), P(x2, 0, z2), P(x1, 0, z2)];
        pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.fill();
      };
      quad(-5.4, 5.4, 2, 300, 'rgba(5,11,32,0.85)');
      for (const x of [-5.2, 5.2]) quad(x - 0.09, x + 0.09, 2, 300, 'rgba(255,225,165,0.75)');
      const dep = (t * vit) % 9;
      for (let k = 0; k < 24; k++) {
        const z = k * 9 - dep + 3;
        if (z > 2) for (const x of [-1.8, 1.8]) quad(x - 0.08, x + 0.08, z, z + 3.4, 'rgba(235,240,255,0.75)');
      }
      // traînées de lumière des autres voitures
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 9; i++) {
        const cote = i % 2 ? 1 : -1;
        const z0 = 4 + ((hasard(i) * 90 + (cote < 0 ? -1 : 0.35) * t * 34 + 900) % 90);
        const xr = cote * (3.1 + hasard(i * 3) * 1.3);
        for (const dx of [-0.55, 0.55]) {
          const [xa, ya] = P(xr + dx, 0.7, z0);
          const [xb, yb] = P(xr + dx, 0.7, z0 + 24);
          const g = c.createLinearGradient(xa, ya, xb, yb);
          const col = cote < 0 ? '215,230,255' : '255,185,85';
          g.addColorStop(0, `rgba(${col},0.95)`);
          g.addColorStop(1, `rgba(${col},0)`);
          c.strokeStyle = g;
          c.lineCap = 'round';
          c.lineWidth = Math.min(16, 90 / z0);
          c.beginPath();
          c.moveTo(xa, ya);
          c.lineTo(xb, yb);
          c.stroke();
          halo(c, xa, ya, 260 / z0, col, 0.7);
        }
      }
      c.globalCompositeOperation = 'source-over';
      // guirlandes, du fond vers l'avant, avec leur reflet au sol
      const pas = 9;
      const dg = (t * vit) % pas;
      const rang = Math.floor((t * vit) / pas);
      for (let k = 10; k >= 0; k--) {
        const z = k * pas - dg + 2;
        if (z < 3.4) continue;
        const a = clamp((z - 3.4) / 2) * clamp((96 - z) / 25);
        c.globalAlpha = a;
        const [xa, ya] = P(-6.6, 8.2, z);
        const [xb, yb] = P(6.6, 8.2, z);
        const [xs, ys] = P(-6.6, 0, z);
        const [xt] = P(6.6, 0, z);
        c.strokeStyle = '#050B22';
        c.lineWidth = 130 / z;
        c.beginPath();
        c.moveTo(xa, ya);
        c.lineTo(xs, ys);
        c.moveTo(xb, yb);
        c.lineTo(xt, ys);
        c.stroke();
        guirlande(c, xa, ya, xb, yb, (1.5 * f) / z, 16, Math.min(17, 95 / z), k + rang, t);
        c.globalCompositeOperation = 'lighter';
        c.save();
        c.translate(L / 2, ys);
        c.scale(1, 0.16);
        halo(c, 0, 0, (7 * f) / z, OR, 0.16);
        c.restore();
        c.globalCompositeOperation = 'source-over';
      }
      c.globalAlpha = 1;
      // la voiture et ses phares
      const zc = vue === 1 ? 8.6 : 10.5;
      const xc = Math.sin(t * 0.9) * 0.12 + (vue === 1 ? 0 : 0.2);
      c.globalCompositeOperation = 'lighter';
      const [fx, fy] = P(xc, 0, zc + 9);
      c.save();
      c.translate(fx, fy);
      c.scale(1, 0.42);
      halo(c, 0, 0, 430, '255,200,120', 0.38);
      c.restore();
      c.globalCompositeOperation = 'source-over';
      const [cx, cy] = P(xc, 0, zc);
      c.globalCompositeOperation = 'lighter';
      c.save();
      c.translate(cx, cy + 30);
      c.scale(1, 0.35);
      halo(c, 0, 0, 330, '255,165,60', 0.5);
      c.restore();
      c.globalCompositeOperation = 'source-over';
      suvArriere(c, cx, cy, (2.05 * f) / zc, t);
    }}
  />
);

/** Fond de fête : nuit bleue, bokeh et guirlandes qui se balancent. */
export const FondGuirlandes: React.FC<{t: number; densite?: number; haut?: boolean}> = ({t, densite = 1, haut = false}) => (
  <Toile
    dessin={(c) => {
      ciel(c);
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 26 * densite; i++) {
        const x = (hasard(i * 3) * 1300 + t * (12 + 30 * hasard(i)) + 0) % 1300 - 110;
        const y = 500 + hasard(i * 5) * 1350;
        const r = 26 + hasard(i * 9) * 80;
        const bleu = i % 3 === 0;
        c.fillStyle = `rgba(${bleu ? '80,130,255' : OR},${0.05 + 0.1 * hasard(i * 2)})`;
        c.beginPath();
        c.arc(x, y, r, 0, 7);
        c.fill();
      }
      c.globalCompositeOperation = 'source-over';
      const b = Math.sin(t * 1.3) * 14;
      guirlande(c, -40, 120, 640, 60, 170 + b, 11, 12, 1, t);
      guirlande(c, 520, 40, 1130, 190, 190 - b, 10, 12, 2, t);
      if (!haut) {
        guirlande(c, -60, 1700, 1140, 1620, 150 + b, 17, 14, 3, t);
        guirlande(c, -60, 1500, 460, 1900, 90 - b, 9, 10, 4, t);
      }
    }}
  />
);

/** Guirlandes seules, en haut du cadre, à poser sur une vidéo. */
export const GuirlandeHaut: React.FC<{t: number}> = ({t}) => (
  <Toile
    dessin={(c) => {
      const b = Math.sin(t * 1.3) * 14;
      guirlande(c, -40, 120, 640, 60, 170 + b, 11, 12, 1, t);
      guirlande(c, 520, 40, 1130, 190, 190 - b, 10, 12, 2, t);
    }}
  />
);

/** Maison en fête au loin : façade, fenêtres chaudes, toit et porche bordés de lumières. */
export const MaisonFete: React.FC<{t: number}> = ({t}) => (
  <Toile
    dessin={(c) => {
      ciel(c);
      for (let i = 0; i < 80; i++) {
        c.fillStyle = `rgba(210,225,255,${0.2 + 0.6 * hasard(i * 7)})`;
        c.fillRect(hasard(i) * L, hasard(i + 50) * 1000, 3, 3);
      }
      const z = 1 + t * 0.045;
      c.translate(540, 1500);
      c.scale(z, z);
      c.translate(-540, -1500);
      c.globalCompositeOperation = 'lighter';
      halo(c, 540, 1330, 900, '255,165,60', 0.5);
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#050B22';
      c.fillRect(-300, 1610, 1700, 700);
      // palmiers
      for (const [px, ph, s] of [[70, 760, 1], [1015, 840, -1]] as const) {
        c.strokeStyle = '#040A1E';
        c.lineWidth = 22;
        c.beginPath();
        c.moveTo(px, 1620);
        c.quadraticCurveTo(px + 30 * s, 1250, px - 10 * s, ph + 60);
        c.stroke();
        for (let k = 0; k < 9; k++) {
          const a = -Math.PI * (k / 8) + Math.sin(t * 1.1 + k) * 0.04;
          c.lineWidth = 15;
          c.beginPath();
          c.moveTo(px - 10 * s, ph + 60);
          c.quadraticCurveTo(px + Math.cos(a) * 130, ph - 60 + Math.sin(a) * 90, px + Math.cos(a) * 210, ph + 90 + Math.sin(a) * 60);
          c.stroke();
        }
      }
      // façade
      const g = c.createLinearGradient(0, 1100, 0, 1620);
      g.addColorStop(0, '#142A6B');
      g.addColorStop(1, '#1E2F63');
      c.fillStyle = g;
      c.fillRect(190, 1150, 700, 470);
      c.fillStyle = '#0A1746';
      c.beginPath();
      c.moveTo(120, 1160);
      c.lineTo(540, 930);
      c.lineTo(960, 1160);
      c.closePath();
      c.fill();
      const fen = (x: number, y: number, l: number, h: number, n: number) => {
        c.globalCompositeOperation = 'lighter';
        halo(c, x + l / 2, y + h / 2, l * 1.5, '255,170,60', 0.5);
        c.globalCompositeOperation = 'source-over';
        const w = c.createLinearGradient(0, y, 0, y + h);
        w.addColorStop(0, '#FFE3A0');
        w.addColorStop(1, '#F2A33A');
        c.fillStyle = w;
        c.fillRect(x, y, l, h);
        c.save();
        c.beginPath();
        c.rect(x, y, l, h);
        c.clip();
        // convives en ombres
        c.fillStyle = 'rgba(70,34,10,0.75)';
        for (let i = 0; i < n; i++) {
          const px = x + (l * (i + 0.6)) / n + Math.sin(t * 2.4 + i * 2 + x) * 5;
          const py = y + h * (0.52 + 0.1 * hasard(i + x)) + Math.abs(Math.sin(t * 4 + i)) * -5;
          c.beginPath();
          c.arc(px, py, 17, 0, 7);
          c.fill();
          c.beginPath();
          c.roundRect(px - 28, py + 20, 56, 150, 22);
          c.fill();
        }
        c.restore();
        c.strokeStyle = '#0A1746';
        c.lineWidth = 7;
        c.strokeRect(x, y, l, h);
      };
      fen(240, 1240, 180, 190, 3);
      fen(660, 1240, 180, 190, 3);
      fen(475, 1310, 130, 310, 1);
      guirlande(c, 120, 1160, 540, 930, 6, 15, 9, 5, t);
      guirlande(c, 540, 930, 960, 1160, 6, 15, 9, 6, t);
      guirlande(c, 190, 1175, 540, 1175, 45, 11, 8, 7, t);
      guirlande(c, 540, 1175, 890, 1175, 45, 11, 8, 8, t);
      // allée bordée de lumières
      for (let i = 0; i < 7; i++)
        for (const s of [-1, 1]) {
          const u = i / 6;
          ampoule(c, 540 + s * mix(90, 420, u * u), mix(1640, 1900, u * u), mix(7, 17, u), i + 70, t);
        }
    }}
  />
);

/** P3 : la portière arrière s'ouvre, main gantée du chauffeur, lumière dorée de l'habitacle.
 *  `o` : ouverture de 0 à 1. */
export const Portiere: React.FC<{t: number; o: number; zoom: number}> = ({t, o, zoom}) => {
  const angle = o * 62;
  const rad = (angle * Math.PI) / 180;
  // position projetée de la poignée (charnière à gauche, perspective 2200 px)
  const PERSP = 2200;
  const cx = 110;
  const lp = 760;
  const px = 640;
  const zp = Math.sin(rad) * px;
  const k = PERSP / (PERSP - zp);
  const hx = 540 + (cx + Math.cos(rad) * px - 540) * k;
  const hyy = 960 + (1130 - 960) * k;
  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '56% 58%'}}>
      <Toile
        dessin={(c) => {
          ciel(c);
          c.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 16; i++) halo(c, (hasard(i * 3) * 1200 + t * 20) % 1200, 90 + hasard(i) * 330, 70 + 60 * hasard(i * 4), i % 3 ? OR : '90,140,255', 0.45);
          c.globalCompositeOperation = 'source-over';
          guirlande(c, -40, 90, 1120, 130, 150, 17, 13, 1, t);
          // caisse autour de la porte
          const g = c.createLinearGradient(0, 380, 0, 1800);
          g.addColorStop(0, '#2C4A9C');
          g.addColorStop(0.35, '#13255F');
          g.addColorStop(1, '#050B24');
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(-20, 440);
          c.bezierCurveTo(400, 385, 800, 400, 1100, 520);
          c.lineTo(1100, 1700);
          c.lineTo(-20, 1700);
          c.closePath();
          c.fill();
          c.strokeStyle = 'rgba(255,205,120,0.9)';
          c.lineWidth = 6;
          c.beginPath();
          c.moveTo(-20, 440);
          c.bezierCurveTo(400, 385, 800, 400, 1100, 520);
          c.stroke();
          c.fillStyle = '#02050F';
          c.fillRect(-20, 1640, 1140, 300);
          // habitacle
          c.save();
          c.beginPath();
          c.roundRect(110, 510, 760, 1090, [60, 90, 60, 40]);
          c.clip();
          const i1 = c.createLinearGradient(0, 510, 0, 1600);
          i1.addColorStop(0, '#5A3512');
          i1.addColorStop(0.5, '#C98634');
          i1.addColorStop(1, '#6B3F16');
          c.fillStyle = i1;
          c.fillRect(100, 500, 800, 1120);
          // vitre du fond
          c.fillStyle = '#0B1A4A';
          c.beginPath();
          c.roundRect(190, 590, 470, 260, 40);
          c.fill();
          c.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 8; i++) halo(c, 210 + hasard(i * 7) * 430, 620 + hasard(i * 2) * 200, 46, OR, 0.7);
          c.globalCompositeOperation = 'source-over';
          // banquette : dossier, appuie-tête, assise
          const cuir = c.createLinearGradient(300, 0, 860, 0);
          cuir.addColorStop(0, '#FFE2AC');
          cuir.addColorStop(1, '#B9772F');
          c.fillStyle = cuir;
          c.beginPath();
          c.roundRect(560, 700, 190, 150, 46);
          c.fill();
          c.beginPath();
          c.moveTo(500, 870);
          c.quadraticCurveTo(660, 820, 800, 880);
          c.lineTo(880, 1400);
          c.lineTo(460, 1340);
          c.closePath();
          c.fill();
          c.beginPath();
          c.roundRect(170, 1240, 680, 210, 70);
          c.fill();
          c.strokeStyle = 'rgba(110,60,15,0.55)';
          c.lineWidth = 5;
          for (let i = 0; i < 4; i++) {
            c.beginPath();
            c.moveTo(550 + i * 70, 880);
            c.lineTo(520 + i * 82, 1240);
            c.stroke();
            c.beginPath();
            c.moveTo(300 + i * 130, 1255);
            c.lineTo(280 + i * 135, 1440);
            c.stroke();
          }
          c.globalCompositeOperation = 'lighter';
          halo(c, 480, 560, 640, '255,170,80', 0.4);
          // filet de lumière d'ambiance
          c.fillStyle = 'rgba(255,225,160,0.9)';
          c.fillRect(120, 1500, 760, 8);
          c.restore();
          c.globalCompositeOperation = 'source-over';
          c.strokeStyle = 'rgba(2,5,16,0.9)';
          c.lineWidth = 14;
          c.beginPath();
          c.roundRect(110, 510, 760, 1090, [60, 90, 60, 40]);
          c.stroke();
          // la lumière se répand au sol
          c.globalCompositeOperation = 'lighter';
          c.save();
          c.translate(600, 1720);
          c.scale(1, 0.32);
          halo(c, 0, 0, 760, '255,190,90', 0.9 * o);
          c.restore();
          halo(c, 600, 1050, 900, '255,180,80', 0.4 * o);
        }}
      />
      <AbsoluteFill style={{perspective: PERSP, perspectiveOrigin: '540px 960px'}}>
        <div style={{position: 'absolute', left: cx, top: 510, width: lp, height: 1090, transformOrigin: '0 50%', transform: `rotateY(${-angle}deg)`}}>
          <svg width={lp} height={1090} viewBox={`0 0 ${lp} 1090`} style={{overflow: 'visible'}}>
            <defs>
              <linearGradient id="p24a" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#35559F" />
                <stop offset=".45" stopColor="#183072" />
                <stop offset=".56" stopColor="#2A4A9B" />
                <stop offset=".62" stopColor="#122558" />
                <stop offset="1" stopColor="#060D28" />
              </linearGradient>
              <linearGradient id="p24v" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#0A1538" />
                <stop offset="1" stopColor="#253C80" />
              </linearGradient>
              <linearGradient id="p24r" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset=".5" stopColor="#fff" stopOpacity=".4" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <clipPath id="p24c">
                <path d="M55 48 H640 Q690 60 702 130 L712 400 H55 Z" />
              </clipPath>
            </defs>
            <path d={`M60 0 H670 Q745 10 752 90 L${lp} 1050 Q760 1090 720 1090 H60 Q0 1090 0 1030 V60 Q0 0 60 0Z`} fill="url(#p24a)" stroke="#FFCB74" strokeWidth={5} />
            <g clipPath="url(#p24c)">
              <rect width={lp} height={420} fill="url(#p24v)" />
              {Array.from({length: 11}, (_, i) => (
                <circle key={i} cx={(hasard(i * 5) * 760 + t * 40) % 760} cy={70 + hasard(i * 2) * 310} r={12 + hasard(i) * 24} fill="#FFC65C" opacity={0.18 + 0.3 * hasard(i * 3)} />
              ))}
              <rect x={-300 + ((t * 420) % 1400)} width={170} height={420} fill="url(#p24r)" transform="skewX(-18)" />
            </g>
            <path d="M55 48 H640 Q690 60 702 130 L712 400 H55 Z" fill="none" stroke="#E8EEFF" strokeOpacity={0.75} strokeWidth={6} />
            <path d="M0 640 C250 610 500 610 760 650" stroke="#9DB7FF" strokeOpacity={0.5} strokeWidth={4} fill="none" />
            <path d="M0 930 C250 915 500 915 760 940" stroke="#FFCB74" strokeOpacity={0.6} strokeWidth={4} fill="none" />
            {/* poignée */}
            <rect x={520} y={588} width={200} height={62} rx={30} fill="#030818" opacity={0.75} />
            <rect x={510} y={594} width={215} height={38} rx={19} fill="#DDE6FF" />
            <rect x={522} y={600} width={190} height={9} rx={5} fill="#fff" />
          </svg>
        </div>
      </AbsoluteFill>
      {/* bras du chauffeur : manche sombre, manchette blanche, gant */}
      <svg width={L} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="p24m" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3A4468" />
            <stop offset=".3" stopColor="#141A31" />
            <stop offset="1" stopColor="#05070F" />
          </linearGradient>
          <linearGradient id="p24g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#B9BED2" />
          </linearGradient>
        </defs>
        <g transform={`translate(${hx} ${hyy}) rotate(${mix(14, 4, o)})`}>
          <path d="M150 -78 L900 -190 V150 L160 92 Z" fill="url(#p24m)" />
          <path d="M150 -78 L900 -190" stroke="#FFCB74" strokeWidth={5} />
          <path d="M330 -50 Q350 20 338 100 M520 -80 Q550 20 530 118" stroke="#000" strokeOpacity={0.45} strokeWidth={8} fill="none" />
          <circle cx={205} cy={62} r={9} fill="#FFCB74" />
          <circle cx={238} cy={67} r={9} fill="#FFCB74" />
          <path d="M112 -70 L156 -78 L164 92 L118 80 Z" fill="#fff" />
          {/* gant : paume puis quatre doigts repliés sur la poignée */}
          <path d="M120 -64 C70 -84 10 -80 -40 -58 L-52 20 C-20 62 60 84 122 72 Z" fill="url(#p24g)" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={-88 + i * 37} y={-54 + i * 2} width={40} height={104 - Math.abs(i - 1.4) * 8} rx={20} fill="url(#p24g)" stroke="#8F97B5" strokeWidth={3} />
          ))}
          <path d="M70 -62 C40 -96 -10 -98 -36 -84 C-48 -76 -38 -56 -20 -58 C10 -62 30 -52 52 -34 Z" fill="#fff" stroke="#8F97B5" strokeWidth={3} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
export const ouverture = (t: number, a: number, b: number) => ease.inOut(prog(t, a, b));
