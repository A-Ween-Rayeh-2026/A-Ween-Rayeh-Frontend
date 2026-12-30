import { redirect } from "next/navigation";
import { canAccessAdmin } from "@/admin/ability";
import { ADMIN_LOGIN, ADMIN_SESSION_STATE } from "@/constants/admin";
import AdminOverview from "@/components/admin/AdminOverview";
import SessionError from "@/components/admin/SessionError";
import { getCities } from "@/services/citiesApi";
import { getCheckpoints } from "@/services/checkpointsApi";
import { readSession } from "./session";

async function directoryTotals() {
  try {
    const [cities, checkpoints] = await Promise.all([
      getCities({ limit: 1 }),
      getCheckpoints({ limit: 1 }),
    ]);
    return { cities: cities.total, checkpoints: checkpoints.total };
  } catch {
    return null;
  }
}

export default async function AdminPage() {
  const session = await readSession();
  if (session.state === ADMIN_SESSION_STATE.unavailable)
    return <SessionError />;
  if (!canAccessAdmin(session)) redirect(ADMIN_LOGIN);
  return (
    <AdminOverview email={session.email} totals={await directoryTotals()} />
  );
}
