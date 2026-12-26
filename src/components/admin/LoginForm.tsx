"use client";
import { useState, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlined from "@mui/icons-material/VisibilityOffOutlined";
import LockOutlined from "@mui/icons-material/LockOutlined";
import { Banner } from "@/components/layout/PageBannerStyles";
import { ADMIN_HOME } from "@/constants/admin";
import { ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import { adminMessages } from "@/i18n/admin";
type Props = {
  signIn: (email: string, password: string) => Promise<void>;
  loginError: (error: unknown) => keyof (typeof adminMessages)["en"];
};

export default function LoginForm({ signIn, loginError }: Props) {
  const { locale } = usePreferences();
  const t = adminMessages[locale];
  const [show, setShow] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ReturnType<typeof loginError>>();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setError("invalid");
      return;
    }
    const fields = new FormData(form);
    setPending(true);
    setError(undefined);
    try {
      await signIn(String(fields.get("email")), String(fields.get("password")));
      window.location.replace(ADMIN_HOME);
    } catch (reason) {
      setError(loginError(reason));
      setPending(false);
    }
  }
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 3, md: 7 } }}>
      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
        <Banner
          sx={{
            "&&": { minHeight: 136, borderRadius: 0 },
            "&&::before": { width: "51%" },
          }}
        >
          <Stack spacing={1} sx={{ position: "relative" }}>
            <LockOutlined />
            <Typography variant="h5" component="h1">
              {t.login}
            </Typography>
          </Stack>
        </Banner>
        <form onSubmit={submit} method="post" noValidate>
          <Stack spacing={2.75} sx={{ p: { xs: 2.5, sm: 4 } }}>
            <Typography color="text.secondary">{t.intro}</Typography>
            <TextField
              label={t.email}
              type="email"
              name="email"
              required
              autoComplete="username"
              slotProps={{ htmlInput: { maxLength: 254, dir: "ltr" } }}
            />
            <TextField
              label={t.password}
              name="password"
              required
              type={show ? "text" : "password"}
              autoComplete="current-password"
              slotProps={{
                htmlInput: { maxLength: 1024, dir: "ltr" },
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={show ? t.hide : t.show}
                        edge="end"
                        type="button"
                        onClick={() => setShow(!show)}
                      >
                        {show ? (
                          <VisibilityOffOutlined />
                        ) : (
                          <VisibilityOutlined />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
            {error && <Alert severity="error">{t[error]}</Alert>}
            <Button
              loading={pending}
              type="submit"
              size="large"
              variant="contained"
            >
              {t.submit}
            </Button>
          </Stack>
        </form>
      </Paper>
      <Button fullWidth href={ROUTES.home} sx={{ mt: 2 }}>
        {t.home}
      </Button>
    </Container>
  );
}
