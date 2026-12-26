import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { MAX_DESCRIPTION_LENGTH, REPORT_STATUSES } from "@/constants/reports";
import { usePreferences } from "@/hooks/usePreferences";
import type { ReportPlace, ReportDraft } from "@/types/report";
import { directionsFor, directionLabel } from "@/utils/reportLabels";
import { Choices, StatusChoice } from "./ReportsStyles";

type Props = {
  place: ReportPlace;
  draft: ReportDraft;
  change: (patch: Partial<ReportDraft>) => void;
  disabled: boolean;
};
export default function ReportFields({
  place,
  draft,
  change,
  disabled,
}: Props) {
  const { messages } = usePreferences();
  const t = messages.report;
  return (
    <>
      <Stack spacing={1} role="group" aria-label={t.direction}>
        <Typography variant="subtitle2" component="span">
          {t.direction}
        </Typography>
        <Choices>
          {directionsFor(place).map((direction) => (
            <Button
              key={direction}
              disabled={disabled}
              disableElevation
              variant={draft.direction === direction ? "contained" : "outlined"}
              aria-pressed={draft.direction === direction}
              onClick={() => change({ direction })}
            >
              {directionLabel(messages, direction)}
            </Button>
          ))}
        </Choices>
      </Stack>
      <Stack spacing={1} role="group" aria-label={t.condition}>
        <Typography variant="subtitle2" component="span">
          {t.condition}
        </Typography>
        <Choices>
          {REPORT_STATUSES.map(({ code, Icon }) => (
            <StatusChoice
              key={code}
              code={code}
              startIcon={<Icon />}
              variant="outlined"
              disabled={disabled}
              aria-pressed={draft.condition === code}
              onClick={() => change({ condition: code })}
            >
              {messages.conditions[code].label}
            </StatusChoice>
          ))}
        </Choices>
      </Stack>
      <TextField
        label={t.description}
        placeholder={t.placeholder}
        multiline
        rows={2}
        required
        disabled={disabled}
        value={draft.description}
        onChange={(e) => change({ description: e.target.value })}
        helperText={`${draft.description.length} / ${MAX_DESCRIPTION_LENGTH}`}
        slotProps={{ htmlInput: { maxLength: MAX_DESCRIPTION_LENGTH } }}
      />
    </>
  );
}
