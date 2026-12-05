import test from "node:test";
import assert from "node:assert/strict";
import { prediction } from "../src/prediction.ts";
import { validateEntry } from "../src/gate.ts";

test("prediction passes the published gate", () => {
  assert.deepEqual(validateEntry(prediction), []);
});

test("prediction commits to a date and a reason", () => {
  assert.match(prediction, /^Friday, April 13, 2029:/);
  assert.match(prediction, /Apophis/);
  assert.match(prediction, /final bow/);
});

test("prediction has comfortable gate margin", () => {
  const characters = [...prediction].length;
  assert.equal(characters, 142);
  assert.equal(Buffer.byteLength(prediction, "utf8"), 142);
  assert.ok(characters <= 180, `expected a tight artifact, got ${characters} characters`);
});

test("prediction is one ASCII line", () => {
  assert.doesNotMatch(prediction, /[\r\n]/);
  assert.doesNotMatch(prediction, /[^\x00-\x7F]/);
});
