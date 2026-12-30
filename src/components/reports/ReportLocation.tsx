import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { usePreferences } from "@/hooks/usePreferences";
import type { ReportPlace } from "@/types/report";
import { placeName } from "@/utils/directory";

type Props = {
  places: ReportPlace[];
  value: ReportPlace | null;
  change: (place: ReportPlace | null) => void;
  loading: boolean;
  failed: boolean;
  retry: () => void;
  disabled: boolean;
};
export default function ReportLocation({
  places,
  value,
  change,
  loading,
  failed,
  retry,
  disabled,
}: Props) {
  const { messages, locale } = usePreferences();
  const t = messages.report;
  return (
    <Stack spacing={1}>
      <Autocomplete
        options={places}
        openText={t.openList}
        closeText={t.closeList}
        clearText={t.clearPlace}
        value={value}
        disabled={disabled}
        loading={loading}
        loadingText={t.loading}
        noOptionsText={t.noOptions}
        getOptionKey={(place) => place.slug}
        getOptionLabel={(place) => placeName(place, locale)}
        isOptionEqualToValue={(a, b) => a.slug === b.slug}
        onChange={(_, next) => change(next)}
        renderInput={(params) => (
          <TextField
            {...params}
            label={t.place}
            placeholder={t.choose}
            required
          />
        )}
      />
      {failed && (
        <Alert
          severity="info"
          action={
            <Button size="small" disabled={disabled} onClick={retry}>
              {messages.retry}
            </Button>
          }
        >
          {t.demoOnly}
        </Alert>
      )}
    </Stack>
  );
}
