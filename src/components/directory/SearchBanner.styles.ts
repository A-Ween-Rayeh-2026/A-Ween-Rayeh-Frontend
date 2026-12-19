import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { Banner } from "@/components/layout/PageBannerStyles";

export const CompactBanner = styled(Banner)(({ theme }) => ({
  minHeight: theme.spacing(21),
  padding: theme.spacing(3, 4),
  "& h1": { fontSize: "clamp(1.5rem, 3.6vw, 2rem)" },
  "&::before": { width: "53%" },
  [theme.breakpoints.down("md")]: {
    minHeight: theme.spacing(19),
    padding: theme.spacing(2.5, 3),
    "&::before": { width: "45%" },
  },
  [theme.breakpoints.down("sm")]: {
    minHeight: 0,
    padding: theme.spacing(2.5, 2),
    "&::before": { width: "100%", opacity: 0.3 },
  },
}));

export const SearchContent = styled(Stack)(({ theme }) => ({
  position: "relative",
  width: "49%",
  [theme.breakpoints.down("md")]: { width: "60%" },
  [theme.breakpoints.down("sm")]: { width: "100%" },
}));
