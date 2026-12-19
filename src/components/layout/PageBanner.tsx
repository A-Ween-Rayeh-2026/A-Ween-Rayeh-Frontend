import LocationOnRounded from "@mui/icons-material/LocationOnRounded";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { usePreferences } from "@/hooks/usePreferences";
import type { PageBannerProps } from "@/types/navigation";
import { Banner } from "./PageBannerStyles";

export default function PageBanner({ title, description }: PageBannerProps) {
  const { messages } = usePreferences();

  return (
    <Banner>
      <Stack
        spacing={1}
        useFlexGap
        sx={{ position: "relative", maxWidth: { sm: "51%" } }}
      >
        <Stack
          direction="row"
          spacing={0.5}
          useFlexGap
          sx={{ alignItems: "center" }}
        >
          <LocationOnRounded fontSize="small" />
          <Typography variant="subtitle2" component="span">
            {messages.region}
          </Typography>
        </Stack>
        <Typography variant="h3" component="h1">
          {title}
        </Typography>
        <Typography variant="body1">{description}</Typography>
      </Stack>
    </Banner>
  );
}
