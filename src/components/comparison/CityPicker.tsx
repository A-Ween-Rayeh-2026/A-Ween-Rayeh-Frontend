import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { usePreferences } from "@/hooks/usePreferences";
import type { PlaceName } from "@/types/directory";
import { placeName } from "@/utils/directory";

type Props = {
  cities: PlaceName[];
  label: string;
  value: string;
  exclude: string;
  onSelect: (slug: string) => void;
};

export default function CityPicker({
  cities,
  label,
  value,
  exclude,
  onSelect,
}: Props) {
  const { locale } = usePreferences();
  return (
    <TextField
      select
      fullWidth
      label={label}
      value={value}
      onChange={(event) => onSelect(event.target.value)}
    >
      {cities.map((city) => (
        <MenuItem
          key={city.slug}
          value={city.slug}
          disabled={city.slug === exclude}
        >
          {placeName(city, locale)}
        </MenuItem>
      ))}
    </TextField>
  );
}
