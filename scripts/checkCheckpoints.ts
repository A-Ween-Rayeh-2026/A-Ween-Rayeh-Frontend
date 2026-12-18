import assert from "node:assert/strict";
import { getCityBySlug } from "@/services/citiesApi";
import { getCheckpointBySlug, getCheckpoints } from "@/services/checkpointsApi";
import type { CheckpointStatus } from "@/types/checkpoint";

function checkStatus(status: CheckpointStatus) {
  assert.ok(status, "Missing checkpoint direction");
  if (status.condition === "unknown") {
    assert.equal(status.is_verified, null);
    if (status.observed_at === null) return;
  } else {
    assert.ok(
      ["open", "traffic", "heavy_traffic", "closed"].includes(status.condition),
    );
    assert.equal(typeof status.is_verified, "boolean");
  }
  assert.ok(
    typeof status.observed_at === "string" &&
      Number.isFinite(Date.parse(status.observed_at)),
    "Invalid observation time",
  );
}

async function checkCheckpoints() {
  const page = await getCheckpoints({ limit: 1 });
  const [item] = page.items;
  assert.ok(item, "No checkpoints found. Check the seed data.");
  const checkpoint = await getCheckpointBySlug(item.slug);
  assert.equal(checkpoint.slug, item.slug);
  assert.equal(checkpoint.type, "checkpoint");
  assert.ok(checkpoint.name_ar && checkpoint.name_en);
  checkStatus(checkpoint.entering);
  checkStatus(checkpoint.leaving);

  const [linkedCity] = checkpoint.cities;
  assert.ok(linkedCity, "Expected a checkpoint linked to a city");
  const city = await getCityBySlug(linkedCity.slug);
  assert.equal(city.slug, linkedCity.slug);
  const matches = await getCheckpoints({
    city: [city.slug],
    slug: [item.slug],
  });
  assert.equal(matches.total, 1);
  assert.equal(matches.items[0]?.slug, item.slug);
  console.log(`Checkpoint API check passed (${page.total} checkpoints)`);
}

checkCheckpoints().catch((error: unknown) => {
  console.error(
    "Checkpoint API check failed:",
    error instanceof Error ? error.message : "Unknown error",
  );
  process.exitCode = 1;
});
