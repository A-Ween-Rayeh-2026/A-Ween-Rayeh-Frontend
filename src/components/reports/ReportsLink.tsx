import Link from "next/link";
import CampaignOutlined from "@mui/icons-material/CampaignOutlined";
import Button from "@mui/material/Button";
import { reportsHref } from "@/constants/navigation";
import { REPORTS_ENABLED } from "@/constants/reports";
import { usePreferences } from "@/hooks/usePreferences";
export default function ReportsLink({ checkpoint }: { checkpoint?: string }) {
  const { messages } = usePreferences();
  if (!REPORTS_ENABLED) return null;
  return (
    <Button
      component={Link}
      prefetch={false}
      href={reportsHref(checkpoint)}
      variant={checkpoint ? "text" : "outlined"}
      size={checkpoint ? "small" : "medium"}
      startIcon={<CampaignOutlined />}
    >
      {messages.reports}
    </Button>
  );
}
