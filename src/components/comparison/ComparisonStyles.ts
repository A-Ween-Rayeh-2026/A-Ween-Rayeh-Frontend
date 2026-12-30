import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { Panel } from "@/components/layout/LayoutStyles";

export const CityFields = styled(Stack)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)",
  alignItems: "center",
  gap: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "minmax(0,1fr)",
    "& > svg": { display: "none" },
  },
}));

export const ViewButtons = styled(ToggleButtonGroup)(({ theme }) => ({
  "& .MuiToggleButton-root": {
    textTransform: "none",
    overflowWrap: "anywhere",
    lineHeight: 1.5,
    paddingInline: theme.spacing(1),
    [theme.breakpoints.down("sm")]: { fontSize: theme.typography.pxToRem(13) },
  },
}));

export const SummaryPanel = styled(Panel)(({ theme }) => ({
  minWidth: 0,
  "& .MuiDataGrid-root": { border: 0, backgroundColor: "transparent" },
  "& .MuiDataGrid-columnHeaderTitle": {
    whiteSpace: "normal",
    overflowWrap: "anywhere",
    lineHeight: 1.3,
    fontWeight: theme.typography.fontWeightBold,
  },
  "& .MuiDataGrid-cell": {
    display: "flex",
    alignItems: "center",
    whiteSpace: "normal",
    lineHeight: 1.4,
  },
}));

export const ResultsGrid = styled(Stack)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0,2fr) minmax(320px,1fr)",
  gap: theme.spacing(3),
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "minmax(0,1fr)",
    gap: theme.spacing(2),
  },
}));

export const ResultsAside = styled(Stack)(({ theme }) => ({
  [theme.breakpoints.down("md")]: { gridRow: 1 },
}));
