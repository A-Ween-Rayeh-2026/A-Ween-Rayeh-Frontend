import MyLocationOutlined from "@mui/icons-material/MyLocationOutlined";
import SendRounded from "@mui/icons-material/SendRounded";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import { PLACE_KIND, REPORT_RADIUS_KM } from "@/constants/reports";
import type { useCommunityReports } from "@/hooks/useCommunityReports";
import { usePreferences } from "@/hooks/usePreferences";
import type { ReportPlace } from "@/types/report";
import ReportFields from "./ReportFields";
import ReportPhoto from "./ReportPhoto";
import { ReportRow } from "./ReportsStyles";

type Props = {
  place: ReportPlace;
  form: ReturnType<typeof useCommunityReports>;
};
export default function ReportForm({ place, form }: Props) {
  const {
    messages: { report: t },
    locale,
  } = usePreferences();
  const { draft, busy, error, reading, checking } = form;
  const checkpoint = place.type === PLACE_KIND.checkpoint;
  const radius = REPORT_RADIUS_KM.toLocaleString(locale);
  return (
    <Stack
      spacing={2}
      component="form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        form.submit();
      }}
    >
      {draft.correctionOf && (
        <Alert
          severity="info"
          action={
            <Button type="button" disabled={busy} onClick={() => form.reset()}>
              {t.cancel}
            </Button>
          }
        >
          {t.correcting.replace("{id}", draft.correctionOf)}
        </Alert>
      )}
      <ReportFields
        draft={draft}
        place={place}
        disabled={busy}
        change={form.change}
      />
      <ReportPhoto
        photo={draft.photo}
        disabled={busy}
        select={form.selectPhoto}
      />
      {checkpoint && (
        <Typography variant="body2" color="text.secondary">
          {t.location.replace("{radius}", radius)}
        </Typography>
      )}
      {error && (
        <Alert severity="error">{t[error].replace("{radius}", radius)}</Alert>
      )}
      <ReportRow>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          disabled={busy}
          disableElevation
          size="large"
          startIcon={checkpoint ? <MyLocationOutlined /> : <SendRounded />}
        >
          {reading ? t.photoBusy : checking ? t.checking : t.send}
        </Button>
        {checking && (
          <Button type="button" onClick={form.cancel}>
            {t.cancel}
          </Button>
        )}
      </ReportRow>
    </Stack>
  );
}
