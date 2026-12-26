import Stack from "@mui/material/Stack";
import InputBase, { inputBaseClasses } from "@mui/material/InputBase";
import { styled } from "@mui/material/styles";

export const SearchBox = styled(Stack)(({ theme }) => ({
  alignItems: "center",
  paddingInlineStart: theme.spacing(2),
  paddingInlineEnd: theme.spacing(0.75),
  minHeight: theme.spacing(6.5),
  borderRadius: theme.shape.borderRadius,
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  "&:focus-within": {
    outline: `2px solid ${theme.palette.secondary.contrastText}`,
    outlineOffset: 3,
  },
}));

export const QueryInput = styled(InputBase)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  [`& .${inputBaseClasses.input}`]: {
    minWidth: 0,
    paddingBlock: theme.spacing(1.15),
    "&::-webkit-search-cancel-button": { display: "none" },
    "&::placeholder": { color: theme.palette.text.secondary, opacity: 1 },
  },
}));
