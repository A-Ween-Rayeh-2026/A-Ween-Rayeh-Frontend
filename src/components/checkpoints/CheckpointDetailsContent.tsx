import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import { usePreferences } from "@/hooks/usePreferences";
import { getCheckpointBySlug } from "@/services/checkpointsApi";
import { located } from "@/utils/mapLocations";
import { isCheckpoint } from "@/utils/directoryValidation";
import { placeName } from "@/utils/directory";
import type { Checkpoint } from "@/types/checkpoint";
import DirectoryError from "@/components/directory/DirectoryError";
import InsightPanel from "./InsightPanel";
import CheckpointCard from "./CheckpointCard";
import { openStreetMapHref } from "@/constants/checkpointMap";

export default function CheckpointDetailsContent({
  slug,
  retry,
}: {
  slug: string;
  retry: () => void;
}) {
  const { locale, messages: t } = usePreferences();
  const [result, setResult] = useState<Checkpoint | null>();
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    getCheckpointBySlug(slug, signal)
      .then((item) => {
        if (!signal.aborted)
          setResult(isCheckpoint(item) && item.slug === slug ? item : null);
      })
      .catch(() => {
        if (!signal.aborted) setResult(null);
      });
    return () => controller.abort();
  }, [slug]);
  if (result === undefined)
    return <LinearProgress aria-label={t.loadingCity} />;
  if (!result) return <DirectoryError list retry={retry} />;
  const { latitude: lat, longitude: lng } = result;
  return (
    <Stack spacing={2}>
      <CheckpointCard
        name={placeName(result, locale)}
        cities={result.cities}
        entering={result.entering}
        leaving={result.leaving}
      />
      {located(result) ? (
        <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
          <Typography variant="body2">
            {t.coordinates}{" "}
            <Typography variant="inherit" component="bdi" dir="ltr">
              {lat}, {lng}
            </Typography>
          </Typography>
          <Button
            variant="outlined"
            startIcon={<OpenInNewRounded />}
            href={openStreetMapHref(lat, lng)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.openMap}
          </Button>
        </Stack>
      ) : (
        <Typography>{t.noPosition}</Typography>
      )}
      <InsightPanel />
    </Stack>
  );
}
