import { MAX_PAGE_OFFSET } from "@/constants/api";
import type { PaginatedResponse } from "@/types/api";

export async function readPages<T extends { slug: string }>(
  load: (offset: number) => Promise<PaginatedResponse<T>>,
) {
  const entries = new Map<string, T>();
  let offset = 0;
  while (offset <= MAX_PAGE_OFFSET) {
    const page = await load(offset);
    if (
      page?.offset !== offset ||
      !Number.isSafeInteger(page.total) ||
      !Array.isArray(page.items) ||
      offset + page.items.length > page.total ||
      (!page.items.length && offset < page.total)
    ) {
      throw new Error("Invalid directory page");
    }

    for (const item of page.items) entries.set(item.slug, item);
    offset += page.items.length;
    if (offset === page.total) return [...entries.values()];
  }
  throw new RangeError("Directory exceeds the API offset limit");
}
