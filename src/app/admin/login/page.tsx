import { redirect } from "next/navigation";
import { canAccessAdmin } from "@/admin/ability";
import { ADMIN_HOME } from "@/constants/admin";
import LoginForm from "@/components/admin/LoginForm";
import SessionError from "@/components/admin/SessionError";
import { readSession } from "../session";

export default async function AdminLoginPage() {
  const session = await readSession();
  if (session.state === "unavailable") return <SessionError />;
  if (canAccessAdmin(session)) redirect(ADMIN_HOME);
  return <LoginForm />;
}
