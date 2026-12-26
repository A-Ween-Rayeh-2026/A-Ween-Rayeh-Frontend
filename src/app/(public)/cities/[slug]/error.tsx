"use client";
import DirectoryError from "@/components/directory/DirectoryError";
import type { CityErrorProps } from "@/types/directory";

export default function CityError({ retry }: CityErrorProps) {
  return <DirectoryError retry={retry} />;
}
