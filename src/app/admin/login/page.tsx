import { redirect } from "next/navigation";
import { canAccessAdmin } from "@/admin/ability";
import { ADMIN_HOME, ADMIN_SESSION_STATE } from "@/constants/admin";
import LoginForm from "@/components/admin/LoginForm";
import SessionError from "@/components/admin/SessionError";
import { readSession } from "../session";

export default async function AdminLoginPage() {
  const session = await readSession();
  if (session.state === ADMIN_SESSION_STATE.unavailable)
    return <SessionError />;
  if (canAccessAdmin(session)) redirect(ADMIN_HOME);
  return <LoginForm />;
}
