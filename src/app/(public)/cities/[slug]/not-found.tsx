"use client";
import Link from "next/link";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import { Panel } from "@/components/layout/LayoutStyles";
import MapOutlined from "@mui/icons-material/MapOutlined";
import EmptyState from "@/components/layout/EmptyState";

export default function CityNotFound() {
  const { messages } = usePreferences();

  return (
    <Panel variant="outlined">
      <Typography variant="h5" component="h1" align="center">
        {messages.cityNotFound}
      </Typography>
      <EmptyState
        Icon={MapOutlined}
        title={messages.checkLink}
        description={messages.chooseCity}
      >
        <Button component={Link} variant="contained" href={ROUTES.home}>
          {messages.backHome}
        </Button>
      </EmptyState>
    </Panel>
  );
}
