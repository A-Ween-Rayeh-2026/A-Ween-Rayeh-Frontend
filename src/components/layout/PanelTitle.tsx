import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PanelTitleProps } from "@/types/navigation";

export default function PanelTitle({ Icon, title }: PanelTitleProps) {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center" }}>
      <Icon color="primary" />
      <Typography variant="h6" component="h2">
        {title}
      </Typography>
    </Stack>
  );
}
