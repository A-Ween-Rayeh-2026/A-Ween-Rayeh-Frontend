import Stack from "@mui/material/Stack";
import DisplayPreferences from "@/components/preferences/DisplayPreferences";
import NotificationOptions from "@/components/preferences/NotificationOptions";
import { getPageMetadata } from "@/utils/getPageMetadata";

export function generateMetadata() {
  return getPageMetadata("settings");
}

export default function SettingsPage() {
  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <DisplayPreferences />
      <NotificationOptions />
    </Stack>
  );
}
