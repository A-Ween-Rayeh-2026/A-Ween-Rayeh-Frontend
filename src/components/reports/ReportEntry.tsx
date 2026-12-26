import ReplyOutlined from "@mui/icons-material/ReplyOutlined";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Badge } from "@/components/checkpoints/CheckpointCardStyles";
import { REPORT_STATUSES, REPORT_TIME_ZONE } from "@/constants/reports";
import { usePreferences } from "@/hooks/usePreferences";
import type { CommunityReport } from "@/types/report";
import { directionLabel } from "@/utils/reportLabels";
import { ReportText, ReportRow, Photo } from "./ReportsStyles";

type Props = {
  item: CommunityReport;
  correct: (item: CommunityReport) => void;
  disabled: boolean;
};
export default function ReportEntry({ item, correct, disabled }: Props) {
  const { messages, locale } = usePreferences();
  const t = messages.report;
  const Icon = REPORT_STATUSES.find(
    ({ code }) => code === item.condition,
  )?.Icon;
  const date = new Date(item.timestamp).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: REPORT_TIME_ZONE,
  });
  return (
    <Stack spacing={1} component="article">
      <ReportRow>
        <Badge code={item.condition}>
          {Icon && <Icon />}
          {messages.conditions[item.condition].label}
        </Badge>
        <Typography variant="subtitle2" component="span">
          {directionLabel(messages, item.direction)}
        </Typography>
      </ReportRow>
      {item.correctionOf && (
        <Typography color="primary" variant="caption">
          {t.corrected.replace("{id}", item.correctionOf)}
        </Typography>
      )}
      <ReportText variant="body2">
        {item.sample?.[locale] ?? item.description}
      </ReportText>
      {item.photo && <Photo component="img" src={item.photo} alt={t.preview} />}
      <Typography variant="caption" color="text.secondary">
        #{item.id} · {date}
      </Typography>
      <ReportRow>
        <Typography variant="caption" color="text.secondary">
          {messages.unverified}
        </Typography>
        <Button
          size="small"
          disabled={disabled}
          startIcon={<ReplyOutlined />}
          onClick={() => correct(item)}
        >
          {t.correct}
        </Button>
      </ReportRow>
    </Stack>
  );
}
