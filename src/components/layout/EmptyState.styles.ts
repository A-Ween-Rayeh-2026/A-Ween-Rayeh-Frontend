import { svgIconClasses } from "@mui/material/SvgIcon";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

export const EmptyBody = styled(Stack)(({ theme }) => ({
  flexGrow: 1,
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  paddingBlock: theme.spacing(3.5),
  [theme.breakpoints.down("sm")]: { paddingBlock: theme.spacing(2) },
}));

export const EmptyIcon = styled("div")(({ theme }) => ({
  color: theme.palette.primary.main,
  lineHeight: 0,
  [`& .${svgIconClasses.root}`]: {
    background: theme.alpha(theme.palette.primary.main, 0.1),
    padding: theme.spacing(2),
    borderRadius: "50%",
    boxSizing: "content-box",
  },
}));
