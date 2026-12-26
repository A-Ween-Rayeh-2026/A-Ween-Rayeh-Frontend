import BookmarkBorderRounded from "@mui/icons-material/BookmarkBorderRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";

export const ROUTES = {
  home: "/",
  reports: "/reports",
  nearby: "/nearby",
  pinned: "/pinned",
  settings: "/settings",
} as const;

export const reportsHref = (slug?: string) =>
  slug
    ? `${ROUTES.reports}?checkpoint=${encodeURIComponent(slug)}`
    : ROUTES.reports;

export const NAVIGATION = [
  { key: "home", Icon: HomeRounded },
  { key: "pinned", Icon: BookmarkBorderRounded },
  { key: "settings", Icon: SettingsOutlined },
] as const;

export const BRAND_ICON = "/mark.svg";
export const MAIN_CONTENT_ID = "main-content";

export const BOTTOM_BAR_HEIGHT =
  "calc(4.5rem + env(safe-area-inset-bottom, 0px))";
