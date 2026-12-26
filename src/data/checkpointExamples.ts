import type { CheckpointExample } from "@/types/checkpointCard";

export const CHECKPOINT_EXAMPLES: CheckpointExample[] = [
  {
    id: 1,
    entering: {
      condition: "open",
      is_verified: true,
      observed_at: "2026-01-01T07:15:00Z",
    },
    leaving: {
      condition: "traffic",
      is_verified: false,
      observed_at: "2026-01-01T07:17:00Z",
    },
  },
  {
    id: 2,
    entering: {
      condition: "heavy_traffic",
      is_verified: false,
      observed_at: "2026-01-01T08:00:00Z",
    },
    leaving: {
      condition: "closed",
      is_verified: true,
      observed_at: "2026-01-01T08:01:00Z",
    },
  },
  {
    id: 3,
    entering: {
      condition: "unknown",
      is_verified: null,
      observed_at: "2025-12-01T12:10:00Z",
    },
    leaving: { condition: "unknown", is_verified: null, observed_at: null },
  },
];
