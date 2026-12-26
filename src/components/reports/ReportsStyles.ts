import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import type { ConditionIconProps } from "@/types/conditions";
import { conditionColors } from "@/theme/conditions";

export const ReportRow = styled(Stack)(({ theme }) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: theme.spacing(1),
}));
export const Choices = styled(Stack)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2,minmax(0,1fr))",
  gap: theme.spacing(1),
}));
export const StatusChoice = styled(Button, {
  shouldForwardProp: (key) => key !== "code",
})<ConditionIconProps>(({ theme, code }) => {
  const color = conditionColors[theme.palette.mode][code];
  return {
    color,
    justifyContent: "flex-start",
    minHeight: theme.spacing(5.5),
    borderColor: theme.palette.divider,
    lineHeight: 1.4,
    textAlign: "start",
    '&[aria-pressed="true"]': {
      backgroundColor: theme.alpha(color, 0.1),
      borderColor: color,
      boxShadow: `inset 0 0 0 1px ${color}`,
    },
    [theme.breakpoints.down("sm")]: {
      paddingInline: theme.spacing(1.25),
      fontSize: theme.typography.pxToRem(13),
    },
  };
});
export const ReportText = styled(Typography)({
  overflowWrap: "anywhere",
  whiteSpace: "pre-wrap",
});
export const Photo = styled(CardMedia)(({ theme }) => ({
  height: theme.spacing(20),
  objectFit: "contain",
  borderRadius: theme.spacing(1.5),
  background: theme.palette.action.hover,
})) as typeof CardMedia;
export const ReportSection = styled(Stack)(({ theme }) => ({
  scrollMarginBlockStart: theme.spacing(12),
}));
