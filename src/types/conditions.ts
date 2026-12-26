import type { CONDITIONS } from "@/constants/conditions";

export type Condition = (typeof CONDITIONS)[number]["code"];

export type ConditionIconProps = {
  code: Condition;
};

export type DirectionStatus =
  | {
      condition: "unknown";
      is_verified: null;
      observed_at: string | null;
    }
  | {
      condition: Exclude<Condition, "unknown">;
      is_verified: boolean;
      observed_at: string;
    };
