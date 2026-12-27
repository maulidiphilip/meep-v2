import Shell from "@/components/Shell";
import { requireRole } from "@/lib/roles";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return <Shell title="Admin" links={[["/admin", "Overview"], ["/admin/review", "Review queue"], ["/admin/content", "Content"], ["/admin/users", "Users"], ["/teach", "Teaching"]]}>{children}</Shell>;
}
