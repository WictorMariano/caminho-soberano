import type { Metadata } from "next";

import { LiveDashboard } from "@/components/admin/LiveDashboard";
import { requireAdmin } from "@/lib/admin/dal";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  await requireAdmin();
  return <LiveDashboard />;
}
