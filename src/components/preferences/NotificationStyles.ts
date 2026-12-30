import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";
import { BOTTOM_BAR_HEIGHT } from "@/constants/navigation";

export const OptionsGrid = styled(Grid)(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    "& > :last-child": { borderTop: `1px solid ${theme.palette.divider}` },
  },
  "& input": {
    scrollMarginBlockStart: theme.spacing(11),
    scrollMarginBlockEnd: `calc(${BOTTOM_BAR_HEIGHT} + ${theme.spacing(2)})`,
  },
}));

export const OptionRow = styled(Grid)(({ theme }) => ({
  alignItems: "center",
  minHeight: theme.spacing(10),
  paddingBlock: theme.spacing(1.5),
  "& + &": { borderTop: `1px solid ${theme.palette.divider}` },
}));

export const OptionLabel = styled(Grid)(({ theme }) => ({
  alignItems: "center",
  "& > svg": { color: theme.palette.primary.main, flexShrink: 0 },
}));

export const ReminderInput = styled(TextField)(({ theme }) => ({
  "& input": { colorScheme: theme.palette.mode },
  [theme.breakpoints.down(500)]: {
    flexBasis: "100%",
    "& input": { minWidth: 0 },
  },
}));
