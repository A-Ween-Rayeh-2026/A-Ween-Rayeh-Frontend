import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { ARABIC, DARK, DIRECTIONS } from "@/constants/preferences";

const hills = "/hills.svg";

export const Banner = styled(Stack)(({ theme }) => ({
  position: "relative",
  isolation: "isolate",
  overflow: "hidden",
  justifyContent: "center",
  minHeight: theme.spacing(27),
  borderRadius: theme.spacing(3),
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.secondary.contrastText,
  padding: theme.spacing(4, 5),
  "&::before": {
    content: '""',
    position: "absolute",
    zIndex: -1,
    insetBlock: 0,
    insetInlineEnd: 0,
    width: "61%",
    backgroundImage: `url("${theme.palette.mode === DARK ? hills + "#night" : hills}")`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    maskImage: `linear-gradient(90deg, transparent, ${theme.palette.common.black} 41%)`,
    transform: theme.direction === DIRECTIONS[ARABIC] ? "scaleX(-1)" : "none",
  },
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3, 3.5),
    "&::before": { width: "54%" },
  },
  [theme.breakpoints.down("sm")]: {
    minHeight: 0,
    padding: theme.spacing(2.5),
    borderRadius: theme.spacing(2.25),
    "&::before": {
      width: "100%",
      insetBlockStart: "auto",
      height: "100%",
      backgroundPosition: "center bottom",
      maskImage: `linear-gradient(transparent, ${theme.palette.common.black})`,
      opacity: 0.3,
    },
  },
}));

export const BannerText = styled(Stack)(({ theme }) => ({
  maxWidth: "51%",
  [theme.breakpoints.down("sm")]: { maxWidth: "100%" },
}));
