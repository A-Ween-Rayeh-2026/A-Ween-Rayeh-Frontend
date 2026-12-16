"use client";

import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import Link from "next/link";

const bottomBar = "calc(4.5rem + env(safe-area-inset-bottom, 0px))";

export const PageContent = styled(Container)(({ theme }) => ({
  paddingBlock: theme.spacing(4),
  "& :is(a, button)": {
    scrollMarginBlockStart: theme.spacing(11),
    scrollMarginBlockEnd: theme.spacing(2),
  },
  [theme.breakpoints.down("md")]: {
    "& :is(a, button)": {
      scrollMarginBlockEnd: `calc(${bottomBar} + ${theme.spacing(2)})`,
    },
    paddingBlockStart: theme.spacing(2.5),
    paddingBlockEnd: `calc(${bottomBar} + ${theme.spacing(3)})`,
  },
}));

export const Header = styled(AppBar)(({ theme }) => ({
  color: theme.palette.text.primary,
  background: theme.palette.background.paper,
  borderBlockEnd: `1px solid ${theme.palette.divider}`,
}));

export const HeaderRow = styled(Stack)(({ theme }) => ({
  minHeight: theme.spacing(9.5),
  alignItems: "center",
  justifyContent: "space-between",
  [theme.breakpoints.down("md")]: { minHeight: theme.spacing(8) },
}));

export const SkipLink = styled("a")(({ theme }) => ({
  position: "fixed",
  insetInlineStart: theme.spacing(1.5),
  insetBlockStart: theme.spacing(1),
  transform: "translateY(-150%)",
  zIndex: theme.zIndex.tooltip,
  color: theme.palette.primary.contrastText,
  background: theme.palette.primary.main,
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  "&:focus": { transform: "none" },
}));

export const Brand = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(1),
  color: theme.palette.primary.main,
  textDecoration: "none",
  whiteSpace: "nowrap",
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
    "& img": { width: theme.spacing(4.5), height: "auto" },
    "& span": { ...theme.typography.h6 },
  },
  [theme.breakpoints.down(360)]: {
    "& span": { ...theme.typography.subtitle1 },
  },
}));

export const Navigation = styled("nav")(({ theme }) => ({
  display: "flex",
  alignSelf: "stretch",
  gap: theme.spacing(0.5),
  [theme.breakpoints.down("md")]: {
    position: "fixed",
    insetInline: 0,
    insetBlockEnd: 0,
    minHeight: bottomBar,
    paddingBottom: "env(safe-area-inset-bottom, 0px)",
    backgroundColor: theme.palette.background.paper,
    borderBlockStart: `1px solid ${theme.palette.divider}`,
    boxShadow: `0 -4px 24px ${theme.alpha(theme.palette.common.black, 0.04)}`,
    zIndex: theme.zIndex.appBar,
  },
}));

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

export const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2.5),
  borderColor: theme.palette.divider,
  backgroundImage: "none",
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(2.25) },
}));
