import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";

export const PinIconButton = styled(IconButton)(({ theme }) => ({
  width: 42,
  height: 42,
  flexShrink: 0,
  backgroundColor: theme.alpha(theme.palette.primary.main, 0.05),
  '&[aria-pressed="true"]': {
    backgroundColor: theme.alpha(theme.palette.primary.main, 0.14),
  },
  "&:hover": {
    backgroundColor: theme.alpha(theme.palette.primary.main, 0.19),
  },
}));
