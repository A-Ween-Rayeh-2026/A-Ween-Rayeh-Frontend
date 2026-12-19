import DisplayPreferences from "@/components/preferences/DisplayPreferences";
import { getPageMetadata } from "@/utils/getPageMetadata";

export function generateMetadata() {
  return getPageMetadata("settings");
}

export default function SettingsPage() {
  return <DisplayPreferences />;
}
