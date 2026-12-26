import { AbilityBuilder, createMongoAbility } from "@casl/ability";
import type { MongoAbility } from "@casl/ability";
import {
  ADMIN_ACTION,
  ADMIN_SESSION_STATE,
  ADMIN_SUBJECT,
} from "@/constants/admin";
import type { AdminStatus } from "@/types/admin";

type AppAbility = MongoAbility<[typeof ADMIN_ACTION, typeof ADMIN_SUBJECT]>;
type AuthenticatedAdmin = Extract<
  AdminStatus,
  { state: typeof ADMIN_SESSION_STATE.authenticated }
>;

export function defineAbilityFor(session: AdminStatus): AppAbility {
  const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility);

  if (session.state === ADMIN_SESSION_STATE.authenticated) {
    can(ADMIN_ACTION, ADMIN_SUBJECT);
  }

  return build();
}

export function canAccessAdmin(
  session: AdminStatus,
): session is AuthenticatedAdmin {
  return defineAbilityFor(session).can(ADMIN_ACTION, ADMIN_SUBJECT);
}
