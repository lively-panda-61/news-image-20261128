import { Canvas, hex, type RGB } from "./png.ts";

// Small pictograms drawn in white on a coloured tile.
export function drawIcon(cv: Canvas, kind: string, x: number, y: number, s: number, fg: RGB): void {
  const u = s / 24;
  const P = (px: number, py: number, w = 2, h = 2) =>
    cv.fill(Math.round(x + px * u), Math.round(y + py * u), Math.max(1, Math.round(w * u)), Math.max(1, Math.round(h * u)), fg);
  const L = (x0: number, y0: number, x1: number, y1: number) =>
    cv.line(Math.round(x + x0 * u), Math.round(y + y0 * u), Math.round(x + x1 * u), Math.round(y + y1 * u), fg);
  switch (kind) {
    case "blast":
      for (let a = 0; a < 8; a++) {
        const r = (a * Math.PI) / 4;
        L(12 + 3 * Math.cos(r), 12 + 3 * Math.sin(r), 12 + 10 * Math.cos(r), 12 + 10 * Math.sin(r));
      }
      cv.circle(Math.round(x + 12 * u), Math.round(y + 12 * u), Math.max(2, Math.round(4 * u)), fg);
      break;
    case "vote":
      P(4, 6, 16, 12);
      L(7, 12, 11, 16);
      L(11, 16, 18, 7);
      break;
    case "parliament":
      P(3, 18, 18, 3);
      for (const cx of [5, 10, 15]) P(cx, 8, 2, 10);
      cv.triangle(Math.round(x + 3 * u), Math.round(y + 7 * u), Math.round(x + 21 * u), Math.round(y + 7 * u), Math.round(x + 12 * u), Math.round(y + 2 * u), fg);
      break;
    case "cart":
      P(4, 4, 14, 2);
      P(5, 8, 12, 2);
      P(6, 12, 10, 2);
      L(5, 6, 7, 18);
      L(17, 6, 15, 18);
      cv.circle(Math.round(x + 8 * u), Math.round(y + 20 * u), Math.max(1, Math.round(1.6 * u)), fg);
      cv.circle(Math.round(x + 15 * u), Math.round(y + 20 * u), Math.max(1, Math.round(1.6 * u)), fg);
      break;
    case "quake":
      L(4, 4, 9, 10);
      L(9, 10, 6, 15);
      L(6, 15, 12, 20);
      L(14, 3, 18, 9);
      L(18, 9, 15, 14);
      L(15, 14, 20, 20);
      break;
    case "ship":
      P(3, 12, 18, 5);
      L(12, 3, 12, 12);
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 3 * u), Math.round(x + 12 * u), Math.round(y + 11 * u), Math.round(x + 19 * u), Math.round(y + 11 * u), fg);
      break;
    case "drone":
      for (const [cx, cy] of [[6, 6], [18, 6], [6, 18], [18, 18]]) cv.circle(Math.round(x + cx * u), Math.round(y + cy * u), Math.max(2, Math.round(3 * u)), fg);
      P(9, 9, 6, 6);
      L(6, 6, 18, 18);
      L(18, 6, 6, 18);
      break;
    case "court":
      L(12, 4, 12, 20);
      P(4, 4, 16, 2);
      L(6, 6, 6, 11);
      L(18, 6, 18, 11);
      P(3, 11, 6, 2);
      P(15, 11, 6, 2);
      break;
    case "boat":
      P(4, 13, 16, 5);
      L(12, 3, 12, 13);
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 3 * u), Math.round(x + 12 * u), Math.round(y + 12 * u), Math.round(x + 18 * u), Math.round(y + 12 * u), fg);
      break;
    case "shield":
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 21 * u), Math.round(x + 4 * u), Math.round(y + 6 * u), Math.round(x + 12 * u), Math.round(y + 3 * u), fg);
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 21 * u), Math.round(x + 20 * u), Math.round(y + 6 * u), Math.round(x + 12 * u), Math.round(y + 3 * u), fg);
      L(8, 12, 11, 15);
      L(11, 15, 17, 8);
      break;
    case "protest":
      cv.triangle(Math.round(x + 4 * u), Math.round(y + 8 * u), Math.round(x + 18 * u), Math.round(y + 4 * u), Math.round(x + 18 * u), Math.round(y + 16 * u), fg);
      P(4, 8, 3, 12);
      L(8, 20, 8, 13);
      break;
    case "tree":
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 2 * u), Math.round(x + 4 * u), Math.round(y + 13 * u), Math.round(x + 20 * u), Math.round(y + 13 * u), fg);
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 8 * u), Math.round(x + 3 * u), Math.round(y + 18 * u), Math.round(x + 21 * u), Math.round(y + 18 * u), fg);
      P(11, 18, 2, 4);
      break;
    case "chart":
      P(4, 14, 3, 7);
      P(10, 10, 3, 11);
      P(16, 5, 3, 16);
      L(3, 21, 21, 21);
      break;
    case "coin":
      cv.ring(Math.round(x + 12 * u), Math.round(y + 12 * u), Math.max(3, Math.round(9 * u)), fg, 2);
      P(10, 7, 4, 10);
      P(10, 7, 6, 2);
      P(10, 15, 6, 2);
      break;
    case "clinic":
      P(10, 4, 4, 16);
      P(4, 10, 16, 4);
      break;
    case "bank":
      cv.triangle(Math.round(x + 2 * u), Math.round(y + 8 * u), Math.round(x + 22 * u), Math.round(y + 8 * u), Math.round(x + 12 * u), Math.round(y + 3 * u), fg);
      for (const cx of [5, 10, 15]) P(cx, 10, 2, 7);
      P(3, 18, 18, 2);
      break;
    case "shirt":
      P(6, 5, 12, 13);
      cv.triangle(Math.round(x + 6 * u), Math.round(y + 5 * u), Math.round(x + 2 * u), Math.round(y + 10 * u), Math.round(x + 6 * u), Math.round(y + 11 * u), fg);
      cv.triangle(Math.round(x + 18 * u), Math.round(y + 5 * u), Math.round(x + 22 * u), Math.round(y + 10 * u), Math.round(x + 18 * u), Math.round(y + 11 * u), fg);
      break;
    case "flag":
      L(6, 3, 6, 21);
      cv.triangle(Math.round(x + 6 * u), Math.round(y + 3 * u), Math.round(x + 20 * u), Math.round(y + 7 * u), Math.round(x + 6 * u), Math.round(y + 11 * u), fg);
      break;
    case "speech":
      P(4, 5, 16, 10);
      cv.triangle(Math.round(x + 8 * u), Math.round(y + 15 * u), Math.round(x + 8 * u), Math.round(y + 20 * u), Math.round(x + 13 * u), Math.round(y + 15 * u), fg);
      break;
    case "factory":
      P(3, 10, 6, 11);
      P(9, 7, 6, 14);
      P(15, 12, 6, 9);
      L(5, 10, 5, 4);
      P(4, 3, 2, 2);
      break;
    case "plane":
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 3 * u), Math.round(x + 20 * u), Math.round(y + 12 * u), Math.round(x + 12 * u), Math.round(y + 13 * u), fg);
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 3 * u), Math.round(x + 4 * u), Math.round(y + 12 * u), Math.round(x + 12 * u), Math.round(y + 13 * u), fg);
      P(10, 13, 4, 7);
      break;
    case "storm":
      cv.circle(Math.round(x + 9 * u), Math.round(y + 9 * u), Math.max(2, Math.round(5 * u)), fg);
      cv.circle(Math.round(x + 15 * u), Math.round(y + 10 * u), Math.max(2, Math.round(6 * u)), fg);
      P(4, 12, 16, 4);
      L(8, 18, 6, 21);
      L(13, 18, 11, 21);
      L(18, 18, 16, 21);
      break;
    case "dove":
      cv.circle(Math.round(x + 12 * u), Math.round(y + 11 * u), Math.max(2, Math.round(5 * u)), fg);
      cv.triangle(Math.round(x + 12 * u), Math.round(y + 8 * u), Math.round(x + 21 * u), Math.round(y + 4 * u), Math.round(x + 17 * u), Math.round(y + 11 * u), fg);
      cv.triangle(Math.round(x + 9 * u), Math.round(y + 14 * u), Math.round(x + 4 * u), Math.round(y + 20 * u), Math.round(x + 12 * u), Math.round(y + 16 * u), fg);
      break;
    default:
      P(8, 8, 8, 8);
  }
}

