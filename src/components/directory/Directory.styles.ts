import SvgIcon from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

export const DirectoryRow = styled(Stack)({ alignItems: "center" });

export const CityArtwork = styled(SvgIcon)(({ theme }) => ({
  width: theme.spacing(8),
  height: "auto",
  "--sun": theme.palette.warning.main,
}));

export const SearchAnnouncement = styled(Typography)({
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
});

export const Tile = styled(Link)(({ theme }) => ({
  height: "100%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing(0.5),
  color: theme.palette.text.primary,
  textDecoration: "none",
  backgroundColor: theme.palette.background.paper,
  minHeight: theme.spacing(11.5),
  padding: theme.spacing(1.5, 2),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.spacing(2),
  "&:focus-visible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
  "&:hover, &:focus-visible": {
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.alpha(theme.palette.primary.main, 0.05),
  },
  "& svg": {
    flexShrink: 0,
    color: theme.palette.primary.main,
    maxWidth: "36%",
    height: "auto",
  },
  "&[data-all]": {
    color: theme.palette.primary.main,
    backgroundColor: theme.alpha(theme.palette.primary.main, 0.08),
    borderColor: theme.alpha(theme.palette.primary.main, 0.28),
    "&:hover": { borderColor: theme.palette.primary.main },
  },
  [theme.breakpoints.down("lg")]: {
    padding: theme.spacing(1.25, 1.5),
    "& strong": { ...theme.typography.subtitle1 },
  },
  [theme.breakpoints.down("sm")]: {
    minHeight: theme.spacing(10),
    padding: theme.spacing(1, 1.25),
    "& small": { ...theme.typography.caption },
  },
  [theme.breakpoints.down(380)]: {
    "& strong": { ...theme.typography.subtitle2 },
    "& svg": { maxWidth: "30%" },
  },
}));

export const ResultCount = styled("span")(({ theme }) => ({
  ...theme.typography.subtitle2,
  color: theme.palette.primary.main,
  backgroundColor: theme.alpha(theme.palette.primary.main, 0.09),
  borderRadius: theme.spacing(2),
  paddingInline: theme.spacing(1.15),
}));

export const DirectoryNote = styled(Stack)(({ theme }) => ({
  alignItems: "flex-start",
  paddingInline: theme.spacing(1),
  color: theme.palette.text.secondary,
}));

export const LocationRow = styled(Stack)(({ theme }) => ({
  paddingBlock: theme.spacing(1.5),
  "& + &": { borderBlockStart: `1px solid ${theme.palette.divider}` },
}));
