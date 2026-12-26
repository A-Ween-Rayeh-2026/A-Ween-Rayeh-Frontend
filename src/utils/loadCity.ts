import { cache } from "react";
import { getDirectoryCity } from "@/services/directoryApi";

export const loadCity = cache(async (slug: string) => {
  try {
    return await getDirectoryCity(slug);
  } catch {
    return undefined;
  }
});
