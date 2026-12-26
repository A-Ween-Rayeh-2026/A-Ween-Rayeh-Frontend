import { DIRECTIONS } from "@/constants/preferences";
import { ESCAPE_KEY } from "@/constants/search";
import { useRef } from "react";
import CloseRounded from "@mui/icons-material/CloseRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import IconButton from "@mui/material/IconButton";
import { usePreferences } from "@/hooks/usePreferences";
import type { SearchFieldProps } from "@/types/directory";
import { SearchBox, QueryInput } from "./SearchFieldStyles";

export default function SearchField({
  value,
  onChange,
  placeholder,
}: SearchFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const { messages, locale } = usePreferences();

  function clearSearch() {
    onChange("");
    input.current?.focus();
  }

  return (
    <SearchBox role="search" direction="row" spacing={1.25} useFlexGap>
      <SearchRounded color="primary" />
      <QueryInput
        type="search"
        inputRef={input}
        placeholder={placeholder}
        inputProps={{
          "aria-label": placeholder,
          dir: value ? "auto" : DIRECTIONS[locale],
          autoComplete: "off",
        }}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === ESCAPE_KEY && value) clearSearch();
        }}
      />
      {value && (
        <IconButton aria-label={messages.clearSearch} onClick={clearSearch}>
          <CloseRounded fontSize="small" />
        </IconButton>
      )}
    </SearchBox>
  );
}
