import type { NotificationPreferences } from "@/types/notificationPreferences";

export const DEFAULT_NOTIFICATIONS: Readonly<NotificationPreferences> = {
  nearby: false,
  important: false,
  morning: false,
  evening: false,
  morningTime: "07:00",
  eveningTime: "18:00",
};

export const SUMMARY_HOURS = {
  morning: { min: "00:00", max: "11:59" },
  evening: { min: "12:00", max: "23:59" },
} as const;

export const NOTIFICATION_STORAGE_KEY = "awr:notification-preferences:v1";
export const NOTIFICATION_CHANGE_EVENT = "awr:notification-preferences-changed";
export const STORAGE_EVENT = "storage";
