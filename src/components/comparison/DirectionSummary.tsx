import CompareArrowsRounded from "@mui/icons-material/CompareArrowsRounded";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { Badge } from "@/components/checkpoints/CheckpointCardStyles";
import PanelTitle from "@/components/layout/PanelTitle";
import { CONDITIONS } from "@/constants/conditions";
import { usePreferences } from "@/hooks/usePreferences";
import type { Checkpoint } from "@/types/checkpoint";
import type { CityPair } from "@/types/comparison";
import { countDirections, inCity } from "@/utils/comparison";
import { placeName } from "@/utils/directory";
import { SummaryPanel } from "./ComparisonStyles";

export default function DirectionSummary({
  pair,
  checkpoints,
}: {
  pair: CityPair;
  checkpoints: Checkpoint[];
}) {
  const { messages, locale } = usePreferences();
  const t = messages.comparison;
  const [first, second] = pair.map((city) =>
    countDirections(checkpoints, city.slug),
  );
  const rows = CONDITIONS.filter(
    ({ code }) => first.has(code) || second.has(code),
  );
  return (
    <SummaryPanel variant="outlined">
      <Stack spacing={1.5}>
        <PanelTitle Icon={CompareArrowsRounded} title={t.summary} />
        <Table size="small" aria-label={t.summary}>
          <TableHead>
            <TableRow>
              <TableCell>{t.status}</TableCell>
              {pair.map((city) => (
                <TableCell key={city.slug} align="center">
                  {placeName(city, locale)}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>{messages.checkpoints}</TableCell>
              {pair.map((city) => (
                <TableCell key={city.slug} align="center">
                  {checkpoints.filter((item) => inCity(item, city.slug)).length}
                </TableCell>
              ))}
            </TableRow>
            {rows.map(({ code, Icon }) => (
              <TableRow key={code}>
                <TableCell>
                  <Badge code={code}>
                    <Icon />
                    {messages.conditions[code].label}
                  </Badge>
                </TableCell>
                <TableCell align="center">{first.get(code) ?? 0}</TableCell>
                <TableCell align="center">{second.get(code) ?? 0}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Typography variant="body2" color="text.secondary">
          {t.summaryHint}
        </Typography>
      </Stack>
    </SummaryPanel>
  );
}
