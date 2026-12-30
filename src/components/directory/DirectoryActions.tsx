import Link from "next/link";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import LinkRounded from "@mui/icons-material/LinkRounded";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  allCheckpointsHref,
  cityHref,
  COPY_NOTICE_MS,
} from "@/constants/directory";
import { ROUTES } from "@/constants/navigation";
import CompareLink from "@/components/comparison/CompareLink";
import { useCopyLink } from "@/hooks/useCopyLink";
import { usePreferences } from "@/hooks/usePreferences";
import type { DirectoryProps } from "@/types/directory";
import { ActionButtons, ManualCopyMessage } from "./CityPageStyles";

export default function DirectoryActions({
  city,
}: Pick<DirectoryProps, "city">) {
  const { messages } = usePreferences();
  const sharePath = city ? cityHref(city.slug) : allCheckpointsHref;
  const { copied, manualLink, copyLink, dismiss } = useCopyLink(sharePath);

  return (
    <Stack spacing={1}>
      <ActionButtons direction="row" useFlexGap>
        <Button
          component={Link}
          href={ROUTES.home}
          startIcon={<HomeOutlined />}
        >
          {messages.backHome}
        </Button>
        {city && <CompareLink city={city.slug} />}
        <Button onClick={copyLink} startIcon={<LinkRounded />}>
          {messages.copyLink}
        </Button>
      </ActionButtons>
      {manualLink && (
        <ManualCopyMessage role="status" variant="body2">
          {messages.copyManually}{" "}
          <Typography component="bdi" dir="ltr" variant="inherit">
            {manualLink}
          </Typography>
        </ManualCopyMessage>
      )}
      <Snackbar
        open={copied}
        onClose={dismiss}
        autoHideDuration={COPY_NOTICE_MS}
        message={messages.linkCopied}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      />
    </Stack>
  );
}
