import ToggleButton from "@mui/material/ToggleButton";
import { COMPARISON_VIEW } from "@/constants/comparison";
import { usePreferences } from "@/hooks/usePreferences";
import type { CityPair, ComparisonView } from "@/types/comparison";
import { placeName } from "@/utils/directory";
import { ViewButtons } from "./ComparisonStyles";

type Props = {
  pair: CityPair;
  value: ComparisonView;
  onChange: (view: ComparisonView) => void;
};
export default function ComparisonTabs({ pair, value, onChange }: Props) {
  const { messages, locale } = usePreferences();
  return (
    <ViewButtons
      exclusive
      fullWidth
      value={value}
      aria-label={messages.comparison.view}
      onChange={(_, next: ComparisonView | null) => {
        if (next !== null) onChange(next);
      }}
    >
      <ToggleButton value={COMPARISON_VIEW.both}>
        {messages.comparison.both}
      </ToggleButton>
      <ToggleButton value={COMPARISON_VIEW.first}>
        {placeName(pair[0], locale)}
      </ToggleButton>
      <ToggleButton value={COMPARISON_VIEW.second}>
        {placeName(pair[1], locale)}
      </ToggleButton>
    </ViewButtons>
  );
}
