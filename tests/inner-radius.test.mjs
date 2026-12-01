import { test } from "node:test";
import assert from "node:assert/strict";
import { innerRadius } from "../App/Frontend/app/lib/inner-radius.ts";

test("small gap uses the concentric radius", () => {
  assert.equal(innerRadius(16, 0, 4), 12);
  assert.equal(innerRadius(12, 0, 4), 8);
});

test("parent border counts toward the gap", () => {
  assert.equal(innerRadius(12, 1, 4), 7);
});

test("medium gap holds a floor of half the outer radius", () => {
  assert.equal(innerRadius(12, 0, 8), 6);
});

test("large gap hands over to the element's own radius", () => {
  assert.equal(innerRadius(12, 0, 24, 10), 10);
  assert.equal(innerRadius(12, 0, 12, 10), 10);
});
