"use client";

import { useState } from "react";
import PreviewDetails from "./PreviewDetails";
import Container from "@mui/material/Container";
import Link from "next/link";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import { CHECKPOINT_EXAMPLES } from "@/data/checkpointExamples";
import CheckpointCard from "./CheckpointCard";

export default function CardPreview() {
  const { messages } = usePreferences();
  const [selected, setSelected] = useState<number>();
  const item = CHECKPOINT_EXAMPLES.find((example) => example.id === selected);
  return (
    <Container maxWidth="md" disableGutters>
      <Stack spacing={2}>
        <Typography component="h1" variant="h5">
          {messages.sampleTitle}
        </Typography>
        <Alert severity="info">{messages.sampleHint}</Alert>
        <Typography component="h2" variant="h6">
          {messages.checkpoints}
        </Typography>
        {CHECKPOINT_EXAMPLES.map(({ id, ...sample }) => (
          <CheckpointCard
            onDetails={() => setSelected(id)}
            key={id}
            name={messages.sampleName(id)}
            {...sample}
          />
        ))}
        {item && (
          <PreviewDetails item={item} onClose={() => setSelected(undefined)} />
        )}
        <Button component={Link} href={ROUTES.home}>
          {messages.backHome}
        </Button>
      </Stack>
    </Container>
  );
}
