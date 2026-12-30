import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/constants/admin";
import { verifyAdminSession } from "@/services/adminSession";

export async function readSession() {
  const cookieStore = await cookies();
  return verifyAdminSession(cookieStore.get(SESSION_COOKIE)?.value);
}
