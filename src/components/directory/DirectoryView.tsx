import MapOutlined from "@mui/icons-material/MapOutlined";
import FormatListBulletedRounded from "@mui/icons-material/FormatListBulletedRounded";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { usePreferences } from "@/hooks/usePreferences";

export default function DirectoryView({
  map,
  onChange,
}: {
  map: boolean;
  onChange: (visible: boolean) => void;
}) {
  const { messages: t } = usePreferences();
  return (
    <ToggleButtonGroup
      color="primary"
      exclusive
      value={map ? "map" : "list"}
      size="small"
      aria-label={t.viewMode}
      onChange={(_, value) => {
        if (value) onChange(value === "map");
      }}
      sx={{ alignSelf: "flex-start", "& button": { gap: 1, px: 2 } }}
    >
      <ToggleButton value="list">
        <FormatListBulletedRounded fontSize="small" />
        {t.listView}
      </ToggleButton>
      <ToggleButton value="map">
        <MapOutlined fontSize="small" />
        {t.mapView}
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
