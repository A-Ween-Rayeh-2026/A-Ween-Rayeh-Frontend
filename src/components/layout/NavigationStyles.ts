import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import Link from "next/link";
import { BOTTOM_BAR_HEIGHT } from "@/constants/navigation";

export const Navigation = styled(Stack)(({ theme }) => ({
  alignSelf: "stretch",
  gap: theme.spacing(0.5),
  [theme.breakpoints.down("md")]: {
    position: "fixed",
    insetInline: 0,
    insetBlockEnd: 0,
    minHeight: BOTTOM_BAR_HEIGHT,
    paddingBottom: "env(safe-area-inset-bottom, 0px)",
    backgroundColor: theme.palette.background.paper,
    borderBlockStart: `1px solid ${theme.palette.divider}`,
    boxShadow: `0 -4px 24px ${theme.alpha(theme.palette.common.black, 0.04)}`,
    zIndex: theme.zIndex.appBar,
  },
})) as typeof Stack;

export const NavLink = styled(Link)(({ theme }) => ({
  ...theme.typography.subtitle2,
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  paddingInline: theme.spacing(2.25),
  color: theme.palette.text.secondary,
  textDecoration: "none",
  "&:hover, &[aria-current]": { color: theme.palette.primary.main },
  "&[aria-current]::after": {
    content: '""',
    position: "absolute",
    insetInline: theme.spacing(1.75),
    bottom: 0,
    height: 3,
    borderRadius: 3,
    backgroundColor: "currentColor",
  },
  [theme.breakpoints.down("md")]: {
    flex: 1,
    flexDirection: "column",
    gap: theme.spacing(0.5),
    paddingInline: theme.spacing(0.5),
    fontSize: theme.typography.pxToRem(13),
    "& svg": { fontSize: theme.typography.pxToRem(23) },
    "&[aria-current]::after": { insetInline: "30%", top: 0, bottom: "auto" },
  },
}));
