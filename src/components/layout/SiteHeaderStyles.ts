import AppBar from "@mui/material/AppBar";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import Link from "next/link";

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

export const SkipLink = styled(MuiLink)(({ theme }) => ({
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
