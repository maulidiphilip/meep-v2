import Shell from "@/components/Shell";
import { getRole, requireRole } from "@/lib/roles";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireRole("teacher", "admin");
  const links = [["/teach", "Dashboard"], ["/teach/new", "Create"], ["/teach/library", "Library"]];
  if ((await getRole()) === "admin") links.push(["/admin", "Back to admin"]);
  return <Shell title="Teacher" links={links}>{children}</Shell>;
}
