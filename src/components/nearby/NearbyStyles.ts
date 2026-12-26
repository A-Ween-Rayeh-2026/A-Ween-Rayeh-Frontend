import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

export const NearbyRow = styled(Stack)({
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
});

export const DistanceBadge = styled(Stack)(({ theme }) => ({
  color: theme.palette.primary.main,
  backgroundColor: theme.alpha(theme.palette.primary.main, 0.09),
  borderRadius: theme.spacing(2),
  padding: theme.spacing(0.25, 1),
  alignSelf: "flex-start",
  alignItems: "center",
}));
