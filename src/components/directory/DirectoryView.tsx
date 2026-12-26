import { MAP_VIEW } from "@/constants/checkpointMap";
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
      value={map ? MAP_VIEW.map : MAP_VIEW.list}
      size="small"
      aria-label={t.viewMode}
      onChange={(_, value) => {
        if (value) onChange(value === MAP_VIEW.map);
      }}
      sx={{ alignSelf: "flex-start", "& button": { gap: 1, px: 2 } }}
    >
      <ToggleButton value={MAP_VIEW.list}>
        <FormatListBulletedRounded fontSize="small" />
        {t.listView}
      </ToggleButton>
      <ToggleButton value={MAP_VIEW.map}>
        <MapOutlined fontSize="small" />
        {t.mapView}
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
