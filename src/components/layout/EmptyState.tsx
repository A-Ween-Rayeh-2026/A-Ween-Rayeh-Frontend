import type { PropsWithChildren } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import BookmarkBorderRounded from "@mui/icons-material/BookmarkBorderRounded";
import { EmptyBody, EmptyIcon } from "./EmptyState.styles";
import type { EmptyStateProps } from "@/types/navigation";

function MapSymbol() {
  return (
    <svg
      aria-hidden="true"
      width="136"
      height="100"
      viewBox="0 0 136 100"
      fill="none"
    >
      <ellipse
        cx="68"
        cy="88"
        rx="56"
        ry="6"
        fill="currentColor"
        opacity=".08"
      />
      <path
        d="M18 40 50 29l33 11 27-10 15 45-37 12-38-12-39 11z"
        fill="currentColor"
        opacity=".09"
      />
      <path d="m50 29 33 11 5 47-38-12z" fill="currentColor" opacity=".11" />
      <g
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          opacity=".48"
          d="M18 40 50 29l33 11 27-10 15 45-37 12-38-12-39 11zM50 29v46m33-35 5 47"
        />
        <path d="M32 65c5-11 11-10 23-3 10 6 27 8 40-9" strokeDasharray="4 6" />
        <path d="M16 21h9m-4.5-4.5v9M112 15h7m-3.5-3.5v7" opacity=".4" />
      </g>
      <circle cx="32" cy="66" r="4" fill="currentColor" />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M91 53c-4-4-19-18-19-29a19 19 0 1 1 38 0c0 11-15 25-19 29ZM91 31a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"
      />
    </svg>
  );
}

export default function EmptyState({
  title,
  description,
  image,
  children,
}: PropsWithChildren<EmptyStateProps>) {
  return (
    <EmptyBody spacing={2} useFlexGap>
      <EmptyIcon>
        {image === "map" ? (
          <MapSymbol />
        ) : (
          <BookmarkBorderRounded fontSize="large" />
        )}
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
