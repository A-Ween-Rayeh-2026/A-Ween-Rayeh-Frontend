import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import PinnedProvider from "@/providers/PinnedProvider";
import SiteHeader from "@/components/layout/SiteHeader";
import { PageContent } from "@/components/layout/LayoutStyles";
import { MAIN_CONTENT_ID } from "@/constants/navigation";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <Box component="main" id={MAIN_CONTENT_ID} tabIndex={-1}>
        <PageContent maxWidth="lg">
          <PinnedProvider>{children}</PinnedProvider>
        </PageContent>
      </Box>
    </>
  );
}
