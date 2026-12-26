import assert from "node:assert/strict";
import { getCityBySlug } from "@/services/citiesApi";
import { getCheckpointBySlug, getCheckpoints } from "@/services/checkpointsApi";
import { getDirectory, getDirectoryCity } from "@/services/directoryApi";
import { isCheckpoint } from "@/utils/directoryValidation";

async function checkDirectory(slug: string) {
  const city = await getDirectoryCity(slug);
  assert.ok(city, "City not found");
  const [all, filtered] = await Promise.all([
    getDirectory(),
    getDirectory({ citySlug: city.slug }),
  ]);
  const entry = all.cities.find((item) => item.slug === city.slug);
  assert.ok(entry, "City is missing from the directory");
  assert.equal(filtered.checkpoints.length, entry.count);
  const expected = all.checkpoints.filter((item) =>
    item.cities.some((place) => place.slug === city.slug),
  );
  assert.deepEqual(
    filtered.checkpoints.map((item) => item.slug).sort(),
    expected.map((item) => item.slug).sort(),
  );
  console.log(
    `Directory check passed (${all.cities.length} cities, ${entry.count} checkpoints in ${city.slug})`,
  );
}

async function verifyCheckpointApi() {
  const page = await getCheckpoints({ limit: 1 });
  const [item] = page.items;
  assert.ok(item, "No checkpoints found. Check the seed data.");
  const checkpoint = await getCheckpointBySlug(item.slug);
  assert.equal(checkpoint.slug, item.slug);
  assert.ok(isCheckpoint(checkpoint), "Invalid checkpoint detail");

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
  await checkDirectory(process.argv[2] ?? city.slug);
  console.log(`Checkpoint API check passed (${page.total} checkpoints)`);
}

verifyCheckpointApi().catch((error: unknown) => {
  console.error(
    "Checkpoint API check failed:",
    error instanceof Error ? error.message : "Unknown error",
  );
  process.exitCode = 1;
});
