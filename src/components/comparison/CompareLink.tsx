import Link from "next/link";
import CompareArrowsRounded from "@mui/icons-material/CompareArrowsRounded";
import Button from "@mui/material/Button";
import { compareHref } from "@/constants/comparison";
import { usePreferences } from "@/hooks/usePreferences";

export default function CompareLink({ city }: { city?: string }) {
  const { messages } = usePreferences();
  return (
    <Button
      component={Link}
      href={compareHref(city)}
      prefetch={false}
      variant={city ? "text" : "outlined"}
      startIcon={<CompareArrowsRounded />}
    >
      {messages.comparison.title}
    </Button>
  );
}
