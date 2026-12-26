import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
export const Canvas = styled(Box)(({ theme }) => ({
  height: "clamp(340px, 55dvh, 560px)",
  isolation: "isolate",
  borderRadius: theme.spacing(2.25),
  border: "1px solid " + theme.palette.divider,
  backgroundColor: theme.palette.background.paper,
  "& .checkpoint-pin span": {
    display: "block",
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    border: "3px solid white",
    boxShadow: "0 1px 5px #132f2a88",
  },
  "& .checkpoint-pin:focus-visible span, & .checkpoint-pin:hover span": {
    outline: "3px solid #102d29",
    transform: "scale(1.16)",
  },
  "& .leaflet-tooltip": {
    fontFamily: theme.typography.fontFamily,
    fontWeight: 700,
  },
  "& .leaflet-control-attribution": { fontSize: 11 },
  "& .leaflet-control-attribution a": { color: "#085747" },
}));
