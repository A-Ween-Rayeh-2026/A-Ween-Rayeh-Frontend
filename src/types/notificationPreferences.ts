export type SummaryPeriod = "morning" | "evening";
export type NotificationOption = "nearby" | "important" | SummaryPeriod;
export type NotificationPreferences = Record<NotificationOption, boolean> &
  Record<`${SummaryPeriod}Time`, string>;