// Hero scenes: simple drawn vignettes, one per lead story.
export function drawHeroScene(cv: Canvas, which: number, x: number, y: number, w: number, h: number): void {
  const sky = hex("#dfe9f2");
  const ink = hex("#141414");
  cv.fill(x, y, w, h, sky);
  if (which === 0) {
    // School building, smoke and blast burst (Kunar).
    cv.fill(x, y + h - 46, w, 46, hex("#8a6f4d"));
    cv.fill(x + 24, y + h - 110, w - 48, 64, hex("#e8dcc3"));
    cv.fill(x + 24, y + h - 122, w - 48, 12, hex("#b3261e"));
    for (let i = 0; i < 5; i++) cv.fill(x + 44 + i * 52, y + h - 96, 26, 30, hex("#3a3a3a"));
    cv.circle(x + w - 62, y + 52, 30, hex("#f5a623"));
    cv.circle(x + w - 62, y + 52, 18, hex("#e25822"));
    cv.circle(x + w - 62, y + 52, 9, hex("#fff3b0"));
    for (let a = 0; a < 10; a++) {
      const r = (a * Math.PI) / 5;
      cv.line(x + w - 62 + Math.round(30 * Math.cos(r)), y + 52 + Math.round(30 * Math.sin(r)), x + w - 62 + Math.round(46 * Math.cos(r)), y + 52 + Math.round(46 * Math.sin(r)), hex("#e25822"));
    }
    cv.fill(x + 30, y + 34, 90, 8, hex("#5b5b5b"));
    cv.fill(x + 44, y + 42, 60, 8, hex("#7a7a7a"));
  } else if (which === 1) {
    // Ballot box, flag stripes and rising sun (Taiwan vote).
    cv.fill(x, y + h - 40, w, 40, hex("#2e6b34"));
    cv.fill(x + w / 2 - 70, y + 66, 140, 78, hex("#0b5fa5"));
    cv.fill(x + w / 2 - 70, y + 66, 140, 12, hex("#ffffff"));
    cv.fill(x + w / 2 - 14, y + 30, 28, 40, hex("#ffffff"));
    cv.rect(x + w / 2 - 14, y + 30, 28, 40, ink, 2);
    cv.line(x + w / 2 - 8, y + 52, x + w / 2 - 1, y + 60, hex("#1d7a4f"));
    cv.line(x + w / 2 - 1, y + 60, x + w / 2 + 10, y + 40, hex("#1d7a4f"));
    cv.circle(x + 52, y + 46, 24, hex("#e25822"));
    cv.fill(x + w - 92, y + 30, 60, 10, hex("#b3261e"));
    cv.fill(x + w - 92, y + 44, 60, 10, hex("#ffffff"));
    cv.fill(x + w - 92, y + 58, 60, 10, hex("#0b5fa5"));
    void ink;
  } else {
    // Parliament columns under red-to-blue banners (Victoria).
    cv.fill(x, y + h - 34, w, 34, hex("#c9b896"));
    cv.fill(x + 40, y + 44, w - 80, 76, hex("#e8e0cc"));
    cv.triangle(x + 30, y + 44, x + w - 30, y + 44, x + w / 2, y + 18, hex("#1d3a5f"));
    for (let i = 0; i < 5; i++) cv.fill(x + 56 + i * 44, y + 52, 16, 62, hex("#ffffff"));
    cv.fill(x + 56, y + 52, 16, 62, hex("#b3261e"));
    cv.fill(x + w - 72, y + 52, 16, 62, hex("#0b5fa5"));
    cv.fill(x + 16, y + 26, 64, 12, hex("#b3261e"));
    cv.fill(x + w - 80, y + 26, 64, 12, hex("#0b5fa5"));
  }
}

