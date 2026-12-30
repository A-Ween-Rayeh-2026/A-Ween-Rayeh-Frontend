import CheckRounded from "@mui/icons-material/CheckRounded";
import DirectionsCarRounded from "@mui/icons-material/DirectionsCarRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import BlockRounded from "@mui/icons-material/BlockRounded";
import QuestionMarkRounded from "@mui/icons-material/QuestionMarkRounded";

export const CONDITIONS = [
  { code: "open", Icon: CheckRounded },
  { code: "traffic", Icon: DirectionsCarRounded },
  { code: "heavy_traffic", Icon: WarningAmberRounded },
  { code: "closed", Icon: BlockRounded },
  { code: "unknown", Icon: QuestionMarkRounded },
] as const;
