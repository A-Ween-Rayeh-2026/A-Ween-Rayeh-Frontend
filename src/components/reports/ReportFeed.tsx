import ForumOutlined from "@mui/icons-material/ForumOutlined";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import PanelTitle from "@/components/layout/PanelTitle";
import { Panel } from "@/components/layout/LayoutStyles";
import { ResultCount } from "@/components/directory/DirectoryStyles";
import { usePreferences } from "@/hooks/usePreferences";
import type { CommunityReport } from "@/types/report";
import { ReportRow, ReportText } from "./ReportsStyles";
import ReportEntry from "./ReportEntry";

type Props = {
  items: CommunityReport[];
  name: string;
  added: boolean;
  correct: (item: CommunityReport) => void;
  disabled: boolean;
};
export default function ReportFeed({
  items,
  name,
  added,
  correct,
  disabled,
}: Props) {
  const {
    messages: { report: t },
  } = usePreferences();
  return (
    <Panel variant="outlined">
      <Stack spacing={2}>
        <ReportRow>
          <PanelTitle title={t.feed} Icon={ForumOutlined} />
          <ResultCount>{items.length}</ResultCount>
        </ReportRow>
        <ReportText variant="subtitle2" color="text.secondary">
          {name}
        </ReportText>
        {added && (
          <Alert severity="success" role="status">
            {t.success}
          </Alert>
        )}
        <Divider />
        {items.length ? (
          <Stack spacing={2} divider={<Divider />}>
            {items.map((item) => (
              <ReportEntry
                key={item.id}
                item={item}
                correct={correct}
                disabled={disabled}
              />
            ))}
          </Stack>
        ) : (
          <Typography variant="body2" color="text.secondary">
            {t.empty}
          </Typography>
        )}
      </Stack>
    </Panel>
  );
}
