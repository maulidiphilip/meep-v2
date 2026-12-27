import { clerkClient } from "@clerk/nextjs/server";
import { requireRole } from "@/lib/roles";
import { Page, button, card } from "@/lib/ui";
import { setRole } from "../actions";

export default async function Admin() {
  const me = await requireRole("admin");
  const client = await clerkClient();
  const { data, totalCount } = await client.users.getUserList({ limit: 50, orderBy: "-created_at" });
  return (
    <Page title="Users and roles">
      <p className="text-stone-600">Showing {data.length} of {totalCount} users.</p>
      {data.map((u) => {
        const role = String(u.publicMetadata.role ?? "student");
        return (
          <form key={u.id} action={setRole} className={`${card} flex flex-wrap items-center gap-3`}>
            <span className="mr-auto break-all">{u.firstName ?? ""} {u.primaryEmailAddress?.emailAddress}</span>
            <input type="hidden" name="userId" value={u.id} />
            {u.id === me ? <strong>You ({role})</strong> : (
              <>
                <select key={role} name="role" defaultValue={role} aria-label="Role" className="rounded-lg border border-stone-300 p-3">
                  <option value="student">Student</option><option value="teacher">Teacher</option><option value="admin">Admin</option>
                </select>
                <button className={button}>Save</button>
              </>
            )}
          </form>
        );
      })}
    </Page>
  );
}
