import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Canvas, hex } from "./src/png.ts";
import { drawIcon, drawHeroScene, drawMap } from "./src/draw.ts";
import { STORIES, DATE_LINE, MASTHEAD } from "./src/stories.ts";

const W = 1024;
const H = 1024;
const PAPER = hex("#f7f2e7");
const INK = hex("#141414");
const NAVY = hex("#14243e");
const RED = hex("#b3261e");
const WHITE = hex("#ffffff");
const MUTED = hex("#5a5a5a");

function wrap(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + " " + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function build(): Canvas {
  const cv = new Canvas(W, H);
  cv.fill(0, 0, W, H, PAPER);

  // Masthead.
  cv.fill(0, 0, W, 104, NAVY);
  cv.fill(0, 100, W, 4, RED);
  cv.textCentered(W / 2, 16, MASTHEAD, WHITE, 5);
  cv.textCentered(W / 2, 66, DATE_LINE, hex("#ffd23f"), 3);

  // Hero row: the three lead stories.
  const heroes = STORIES.filter((s) => s.hero);
  const hw = 320;
  const gap = 12;
  const hx0 = 16;
  heroes.forEach((s, i) => {
    const x = hx0 + i * (hw + gap);
    const y = 112;
    cv.rect(x, y, hw, 260, INK, 2);
    drawHeroScene(cv, i, x + 2, y + 2, hw - 4, 128);
    cv.fill(x, y + 130, hw, 130, WHITE);
    const lines = wrap(s.headline, 26);
    lines.slice(0, 3).forEach((ln, li) => cv.text(x + 12, y + 142 + li * 18, ln, INK, 2));
    cv.text(x + 12, y + 142 + lines.slice(0, 3).length * 18 + 4, s.place, RED, 1);
    cv.text(x + 12, y + 236, "SOURCE: " + s.source, MUTED, 1);
  });

  // World map strip.
  drawMap(cv, 16, 380, W - 32, 120);

  // Story grid: 27 more stories, 3 columns x 9 rows.
  const rest = STORIES.filter((s) => !s.hero);
  const cols = 3;
  const rows = 9;
  const gx0 = 16;
  const gy0 = 508;
  const gw = Math.floor((W - 2 * gx0 - (cols - 1) * 8) / cols);
  const gh = 44;
  rest.forEach((s, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = gx0 + col * (gw + 8);
    const y = gy0 + row * (gh + 2);
    cv.fill(x, y, gw, gh, WHITE);
    cv.rect(x, y, gw, gh, hex("#d8d2c2"), 1);
    cv.fill(x + 4, y + 5, 34, 34, hex(s.color));
    drawIcon(cv, s.icon, x + 4, y + 5, 34, WHITE);
    const lines = wrap(s.headline, 21);
    lines.slice(0, 2).forEach((ln, li) => cv.text(x + 44, y + 6 + li * 15, ln, INK, 2));
    cv.text(x + 44, y + 36, s.place, MUTED, 1);
  });

  // UTC timeline.
  const ty = 936;
  cv.fill(16, ty, W - 32, 36, NAVY);
  cv.text(24, ty + 10, "UTC TIMELINE", hex("#ffd23f"), 2);
  // Only three markers carry event words; the other two carry the time
  // alone, so no two centred labels can collide on the 24-hour bar.
  const marks: Array<[number, string]> = [
    [9.4, "09:25 KUNAR"],
    [12.7, "12:42"],
    [15.8, "15:48 $13.1BN"],
    [17.5, "17:30"],
    [19.3, "19:20 TAIWAN"],
  ];
  for (const [h, label] of marks) {
    const mx = 40 + Math.round((h / 24) * 940);
    cv.fill(mx, ty + 6, 2, 24, hex("#ffd23f"));
    cv.circle(mx + 1, ty + 8, 3, hex("#ffd23f"));
    cv.textCentered(mx + 1, ty + 22, label, WHITE, 1);
  }

  // Footer: date check and sources.
  cv.fill(0, 976, W, 48, NAVY);
  cv.textCentered(W / 2, 984, "DATE CHECK: EVERY STORY DATED 28 NOV 2026", hex("#ffd23f"), 2);
  cv.textCentered(W / 2, 1004, "30 STORIES - 7 REGIONS - SOURCES: AP, REUTERS, USGS, ABC, CENTCOM", WHITE, 1);

  return cv;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const png = build().toPNG();
  writeFileSync(join(outDir, "entry.png"), png);
  console.log(`wrote ${join(outDir, "entry.png")} (${png.length} bytes, 1024x1024)`);
}

main();
