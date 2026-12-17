import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

export const ActionButtons = styled(Stack)({
  justifyContent: "space-between",
  flexWrap: "wrap",
});

export const ManualCopyMessage = styled(Typography)({
  "& bdi": {
    userSelect: "all",
    overflowWrap: "anywhere",
  },
});

export const CityErrorContent = styled(Stack)({
  alignItems: "center",
});
