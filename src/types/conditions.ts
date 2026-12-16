import type { CONDITIONS } from "@/constants/conditions";

export type Condition = (typeof CONDITIONS)[number]["code"];

export type ConditionIconProps = {
  code: Condition;
};
