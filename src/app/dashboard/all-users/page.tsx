import type { Metadata } from "next";
import Image from "next/image";
import { RoleSelect } from "@/components/dashboard/ActionButtons";
import { EmptyTable } from "@/components/dashboard/BookingsTable";
import { getAdminUsers } from "@/lib/api";
import { formatDate, initials } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "All Users" };
export const dynamic = "force-dynamic";

export default async function AllUsersPage() {
  await requireRole("admin", "/dashboard/all-users");
  const users = await getAdminUsers().catch(() => []);
  return (
    <>
      <header>
        <h1 className="!text-4xl">All Users</h1>
        <p className="mt-2 opacity-75">
          Manage platform accounts. Role changes take effect on the
          user&apos;s next API request.
        </p>
      </header>
      <div className="mt-8">
        {users.length === 0 ? (
          <EmptyTable message="No users found." />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Phone</th>
                  <th>Joined</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const id = user._id || user.id || user.email;
                  return (
                    <tr key={id}>
                      <td>
                        <div className="flex items-center gap-3">
                          {user.image ? (
                            <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-full">
                              <Image src={user.image} alt={user.name} fill sizes="40px" className="object-cover" />
                            </span>
                          ) : (
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral text-sm font-bold text-primary">
                              {initials(user.name)}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-semibold">{user.name}</p>
                            <p className="truncate text-xs opacity-65">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>{user.phone || "—"}</td>
                      <td className="whitespace-nowrap">{formatDate(user.createdAt)}</td>
                      <td>
                        <RoleSelect userId={id} role={user.role} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
