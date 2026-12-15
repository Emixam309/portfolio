/** Paysage de points de l'en-tête. Un clic y lance une onde ; la souris soulève les points. */
interface Onde { x: number; y: number; t: number; force: number }

const DUREE = 3200;
const { sin, exp, min, max, floor, hypot, PI } = Math;

export function creerFond(canvas: HTMLCanvasElement) {
  const zone = canvas.parentElement!;
  const x = canvas.getContext('2d')!;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  let ondes: Onde[] = [];
  let image = 0;
  let visible = true;
  let pause = false;
  let prochaine = 1500;
  let horloge = 0; // temps de l'animation, figé pendant une pause
  let precedent = 0;
  let un = [255, 181, 69];
  let deux = [156, 196, 255];
  const souris = { x: 0.72, y: 0.55, cx: 0.72, cy: 0.55 };

  const teinte = (k: number, o: number) => {
    const [r, v, b] = un.map((a, i) => floor(a + (deux[i]! - a) * min(1, max(0, k))));
    return `rgba(${r},${v},${b},${min(1, o)})`;
  };
  const point = (px: number, py: number, r: number) => { x.beginPath(); x.arc(px, py, r, 0, 2 * PI); x.fill(); };

  /** Hauteur ajoutée par les ondes en un point de l'écran. */
  const hauteur = (px: number, py: number, t: number) => {
    let s = 0;
    for (const o of ondes) {
      const age = max(0, t - o.t);
      const d = hypot(px - o.x, (py - o.y) * 2.1);
      s += exp(-(((d - age * 0.34) / 52) ** 2)) * min(1, age / 260) * max(0, 1 - age / DUREE) ** 2 * o.force;
    }
    return min(1.2, s);
  };

  const relief = (l: number, h: number, t: number) => {
    const RANGS = 32;
    const demi = max(36, floor(l / 34));
    for (let r = 0; r < RANGS; r++) {
      const z = r / RANGS;
      const echelle = 0.35 + z * z * 1.6;
      const base = h * 0.42 + z * z * h * 0.64;
      for (let c = -demi; c <= demi; c++) {
        const px = l * 0.5 + (c + (r & 1) * 0.5 + 0.25) * max(l * 0.029, 26) * echelle;
        if (px < -5 || px > l + 5) continue;
        const m = exp(-((px / l - souris.x) ** 2 * 26 + (base / h - souris.y) ** 2 * 20));
        const o = hauteur(px, base, t);
        const haut = sin(c * 0.28 + t / 1700) * sin(r * 0.36 - t / 2300) + sin(c * 0.11 - t / 3100) * 0.5;
        x.fillStyle = teinte((px / l) * 0.45 + haut * 0.22 + m * 0.4 + o * 0.5, (0.16 + z * 0.55 + m * 0.4 + o * 0.5) * min(1, z * 9));
        point(px, base - (haut * 38 + m * 46 + o * 34) * echelle * (0.45 + z * 0.5), 0.8 + z * 1.5 + m * 1.1 + o * 1.6);
      }
    }
  };

  const anime = () => visible && !pause && !reduit.matches && !document.hidden;

  const dessine = (maintenant: number) => {
    if (anime()) horloge += min(50, max(0, maintenant - precedent));
    precedent = maintenant;
    const t = horloge;
    const ratio = min(2, devicePixelRatio || 1);
    const l = canvas.clientWidth;
    const h = canvas.clientHeight;
    const [L, H] = [Math.round(l * ratio), Math.round(h * ratio)];
    if (canvas.width !== L || canvas.height !== H) { canvas.width = L; canvas.height = H; }
    ondes = ondes.filter((o) => t - o.t < DUREE);
    if (t > prochaine && !ondes.length && anime()) {
      prochaine = t + 5200;
      ondes.push({ x: l * (0.55 + Math.random() * 0.4), y: h * (0.5 + Math.random() * 0.35), t, force: 0.6 });
    }
    souris.x += (souris.cx - souris.x) * 0.06;
    souris.y += (souris.cy - souris.y) * 0.06;
    x.setTransform(ratio, 0, 0, ratio, 0, 0);
    x.clearRect(0, 0, l, h);
    relief(l, h, t);
    image = anime() ? requestAnimationFrame(dessine) : 0;
  };
  const relance = () => { cancelAnimationFrame(image); precedent = performance.now(); dessine(precedent); };

  const couleurs = () => {
    const s = getComputedStyle(document.documentElement);
    const lis = (nom: string) => [1, 3, 5].map((i) => parseInt(s.getPropertyValue(nom).trim().slice(i, i + 2), 16));
    un = lis('--un');
    deux = lis('--deux');
    relance();
  };

  const position = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    return { px: e.clientX - b.left, py: e.clientY - b.top, l: b.width, h: b.height };
  };
  zone.addEventListener('pointermove', (e) => {
    const { px, py, l, h } = position(e);
    souris.cx = px / l;
    souris.cy = py / h;
  });
  zone.addEventListener('pointerdown', (e) => {
    if (!anime() || e.button || (e.target as Element).closest('a, button') || ondes.length > 5) return;
    const { px, py, h } = position(e);
    // Au-dessus de l'horizon il n'y a pas de points : l'onde part alors de l'horizon.
    ondes.push({ x: px, y: max(py, h * 0.44), t: horloge, force: 1 });
    prochaine = horloge + 7000;
  });
  new IntersectionObserver(([e]) => { visible = e!.isIntersecting; if (visible) relance(); }).observe(canvas);
  new ResizeObserver(relance).observe(canvas);
  document.addEventListener('visibilitychange', relance);
  reduit.addEventListener('change', relance);
  addEventListener('style-change', couleurs);
  couleurs();

  return { pause(valeur: boolean) { pause = valeur; relance(); } };
}
