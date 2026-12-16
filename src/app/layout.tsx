import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A Ween Rayeh | ع وين رايح",
  description: "متابعة أحوال الطرق والحواجز في فلسطين",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
