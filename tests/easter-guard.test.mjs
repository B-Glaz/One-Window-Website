// Easter eggs must never interrupt someone filling in a form, or move for reduced-motion visitors.
import { test } from "node:test";
import assert from "node:assert/strict";
import { isSafeToPlay } from "../App/Frontend/app/components/easter-eggs/guard.ts";

const element = (tag, parent = null, editable = false) => ({
  tagName: tag.toUpperCase(),
  isContentEditable: editable,
  closest(selector) {
    for (let node = this; node; node = node.parent) {
      if (selector.split(",").some((s) => s.trim().toUpperCase() === node.tagName)) return node;
    }
    return null;
  },
  parent,
});
const doc = (active, reduced = false) => ({
  activeElement: active,
  defaultView: { matchMedia: () => ({ matches: reduced }) },
});

test("plays when nothing is focused", () => {
  assert.equal(isSafeToPlay(doc(element("body"))), true);
});

test("does not play while typing in a form field", () => {
  const form = element("form");
  assert.equal(isSafeToPlay(doc(element("input", form))), false);
  assert.equal(isSafeToPlay(doc(element("textarea"))), false);
  assert.equal(isSafeToPlay(doc(element("button", form))), false);
});

test("does not play while focus is in the enquiry iframe", () => {
  assert.equal(isSafeToPlay(doc(element("iframe"))), false);
});

test("does not play in editable text", () => {
  assert.equal(isSafeToPlay(doc(element("div", null, true))), false);
});

test("does not play for reduced-motion visitors", () => {
  assert.equal(isSafeToPlay(doc(element("body"), true)), false);
});
