"use client";
import { useState } from "react";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import LocationCityOutlined from "@mui/icons-material/LocationCityOutlined";
import SignpostOutlined from "@mui/icons-material/SignpostOutlined";
import LogoutRounded from "@mui/icons-material/LogoutRounded";
import { Banner } from "@/components/layout/PageBannerStyles";
import { ADMIN_LOGIN } from "@/constants/admin";
import { ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import { adminMessages } from "@/i18n/admin";
import { signOut } from "@/services/adminApi";

type Props = {
  email: string;
  totals: { cities: number; checkpoints: number } | null;
};

export default function AdminOverview({ email, totals }: Props) {
  const { locale } = usePreferences();
  const t = adminMessages[locale];
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  async function logout() {
    setPending(true);
    setFailed(false);
    try {
      await signOut();
      window.location.replace(ADMIN_LOGIN);
    } catch {
      setPending(false);
      setFailed(true);
    }
  }
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Banner>
          <Stack
            spacing={1}
            sx={{ position: "relative", maxWidth: { sm: "55%" } }}
          >
            <Typography variant="h3" component="h1">
              {t.dashboard}
            </Typography>
            <Typography sx={{ overflowWrap: "anywhere" }}>
              <bdi>{email}</bdi>
            </Typography>
            <Button
              loading={pending}
              onClick={logout}
              sx={{ alignSelf: "flex-start" }}
              color="inherit"
              variant="outlined"
              startIcon={<LogoutRounded />}
            >
              {t.logout}
            </Button>
          </Stack>
        </Banner>
        {failed && <Alert severity="error">{t.failedLogout}</Alert>}
        <Typography component="h2" variant="h5">
          {t.directory}
        </Typography>
        {totals ? (
          <Stack direction="row" spacing={2} useFlexGap>
            {(
              [
                { key: "cities", Icon: LocationCityOutlined },
                { key: "checkpoints", Icon: SignpostOutlined },
              ] as const
            ).map(({ key, Icon }) => (
              <Paper
                key={key}
                variant="outlined"
                sx={{ flex: 1, p: { xs: 2, sm: 3 } }}
              >
                <Icon color="primary" />
                <Typography variant="h3" component="p">
                  {totals[key]}
                </Typography>
                <Typography>{t[key]}</Typography>
              </Paper>
            ))}
          </Stack>
        ) : (
          <Alert
            severity="warning"
            action={
              <Button onClick={() => window.location.reload()}>
                {t.retry}
              </Button>
            }
          >
            {t.noData}
          </Alert>
        )}
        <Button href={ROUTES.home}>{t.home}</Button>
      </Stack>
    </Container>
  );
}
