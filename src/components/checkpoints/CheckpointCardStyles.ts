import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import { conditionAccents, conditionColors } from "@/theme/conditions";
import type { ConditionIconProps } from "@/types/conditions";

export const Card = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.25, 2.5),
  borderRadius: theme.spacing(2.25),
  borderColor: theme.palette.divider,
  backgroundImage: "none",
  "& header": { height: "100%", justifyContent: "center" },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    "& header": {
      paddingBlockEnd: theme.spacing(1.5),
      borderBlockEnd: `1px solid ${theme.palette.divider}`,
    },
  },
}));

export const Direction = styled(Stack)(({ theme }) => ({
  alignItems: "flex-start",
  height: "100%",
  justifyContent: "center",
  paddingInlineStart: theme.spacing(2.5),
  borderInlineStart: `1px solid ${theme.palette.divider}`,
  [theme.breakpoints.down("lg")]: {
    paddingInlineStart: theme.spacing(1.5),
  },
  [theme.breakpoints.down("sm")]: {
    justifyContent: "flex-start",
    '&[data-direction="entering"]': { border: 0, paddingInlineStart: 0 },
  },
}));

export const CityLinks = styled(Stack)(({ theme }) => ({
  flexWrap: "wrap",
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(0.5),
}));

export const CityLink = styled(Link)(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.primary.main,
  textDecorationColor: theme.alpha(theme.palette.primary.main, 0.42),
  textUnderlineOffset: theme.spacing(0.5),
  "&:hover, &:focus-visible": { textDecorationColor: "currentColor" },
}));

export const Badge = styled(Box, {
  shouldForwardProp: (prop) => prop !== "code",
})<ConditionIconProps>(({ theme, code }) => {
  const color = conditionColors[theme.palette.mode][code];
  return {
    ...theme.typography.subtitle2,
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(0.6),
    padding: theme.spacing(0.35, 1.25),
    color,
    borderRadius: theme.spacing(2.25),
    backgroundColor: theme.alpha(conditionAccents[code], 0.15),
    "& svg": { fontSize: theme.typography.pxToRem(17) },
    [theme.breakpoints.down("sm")]: {
      ...theme.typography.caption,
      fontWeight: theme.typography.fontWeightMedium,
      paddingInline: theme.spacing(0.9),
      maxWidth: "100%",
      overflowWrap: "anywhere",
    },
  };
});
