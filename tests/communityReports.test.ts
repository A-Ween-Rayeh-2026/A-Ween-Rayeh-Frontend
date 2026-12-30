import assert from "node:assert/strict";
import { test } from "node:test";
import { samplePlaces, sampleReports } from "@/data/reportExamples";
import {
  EARTH_RADIUS_METERS,
  MAX_PHOTO_BYTES,
  MAX_REPORT_ACCURACY_METERS,
  REPORT_WINDOW_MS,
} from "@/constants/reports";
import { submitMockReport, validateReport } from "@/services/mockReports";
import { validPhotoFile } from "@/utils/reportPhoto";
import { distanceMeters, proximityError } from "@/utils/reportDistance";
import type { ReportDraft } from "@/types/report";

const [gate, road] = samplePlaces;
const coords = { latitude: 32.25855, longitude: 35.18626, accuracy: 10 };
const draft: ReportDraft = {
  direction: "entering",
  condition: "open",
  description: "  Short queue  ",
};
const input = { place: gate, draft, reports: sampleReports };
function example() {
  const result = submitMockReport(input, coords);
  assert.ok("item" in result);
  return result.item;
}
test("adds an unverified update without coordinates or mutation", () => {
  const item = example();
  assert.equal(item.verified, false);
  assert.equal(item.description, "Short queue");
  assert.equal(item.placeId, gate.slug);
  assert.equal(item.id, "3");
  assert.ok(item.timestamp > 0);
  assert.equal(JSON.stringify(item).includes("32.25855"), false);
  assert.equal(input.reports.length, 2);
});
test("uses meters and rejects points beyond the 1.5 km boundary", () => {
  const origin = { latitude: 0, longitude: 0 };
  const at = (meters: number) => ({
    ...origin,
    accuracy: 5,
    latitude: (meters * 180) / (Math.PI * EARTH_RADIUS_METERS),
  });
  assert.equal(distanceMeters(origin, origin), 0);
  assert.ok(Math.abs(distanceMeters(origin, at(1500)) - 1500) < 0.001);
  assert.equal(proximityError(origin, at(1499.9)), undefined);
  assert.equal(proximityError(origin, at(1500.1)), "tooFar");
  assert.deepEqual(submitMockReport(input, at(0)), { error: "tooFar" });
});
test("fails closed for missing, invalid and imprecise checkpoint coordinates", () => {
  for (const position of [
    undefined,
    { ...coords, latitude: NaN },
    { ...coords, longitude: 181 },
  ]) {
    assert.deepEqual(submitMockReport(input, position), {
      error: "unavailable",
    });
  }
  for (const accuracy of [-1, NaN, MAX_REPORT_ACCURACY_METERS + 1])
    assert.deepEqual(submitMockReport(input, { ...coords, accuracy }), {
      error: "lowAccuracy",
    });
});
test("GPS uncertainty is independent of the 1.5 km reporting radius", () => {
  const accuracy = MAX_REPORT_ACCURACY_METERS;
  assert.equal(proximityError(coords, { ...coords, accuracy }), undefined);
  assert.equal(
    proximityError(coords, { ...coords, accuracy: accuracy + 1 }),
    "lowAccuracy",
  );
  assert.equal(
    proximityError(coords, { ...coords, latitude: 0, accuracy: 1 }),
    "tooFar",
  );
});
test("roads accept a destination without location, never a checkpoint direction", () => {
  const source = { ...input, place: road };
  assert.equal(validateReport(source), "required");
  assert.ok(
    "item" in
      submitMockReport({
        ...source,
        draft: { ...draft, direction: "towardHill" },
      }),
  );
});
test("validates a condition, direction and trimmed description", () => {
  const invalid: Partial<ReportDraft>[] = [
    { direction: null },
    { direction: "towardValley" },
    { condition: null },
    { description: "  " },
    { description: "a".repeat(301) },
  ];
  for (const patch of invalid)
    assert.equal(
      validateReport({ ...input, draft: { ...draft, ...patch } }),
      "required",
    );
});
test("suppresses repeated updates and accepts changed information", () => {
  const item = example();
  const source = {
    ...input,
    reports: [item],
    draft: { ...draft, description: "short   QUEUE" },
  };
  assert.equal(validateReport(source, item.timestamp + 59999), "duplicate");
  assert.equal(validateReport(source, item.timestamp + 60000), undefined);
  assert.equal(
    validateReport({ ...source, draft: { ...draft, condition: "traffic" } }),
    undefined,
  );
});
test("links corrections to a report at the same place", () => {
  const update = { ...input, draft: { ...draft, correctionOf: "2" } };
  const result = submitMockReport(update, coords);
  assert.ok("item" in result);
  assert.equal(result.item.correctionOf, "2");
  assert.equal(result.item.verified, false);
  assert.equal(
    validateReport({
      ...update,
      place: road,
      draft: { ...update.draft, direction: "towardHill" },
    }),
    "required",
  );
});
test("limits the current demo session to five reports in ten minutes", () => {
  const item = example();
  const source = {
    ...input,
    reports: Array.from({ length: 5 }, (_, i) => ({
      ...item,
      id: String(i),
      description: String(i),
    })),
  };
  assert.equal(validateReport(source, item.timestamp), "rate");
  assert.equal(
    validateReport(source, item.timestamp + REPORT_WINDOW_MS),
    undefined,
  );
});
test("rejects empty, oversized and unsupported photo files", () => {
  const file = (size: number, type = "image/jpeg") =>
    new File([new Uint8Array(size)], "photo", { type });
  assert.ok(validPhotoFile(file(MAX_PHOTO_BYTES)));
  for (const bad of [
    file(0),
    file(MAX_PHOTO_BYTES + 1),
    file(30, "image/svg+xml"),
  ])
    assert.equal(validPhotoFile(bad), false);
});
