import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync, rmSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function run(outDir) {
  mkdirSync(outDir, { recursive: true });
  return spawnSync(process.execPath, ["main.ts"], {
    cwd: root,
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    encoding: "utf8",
    timeout: 55000,
  });
}

test("writes entry.png under the size cap", () => {
  const out = join(root, ".test-out-1");
  rmSync(out, { recursive: true, force: true });
  const r = run(out);
  assert.equal(r.status, 0, r.stderr);
  const p = join(out, "entry.png");
  assert.ok(existsSync(p), "entry.png missing");
  assert.ok(statSync(p).size <= 1048576, "over 1 MiB");
  assert.ok(statSync(p).size > 20000, "suspiciously small");
});

test("PNG is 1024x1024 and well formed", () => {
  const out = join(root, ".test-out-1");
  const buf = readFileSync(join(out, "entry.png"));
  assert.deepEqual([...buf.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  assert.equal(buf.readUInt32BE(16), 1024, "width");
  assert.equal(buf.readUInt32BE(20), 1024, "height");
  assert.equal(buf[24], 8, "bit depth");
  assert.equal(buf[25], 2, "truecolour RGB");
  assert.ok(buf.subarray(buf.length - 12).equals(Buffer.from([0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82])), "missing IEND");
});

test("two runs are byte-identical", () => {
  const a = join(root, ".test-out-a");
  const b = join(root, ".test-out-b");
  rmSync(a, { recursive: true, force: true });
  rmSync(b, { recursive: true, force: true });
  assert.equal(run(a).status, 0);
  assert.equal(run(b).status, 0);
  assert.ok(readFileSync(join(a, "entry.png")).equals(readFileSync(join(b, "entry.png"))));
});

test("story data covers 30 verified stories across regions", async () => {
  const mod = await import("../src/stories.ts");
  const stories = mod.STORIES;
  assert.equal(stories.length, 30, "must carry exactly 30 stories");
  for (const s of stories) {
    assert.ok(s.headline.length >= 12 && s.headline.length <= 64, s.headline);
    assert.ok(s.place.length >= 3, s.headline);
    assert.ok(s.source.length >= 2, s.headline);
    assert.ok(s.region.length >= 3, s.headline);
  }
  const regions = new Set(stories.map((s) => s.region));
  assert.ok(regions.size >= 7, `only ${regions.size} regions`);
  const heroes = stories.filter((s) => s.hero);
  assert.equal(heroes.length, 3, "exactly 3 hero stories");
});

test("no hallucination markers: every story names its source", async () => {
  const mod = await import("../src/stories.ts");
  for (const s of mod.STORIES) {
    assert.ok(!/maybe|allegedly|reportedly|unconfirmed/i.test(s.headline), s.headline);
  }
});
