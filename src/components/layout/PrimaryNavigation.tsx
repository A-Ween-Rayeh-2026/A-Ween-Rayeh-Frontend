"use client";
import { usePathname } from "next/navigation";
import { NAVIGATION, ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import { Navigation, NavLink } from "./NavigationStyles";

export default function PrimaryNavigation() {
  const pathname = usePathname();
  const { messages } = usePreferences();

  return (
    <Navigation
      component="nav"
      direction="row"
      aria-label={messages.navigation}
    >
      {NAVIGATION.map(({ key, Icon }) => (
        <NavLink
          key={key}
          href={ROUTES[key]}
          aria-current={pathname === ROUTES[key] ? "page" : undefined}
        >
          <Icon fontSize="small" />
          {messages[key]}
        </NavLink>
      ))}
    </Navigation>
  );
}
