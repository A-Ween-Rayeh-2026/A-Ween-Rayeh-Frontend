"use client";
import Image from "next/image";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { BRAND_ICON, ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import QuickPreferences from "../layout/QuickPreferences";
import { Brand, Header, HeaderRow, SkipLink } from "../layout/SiteHeaderStyles";

export default function AdminHeader() {
  const { messages } = usePreferences();

  return (
    <>
      <SkipLink href="#admin-content">{messages.skip}</SkipLink>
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
            <QuickPreferences />
          </HeaderRow>
        </Container>
      </Header>
    </>
  );
}
