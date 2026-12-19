"use client";
import Image from "next/image";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { BRAND_ICON, MAIN_CONTENT_ID, ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import PrimaryNavigation from "./PrimaryNavigation";
import QuickPreferences from "./QuickPreferences";
import { Brand, Header, HeaderRow, SkipLink } from "./SiteHeaderStyles";

export default function SiteHeader() {
  const { messages } = usePreferences();

  return (
    <>
      <SkipLink href={`#${MAIN_CONTENT_ID}`}>{messages.skip}</SkipLink>
      <Header position="sticky" elevation={0}>
        <Container maxWidth="lg">
          <HeaderRow direction="row">
            <Brand href={ROUTES.home}>
              <Image
                src={BRAND_ICON}
                alt=""
                width={42}
                height={42}
                unoptimized
              />
              <Typography variant="h5" component="span">
                {messages.title}
              </Typography>
            </Brand>
            <PrimaryNavigation />
            <QuickPreferences />
          </HeaderRow>
        </Container>
      </Header>
    </>
  );
}
