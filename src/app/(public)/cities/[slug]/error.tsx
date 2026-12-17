"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { CityErrorContent } from "@/components/directory/CityPage.styles";
import { Panel } from "@/components/layout/Layout.styles";
import { usePreferences } from "@/hooks/usePreferences";
import type { CityErrorProps } from "@/types/directory";

export default function CityError({ retry }: CityErrorProps) {
  const { messages } = usePreferences();

  return (
    <Panel variant="outlined">
      <CityErrorContent spacing={2} role="alert">
        <Typography variant="h6" component="h1" align="center">
          {messages.cityError}
        </Typography>
        <Button variant="contained" onClick={retry}>
          {messages.retry}
        </Button>
      </CityErrorContent>
    </Panel>
  );
}
