import AddRoadRounded from "@mui/icons-material/AddRoadRounded";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import DirectionDetails from "@/components/checkpoints/DirectionDetails";
import { Panel } from "@/components/layout/LayoutStyles";
import PanelTitle from "@/components/layout/PanelTitle";
import { usePreferences } from "@/hooks/usePreferences";
import type { Road } from "@/types/comparison";
import { placeName } from "@/utils/directory";

export default function RoadConditions({ roads }: { roads: Road[] }) {
  const { messages, locale } = usePreferences();
  const t = messages.comparison;
  return (
    <Panel variant="outlined">
      <Stack spacing={1.5}>
        <PanelTitle title={t.roads} Icon={AddRoadRounded} />
        {!roads.length && (
          <Typography variant="body2" color="text.secondary">
            {t.noRoads}
          </Typography>
        )}
        <Stack spacing={2} divider={<Divider />}>
          {roads.map((road) => (
            <Stack key={road.slug} spacing={1}>
              <Typography variant="subtitle1">
                {placeName(road, locale)}
              </Typography>
              {road.directions.map((direction) => (
                <Stack
                  key={direction.towards.slug}
                  spacing={0.5}
                  useFlexGap
                  sx={{ alignItems: "flex-start" }}
                >
                  <Typography variant="body2">
                    {t.towards} {placeName(direction.towards, locale)}
                  </Typography>
                  <DirectionDetails status={direction} />
                </Stack>
              ))}
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Panel>
  );
}
