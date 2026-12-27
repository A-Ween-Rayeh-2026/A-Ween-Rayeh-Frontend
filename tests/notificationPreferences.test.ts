import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_NOTIFICATIONS } from "../src/constants/notificationPreferences";
import {
  parseNotificationPreferences as parse,
  validSummaryTime,
} from "../src/utils/notificationPreferences";

test("all notification options start off without stored preferences", () => {
  assert.deepEqual(parse(""), {
    nearby: false,
    important: false,
    morning: false,
    evening: false,
    morningTime: "07:00",
    eveningTime: "18:00",
  });
});

test("broken and unrelated data cannot enable a notification", () => {
  for (const input of [
    "{",
    "null",
    "[true]",
    "false",
    '{"nearby":"true","important":1,"evening":{}}',
  ]) {
    assert.deepEqual(parse(input), DEFAULT_NOTIFICATIONS);
  }
});

test("keeps only recognized choices and preserves valid fields separately", () => {
  const input = {
    nearby: true,
    morning: true,
    morningTime: "08:13",
    eveningTime: "30:99",
    extra: 42,
  };
  assert.deepEqual(parse(JSON.stringify(input)), {
    ...DEFAULT_NOTIFICATIONS,
    nearby: true,
    morning: true,
    morningTime: "08:13",
  });
});

test("reminder times survive switching a reminder off and back on", () => {
  const saved = {
    ...DEFAULT_NOTIFICATIONS,
    important: true,
    evening: true,
    eveningTime: "20:43",
  };
  const off = parse(JSON.stringify({ ...saved, evening: false }));
  assert.equal(off.evening, false);
  assert.deepEqual(parse(JSON.stringify({ ...off, evening: true })), saved);
});

test("morning ends before noon and evening ends before midnight", () => {
  for (const value of ["00:00", "11:59"]) {
    assert.ok(validSummaryTime("morning", value));
    assert.equal(validSummaryTime("evening", value), false);
  }
  for (const value of ["12:00", "23:59"]) {
    assert.ok(validSummaryTime("evening", value));
    assert.equal(validSummaryTime("morning", value), false);
  }
});

test("rejects partial times and invalid clock values", () => {
  for (const value of [
    null,
    0,
    "",
    "7:45",
    "24:00",
    "12:60",
    "06:79",
    "08:00:00",
    "07:40 ",
  ]) {
    assert.equal(validSummaryTime("morning", value), false);
    assert.equal(validSummaryTime("evening", value), false);
  }
});
