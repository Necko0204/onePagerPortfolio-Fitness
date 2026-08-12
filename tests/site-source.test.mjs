import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pageUrl = new URL("../app/page.tsx", import.meta.url);
const layoutUrl = new URL("../app/layout.tsx", import.meta.url);

test("uses the Daily Grind Athletics brand", async () => {
  const [page, layout] = await Promise.all([
    readFile(pageUrl, "utf8"),
    readFile(layoutUrl, "utf8"),
  ]);

  assert.match(page, /Daily Grind Athletics/);
  assert.match(layout, /Daily Grind Athletics/);
});

test("uses the native pointer", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.doesNotMatch(page, /CustomCursor|useMotionValue|pointermove/);
});
