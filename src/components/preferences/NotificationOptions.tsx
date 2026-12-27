import NotificationsNoneRounded from "@mui/icons-material/NotificationsNoneRounded";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { Panel } from "@/components/layout/LayoutStyles";
import PanelTitle from "@/components/layout/PanelTitle";
import { NOTIFICATION_GROUPS } from "@/constants/notificationOptions";
import { usePreferences } from "@/hooks/usePreferences";
import type { NotificationPreferences } from "@/types/notificationPreferences";
import { OptionLabel, OptionRow, OptionsGrid } from "./NotificationStyles";
import SummaryTime from "./SummaryTime";

type Props = {
  value: NotificationPreferences;
  disabled: boolean;
  error?: "failed" | "blocked";
  onChange: (patch: Partial<NotificationPreferences>) => void;
};

export default function NotificationOptions({
  value,
  disabled,
  error,
  onChange,
}: Props) {
  const {
    messages: { notifications: t },
  } = usePreferences();
  return (
    <Panel variant="outlined">
      <Stack spacing={1.5}>
        <PanelTitle Icon={NotificationsNoneRounded} title={t.title} />
        <OptionsGrid>
          {NOTIFICATION_GROUPS.map((group) => (
            <Box key={group[0].key}>
              {group.map((option) => {
                const { key, Icon } = option;
                const scheduled = "time" in option;
                return (
                  <OptionRow key={key}>
                    <OptionLabel data-scheduled={scheduled || undefined}>
                      <Icon />
                      <Box>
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
                      </Box>
                    </OptionLabel>
                    <Switch
                      id={key}
                      checked={value[key]}
                      disabled={disabled}
                      onChange={(e) => onChange({ [key]: e.target.checked })}
                    />
                    {scheduled && (
                      <SummaryTime
                        period={option.key}
                        value={value[option.time]}
                        disabled={disabled || !value[key]}
                        onChange={(time) => onChange({ [option.time]: time })}
                      />
                    )}
                  </OptionRow>
                );
              })}
            </Box>
          ))}
        </OptionsGrid>
        {error ? (
          <Alert severity="warning">{t[error]}</Alert>
        ) : (
          <Typography variant="body2" color="text.secondary">
            {t.note}
          </Typography>
        )}
      </Stack>
    </Panel>
  );
}
