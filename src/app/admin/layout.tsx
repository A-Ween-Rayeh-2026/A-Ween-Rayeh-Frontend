import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <AdminHeader />
      <main id="admin-content">{children}</main>
    </>
  );
}
