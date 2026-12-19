import type { PropsWithChildren } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { EmptyBody, EmptyIcon } from "./EmptyStateStyles";
import type { EmptyStateProps } from "@/types/navigation";

export default function EmptyState({
  title,
  description,
  Icon,
  children,
}: PropsWithChildren<EmptyStateProps>) {
  return (
    <EmptyBody spacing={2} useFlexGap>
      <EmptyIcon>
        <Icon fontSize="large" />
      </EmptyIcon>
      <Stack spacing={0.5}>
        <Typography variant="h6" component="p">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
      {children}
    </EmptyBody>
  );
}