// Simplified world map: continent blobs with story-location dots.
export function drawMap(cv: Canvas, x: number, y: number, w: number, h: number): void {
  const land = hex("#cfe3c2");
  const sea = hex("#bcd6ea");
  const ink = hex("#141414");
  cv.fill(x, y, w, h, sea);
  const blob = (cx: number, cy: number, rx: number, ry: number) => {
    for (let yy = -ry; yy <= ry; yy++) {
      for (let xx = -rx; xx <= rx; xx++) {
        if ((xx * xx) / (rx * rx) + (yy * yy) / (ry * ry) <= 1) cv.set(cx + xx, cy + yy, land);
      }
    }
  };
  blob(x + 150, y + 38, 120, 34); // N America
  blob(x + 210, y + 96, 42, 30); // S America
  blob(x + 480, y + 34, 34, 22); // Europe
  blob(x + 500, y + 78, 52, 40); // Africa
  blob(x + 640, y + 40, 150, 42); // Asia
  blob(x + 700, y + 96, 26, 16); // SE Asia / Indonesia
  blob(x + 800, y + 104, 44, 20); // Australia
  // [dotX, dotY, label, labelX, labelY] — label positions hand-placed so
  // no two labels overlap in the crowded Europe / Middle East cluster.
  const dots: Array<[number, number, string, number, number]> = [
    [120, 34, "LOS ANGELES", 129, 44], [168, 26, "OTTAWA", 177, 30], [205, 92, "EL HIERRO", 214, 87],
    [478, 40, "MADRID", 398, 26], [492, 52, "TIRANA", 468, 68], [512, 66, "GAZA", 438, 86],
    [540, 60, "RIYADH", 520, 38], [585, 74, "KUNAR", 566, 90], [640, 34, "NIZHYN", 618, 14],
    [712, 52, "TAIPEI", 690, 32], [742, 76, "MYANMAR", 716, 92], [806, 104, "MELBOURNE", 726, 110],
    [836, 108, "WELLINGTON", 845, 100],
  ];
  for (const [dx, dy, label, lx, ly] of dots) {
    cv.circle(x + dx, y + dy, 4, hex("#b3261e"));
    cv.ring(x + dx, y + dy, 7, ink, 1);
    cv.text(x + lx, y + ly, label, ink, 1);
  }
  cv.text(x + 8, y + 8, "WHERE IT HAPPENED", ink, 2);
}
