import Box from "@mui/material/Box";
import Accordion from "@mui/material/Accordion";
import AccordionSummary, {
  accordionSummaryClasses,
} from "@mui/material/AccordionSummary";
import { styled } from "@mui/material/styles";
import { conditionAccents, conditionColors } from "@/theme/conditions";
import type { ConditionIconProps } from "@/types/conditions";

export const GuideItem = styled(Accordion)(({ theme }) => ({
  background: "transparent",
  "&::before": { display: "none" },
  "& + &": { borderBlockStart: `1px solid ${theme.palette.divider}` },
}));

export const Summary = styled(AccordionSummary)(({ theme }) => ({
  minHeight: theme.spacing(7.25),
  padding: 0,
  [`& .${accordionSummaryClasses.content}`]: {
    alignItems: "center",
    gap: theme.spacing(1.5),
    marginBlock: theme.spacing(1),
  },
  "&:hover": { color: theme.palette.primary.main },
}));

export const ConditionIcon = styled(Box, {
  shouldForwardProp: (prop) => prop !== "code",
})<ConditionIconProps>(({ theme, code }) => {
  const color = conditionColors[theme.palette.mode][code];

  return {
    display: "inline-grid",
    placeItems: "center",
    width: theme.spacing(4),
    height: theme.spacing(4),
    borderRadius: "50%",
    color,
    background: theme.alpha(conditionAccents[code], 0.18),
  };
});
