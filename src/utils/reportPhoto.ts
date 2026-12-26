import { MAX_PHOTO_BYTES, PHOTO_FORMATS } from "@/constants/reports";

export function validPhotoFile(file: File) {
  return (
    PHOTO_FORMATS.includes(file.type) &&
    file.size > 0 &&
    file.size <= MAX_PHOTO_BYTES
  );
}
export async function readPhoto(file: File) {
  if (!validPhotoFile(file)) return;
  const source = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string" ? resolve(reader.result) : reject();
    reader.onerror = reader.onabort = () => reject();
    reader.readAsDataURL(file);
  });
  const image = new Image();
  image.src = source;
  await image.decode();
  return source;
}
