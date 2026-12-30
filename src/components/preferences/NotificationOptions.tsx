"use client";
import NotificationsNoneRounded from "@mui/icons-material/NotificationsNoneRounded";
import Alert from "@mui/material/Alert";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { Panel } from "@/components/layout/LayoutStyles";
import PanelTitle from "@/components/layout/PanelTitle";
import { NOTIFICATION_GROUPS } from "@/constants/notificationOptions";
import { usePreferences } from "@/hooks/usePreferences";
import { useNotificationPreferences } from "@/hooks/useNotificationPreferences";
import { OptionLabel, OptionRow, OptionsGrid } from "./NotificationStyles";
import SummaryTime from "./SummaryTime";

export default function NotificationOptions() {
  const { value, disabled, blocked, failed, change } =
    useNotificationPreferences();

  const {
    messages: { notifications: t },
  } = usePreferences();
  const error = blocked ? t.blocked : failed ? t.failed : undefined;
  return (
    <Panel variant="outlined">
      <Stack spacing={1.5}>
        <PanelTitle Icon={NotificationsNoneRounded} title={t.title} />
        <OptionsGrid container columnSpacing={5}>
          {NOTIFICATION_GROUPS.map((group) => (
            <Grid key={group[0].key} size={{ xs: 12, md: 6 }}>
              {group.map((option) => {
                const { key, Icon } = option;
                const scheduled = "time" in option;
                return (
                  <OptionRow
                    key={key}
                    container
                    columnSpacing={1}
                    rowSpacing={1}
                  >
                    <OptionLabel
                      container
                      size="grow"
                      wrap="nowrap"
                      columnSpacing={1.5}
                    >
                      <Icon />
                      <Grid size="grow">
                        <Typography
                          variant="subtitle1"
                          component="label"
                          htmlFor={key}
                        >
                          {t[key]}
                        </Typography>
                        {!scheduled && (
                          <Typography variant="body2" color="text.secondary">
                            {t[option.hint]}
                          </Typography>
                        )}
                      </Grid>
                    </OptionLabel>
                    <Switch
                      id={key}
                      checked={value[key]}
                      disabled={disabled}
                      onChange={(e) => change({ [key]: e.target.checked })}
                    />
                    {scheduled && (
                      <SummaryTime
                        period={option.key}
                        value={value[option.time]}
                        disabled={disabled || !value[key]}
                        onChange={(time) => change({ [option.time]: time })}
                      />
                    )}
                  </OptionRow>
                );
              })}
            </Grid>
          ))}
        </OptionsGrid>
        {error ? (
          <Alert severity="warning">{error}</Alert>
        ) : (
          <Typography variant="body2" color="text.secondary">
            {t.note}
          </Typography>
        )}
      </Stack>
    </Panel>
  );
}
