"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Panel } from "@/components/layout/LayoutStyles";
import { usePreferences } from "@/hooks/usePreferences";
import type { DirectoryErrorProps } from "@/types/directory";
import { CityErrorContent } from "./CityPageStyles";

export default function DirectoryError({ retry, list }: DirectoryErrorProps) {
  const { messages } = usePreferences();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function reloadCity() {
    startTransition(() => router.refresh());
  }

  return (
    <Panel variant="outlined">
      <CityErrorContent spacing={2} role="alert">
        <Typography variant="h6" component={list ? "h2" : "h1"} align="center">
          {list ? messages.directoryError : messages.cityError}
        </Typography>
        <Button
          variant="contained"
          disabled={pending}
          onClick={retry ?? reloadCity}
        >
          {messages.retry}
        </Button>
      </CityErrorContent>
    </Panel>
  );
}
