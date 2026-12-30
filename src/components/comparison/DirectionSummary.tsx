import CompareArrowsRounded from "@mui/icons-material/CompareArrowsRounded";
import Stack from "@mui/material/Stack";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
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
  const rows = [
    {
      id: "total",
      label: messages.checkpoints,
      first: checkpoints.filter((item) => inCity(item, pair[0].slug)).length,
      second: checkpoints.filter((item) => inCity(item, pair[1].slug)).length,
    },
    ...CONDITIONS.filter(({ code }) => first.has(code) || second.has(code)).map(
      ({ code, Icon }) => ({
        id: code,
        label: messages.conditions[code].label,
        badge: (
          <Badge code={code}>
            <Icon />
            {messages.conditions[code].label}
          </Badge>
        ),
        first: first.get(code) ?? 0,
        second: second.get(code) ?? 0,
      }),
    ),
  ];
  const columns: GridColDef<(typeof rows)[number]>[] = [
    {
      field: "label",
      headerName: t.status,
      flex: 2,
      minWidth: 124,
      renderCell: ({ row }) => ("badge" in row ? row.badge : row.label),
    },
    ...pair.map((city, index) => ({
      field: index === 0 ? "first" : "second",
      headerName: placeName(city, locale),
      align: "center" as const,
      headerAlign: "center" as const,
      flex: 1,
      minWidth: 60,
    })),
  ];
  return (
    <SummaryPanel variant="outlined">
      <Stack spacing={1.5}>
        <PanelTitle Icon={CompareArrowsRounded} title={t.summary} />
        <DataGrid
          aria-label={t.summary}
          rows={rows}
          columns={columns}
          columnHeaderHeight={64}
          rowHeight={60}
          disableColumnMenu
          disableColumnFilter
          disableColumnSorting
          disableColumnResize
          disableRowSelectionOnClick
          hideFooter
        />
        <Typography variant="body2" color="text.secondary">
          {t.summaryHint}
        </Typography>
      </Stack>
    </SummaryPanel>
  );
}
