import type { SvgIconComponent } from "@mui/icons-material";
import type { ROUTES } from "@/constants/navigation";

export type PublicPage = keyof typeof ROUTES;

export type PageBannerProps = {
  title: string;
  description: string;
};

export type EmptyStateProps = {
  title: string;
  description: string;
  image: "map" | "bookmark";
};

export type PanelTitleProps = {
  Icon: SvgIconComponent;
  title: string;
};
