import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";
import { BOTTOM_BAR_HEIGHT } from "@/constants/navigation";

export const OptionsGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  columnGap: theme.spacing(5),
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "minmax(0, 1fr)",
    "& > :last-child": { borderTop: `1px solid ${theme.palette.divider}` },
  },
  "& input": {
    scrollMarginBlockStart: theme.spacing(11),
    scrollMarginBlockEnd: `calc(${BOTTOM_BAR_HEIGHT} + ${theme.spacing(2)})`,
  },
}));

export const OptionRow = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto auto",
  alignItems: "center",
  columnGap: theme.spacing(1),
  minHeight: theme.spacing(10),
  paddingBlock: theme.spacing(1.5),
  "& + &": { borderTop: `1px solid ${theme.palette.divider}` },
  "& .MuiSwitch-root": { gridColumn: 3, gridRow: 1 },
}));

export const OptionLabel = styled(Stack)(({ theme }) => ({
  flexDirection: "row",
  alignItems: "center",
  gap: theme.spacing(1.5),
  gridColumn: "1 / span 2",
  "& > svg": { color: theme.palette.primary.main, flexShrink: 0 },
  "&[data-scheduled]": { gridColumn: 1 },
  [theme.breakpoints.down(500)]: {
    "&[data-scheduled]": { gridColumn: "1 / span 2" },
  },
}));

export const ReminderInput = styled(TextField)(({ theme }) => ({
  gridColumn: 2,
  gridRow: 1,
  "& input": { colorScheme: theme.palette.mode },
  [theme.breakpoints.down(500)]: {
    gridColumn: "1 / -1",
    gridRow: 2,
    marginTop: theme.spacing(1),
    "& input": { minWidth: 0 },
  },
}));
