import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-arabic";
import { BRAND_ICON } from "@/constants/navigation";
import { DIRECTIONS } from "@/constants/preferences";
import { messages } from "@/i18n";
import { getPreferences } from "./getPreferences";
import Providers from "@/providers/Providers";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getPreferences();
  const { title, description } = messages[locale];

  return { title, description, icons: { icon: BRAND_ICON } };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { locale, mode } = await getPreferences();

  return (
    <html lang={locale} dir={DIRECTIONS[locale]}>
      <body>
        <Providers locale={locale} mode={mode}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
