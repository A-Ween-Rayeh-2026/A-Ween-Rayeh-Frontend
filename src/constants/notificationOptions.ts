import CampaignOutlined from "@mui/icons-material/CampaignOutlined";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import NearMeOutlined from "@mui/icons-material/NearMeOutlined";
import WbSunnyOutlined from "@mui/icons-material/WbSunnyOutlined";

export const NOTIFICATION_GROUPS = [
  [
    { key: "nearby", Icon: NearMeOutlined, hint: "nearbyHint" },
    { key: "important", Icon: CampaignOutlined, hint: "importantHint" },
  ],
  [
    { key: "morning", Icon: WbSunnyOutlined, time: "morningTime" },
    { key: "evening", Icon: DarkModeOutlined, time: "eveningTime" },
  ],
] as const;
