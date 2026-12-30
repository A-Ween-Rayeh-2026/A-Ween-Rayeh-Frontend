import type { Components, Theme } from "@mui/material/styles";

export const MuiToggleButton: Components<Theme>["MuiToggleButton"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      gap: theme.spacing(1),
      minHeight: theme.spacing(5.5),
      color: theme.palette.text.secondary,
      "&.Mui-selected, &.Mui-selected:hover": {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
      },
      "&.Mui-focusVisible": {
        outline: `2px solid ${theme.palette.text.primary}`,
        outlineOffset: 2,
        zIndex: 1,
      },
    }),
  },
};
