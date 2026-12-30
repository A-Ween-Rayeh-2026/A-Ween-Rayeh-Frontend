"use client";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import { BOTTOM_BAR_HEIGHT } from "@/constants/navigation";

export const PageContent = styled(Container)(({ theme }) => ({
  paddingBlock: theme.spacing(4),
  "& :is(a, button)": {
    scrollMarginBlockStart: theme.spacing(11),
    scrollMarginBlockEnd: theme.spacing(2),
  },
  [theme.breakpoints.down("md")]: {
    "& :is(a, button)": {
      scrollMarginBlockEnd: `calc(${BOTTOM_BAR_HEIGHT} + ${theme.spacing(2)})`,
    },
    paddingBlockStart: theme.spacing(2.5),
    paddingBlockEnd: `calc(${BOTTOM_BAR_HEIGHT} + ${theme.spacing(3)})`,
  },
}));

export const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2.5),
  borderColor: theme.palette.divider,
  backgroundImage: "none",
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(2.25) },
}));
