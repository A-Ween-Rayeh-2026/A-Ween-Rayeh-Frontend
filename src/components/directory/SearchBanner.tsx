import Typography from "@mui/material/Typography";
import type { SearchBannerProps } from "@/types/directory";
import SearchField from "./SearchField";
import { CompactBanner, SearchContent } from "./SearchBanner.styles";

export default function SearchBanner({ title, ...field }: SearchBannerProps) {
  return (
    <CompactBanner>
      <SearchContent spacing={1.75}>
        <Typography variant="h3" component="h1">
          {title}
        </Typography>
        <SearchField {...field} />
      </SearchContent>
    </CompactBanner>
  );
}
