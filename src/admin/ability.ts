import { AbilityBuilder, createMongoAbility } from "@casl/ability";
import type { MongoAbility } from "@casl/ability";
import type { AdminStatus } from "@/types/admin";

type AppAbility = MongoAbility<["access", "AdminPanel"]>;
type AuthenticatedAdmin = Extract<AdminStatus, { state: "authenticated" }>;

export function defineAbilityFor(session: AdminStatus): AppAbility {
  const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility);

  if (session.state === "authenticated") {
    can("access", "AdminPanel");
  }

  return build();
}

export function canAccessAdmin(
  session: AdminStatus,
): session is AuthenticatedAdmin {
  return defineAbilityFor(session).can("access", "AdminPanel");
}
