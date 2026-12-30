"use client";
import Alert from "@mui/material/Alert";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { usePreferences } from "@/hooks/usePreferences";

export default function SessionError() {
  const { messages } = usePreferences();
  const t = messages.admin;
  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={() => window.location.reload()}>
            {t.retry}
          </Button>
        }
      >
        {t.verify}
      </Alert>
    </Container>
  );
}
