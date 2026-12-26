import { useRef } from "react";
import AddPhotoAlternateOutlined from "@mui/icons-material/AddPhotoAlternateOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { MAX_PHOTO_MB, PHOTO_FORMATS } from "@/constants/reports";
import { usePreferences } from "@/hooks/usePreferences";
import { ReportRow, Photo } from "./ReportsStyles";

type Props = {
  photo?: string;
  disabled: boolean;
  select: (file?: File) => void;
};
export default function ReportPhoto({ photo, disabled, select }: Props) {
  const {
    messages: { report: t },
  } = usePreferences();
  const input = useRef<HTMLInputElement>(null);
  return (
    <Stack spacing={1}>
      {photo && <Photo component="img" src={photo} alt={t.preview} />}
      <ReportRow>
        <Box
          component="input"
          hidden
          type="file"
          ref={input}
          disabled={disabled}
          aria-label={t.attach}
          accept={PHOTO_FORMATS.join(",")}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) select(file);
          }}
        />
        {photo ? (
          <Button
            type="button"
            disabled={disabled}
            color="error"
            startIcon={<DeleteOutlined />}
            onClick={() => select()}
          >
            {t.remove}
          </Button>
        ) : (
          <Button
            type="button"
            disabled={disabled}
            variant="outlined"
            startIcon={<AddPhotoAlternateOutlined />}
            onClick={() => input.current?.click()}
          >
            {t.attach}
          </Button>
        )}
        <Typography variant="caption" color="text.secondary">
          {t.photoHint.replace("{size}", String(MAX_PHOTO_MB))}
        </Typography>
      </ReportRow>
    </Stack>
  );
}
