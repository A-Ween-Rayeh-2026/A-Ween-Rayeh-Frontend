import assert from "node:assert/strict";
import { test } from "node:test";
import { MAX_API_TEXT_LENGTH } from "@/constants/api";
import type { Checkpoint } from "@/types/checkpoint";
import { parsePins, selectPins, updatePins } from "@/utils/pinnedCheckpoints";

test("ignores malformed storage and keeps unique valid slugs in order", () => {
  for (const raw of ["", "{", "null", "42", "{}"]) {
    assert.deepEqual(parsePins(raw), []);
  }
  const raw = JSON.stringify([
    "first",
    null,
    {},
    2,
    "",
    " ",
    "..",
    ".",
    "x\0",
    "first",
    "ثاني",
    "a".repeat(MAX_API_TEXT_LENGTH + 1),
  ]);
  assert.deepEqual(parsePins(raw), ["first", "ثاني"]);
});

test("pinning is idempotent and puts new checkpoints first", () => {
  const initial = ["a"];
  const next = updatePins(initial, "b", true);
  assert.deepEqual(next, ["b", "a"]);
  assert.deepEqual(initial, ["a"]);
  assert.equal(updatePins(next, "a", true), next);
  assert.equal(updatePins(next, "absent", false), next);
});

test("undo restores a removed pin in place without discarding other changes", () => {
  const pins = ["a", "b", "c"];
  const removed = updatePins(pins, "b", false);
  assert.deepEqual(removed, ["a", "c"]);
  const updated = updatePins(removed, "c", false);
  assert.deepEqual(updatePins(updated, "b", true, pins.indexOf("b")), [
    "a",
    "b",
  ]);
});

test("uses current directory data in pin order and separates missing slugs", () => {
  const checkpoint: Checkpoint = {
    type: "checkpoint",
    slug: "first",
    name_ar: "الأول",
    name_en: "First",
    latitude: 0,
    longitude: 0,
    distance_meters: null,
    cities: [],
    entering: { condition: "unknown", is_verified: null, observed_at: null },
    leaving: { condition: "unknown", is_verified: null, observed_at: null },
  };
  const other = { ...checkpoint, slug: "second" };
  const pins = ["second", "gone", "first"];
  const result = selectPins(pins, [checkpoint, other]);
  assert.deepEqual(result.checkpoints, [other, checkpoint]);
  assert.deepEqual(result.missing, ["gone"]);
  const fresh = { ...checkpoint, name_en: "Updated" };
  assert.equal(selectPins(pins, [fresh]).checkpoints[0], fresh);
  assert.deepEqual(pins, ["second", "gone", "first"]);
});
