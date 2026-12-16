import { getHealth } from "@/services/healthApi";

async function checkApi() {
  const result = await getHealth();

  if (result?.status !== "ok") {
    throw new Error("Unexpected health response");
  }

  console.log("API health check passed");
}

checkApi().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Unknown error";
  console.error("API health check failed:", message);
  process.exitCode = 1;
});
