import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { usePreferences } from "@/hooks/usePreferences";
import type { CheckpointInsights } from "@/types/checkpointInsights";
import { OBSERVATION_FORMAT } from "@/constants/checkpointInsights";
import { formatPeakHours } from "@/utils/peakHours";

export default function InsightPanel({ data }: { data?: CheckpointInsights }) {
  const { locale, messages: t } = usePreferences();
  const s = t.insights;
  const format = new Intl.DateTimeFormat(locale, OBSERVATION_FORMAT);
  const peaks = formatPeakHours(data?.peaks ?? [], locale);
  const alternative = data?.alternative;
  return (
    <Stack spacing={1.5}>
      {data && (
        <Grid container spacing={1.5}>
          <Grid size={6}>
            <Paper variant="outlined" sx={{ p: 1.5, height: "100%" }}>
              <Typography variant="body2" color="text.secondary">
                {s.wait}
              </Typography>
              <Typography variant="subtitle1">
                {data.waitMinutes === undefined
                  ? s.missing
                  : data.waitMinutes + " " + s.minutes}
              </Typography>
            </Paper>
          </Grid>
          <Grid size={6}>
            <Paper variant="outlined" sx={{ p: 1.5, height: "100%" }}>
              <Typography variant="body2" color="text.secondary">
                {s.hours}
              </Typography>
              <Typography variant="subtitle1">
                {data.hours ? (
                  <Typography component="bdi" variant="inherit" dir="ltr">
                    {data.hours.opens} – {data.hours.closes}
                  </Typography>
                ) : (
                  s.missing
                )}
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}
      {alternative && (
        <Stack>
          <Typography variant="subtitle1">{s.alternative}</Typography>
          <Typography variant="body2">
            {alternative.name[locale]} ·{" "}
            {t.conditions[alternative.condition].label} ·{" "}
            <Typography component="bdi" variant="inherit" dir="ltr">
              {alternative.hours}
            </Typography>
          </Typography>
        </Stack>
      )}
      <Stack spacing={0.75}>
        <Typography variant="subtitle1">{s.peak}</Typography>
        {peaks.length ? (
          <>
            <Typography variant="body2" color="text.secondary">
              {s.share}
            </Typography>
            {peaks.map(({ label, percent }) => (
              <Stack
                key={label}
                direction="row"
                useFlexGap
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
                <Typography variant="body2" sx={{ minWidth: 104 }}>
                  {label}
                </Typography>
                <LinearProgress
                  aria-label={label}
                  variant="determinate"
                  value={percent}
                  sx={{ flex: 1, height: 8, borderRadius: 2 }}
                />
                <Typography variant="caption">{percent}%</Typography>
              </Stack>
            ))}
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            {t.noPeakData}
          </Typography>
        )}
      </Stack>
      {!!data?.history.length && (
        <Stack spacing={0.75}>
          <Typography variant="subtitle1">{s.history}</Typography>
          {data.history.map((row) => (
            <Stack
              key={row.at + row.direction}
              direction="row"
              spacing={1}
              useFlexGap
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            >
              <Typography variant="body2">
                {t[row.direction]} · {t.conditions[row.condition].label}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                <Typography
                  component="time"
                  variant="inherit"
                  dateTime={row.at}
                >
                  {format.format(new Date(row.at))}
                </Typography>
              </Typography>
            </Stack>
          ))}
        </Stack>
      )}
      {!!data?.reports.length && (
        <Stack spacing={0.5}>
          <Typography variant="subtitle1">{s.reports}</Typography>
          {data.reports.map((report) => (
            <Stack key={report.at}>
              <Typography variant="body2">{report.text[locale]}</Typography>
              <Typography variant="caption" color="text.secondary">
                {report.verified ? t.verified : t.unverified} ·{" "}
                <Typography
                  component="time"
                  variant="inherit"
                  dateTime={report.at}
                >
                  {format.format(new Date(report.at))}
                </Typography>
              </Typography>
            </Stack>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
