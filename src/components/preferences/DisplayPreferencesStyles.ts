import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { DARK } from "@/constants/preferences";

export const Page = styled(Stack)(({ theme }) => ({
  minHeight: "100svh",
  justifyContent: "center",
  paddingBlock: theme.spacing(3),
}));

export const Panel = styled(Card)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  boxShadow: `0 16px 48px ${theme.alpha(theme.palette.common.black, 0.06)}`,
}));

export const Content = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(4),
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(3) },
}));

const hills = "/hills.svg";

export const Scenery = styled(Box)(({ theme }) => ({
  aspectRatio: "3 / 1",
  backgroundImage: `url("${theme.palette.mode === DARK ? hills + "#night" : hills}")`,
  backgroundSize: "cover",
}));
