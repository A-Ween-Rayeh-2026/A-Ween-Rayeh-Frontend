import CheckRounded from "@mui/icons-material/CheckRounded";
import DirectionsCarRounded from "@mui/icons-material/DirectionsCarRounded";
import PriorityHighRounded from "@mui/icons-material/PriorityHighRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import QuestionMarkRounded from "@mui/icons-material/QuestionMarkRounded";

export const CONDITIONS = [
  { code: "open", Icon: CheckRounded },
  { code: "traffic", Icon: DirectionsCarRounded },
  { code: "heavy_traffic", Icon: PriorityHighRounded },
  { code: "closed", Icon: RemoveRounded },
  { code: "unknown", Icon: QuestionMarkRounded },
] as const;
