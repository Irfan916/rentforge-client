import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, type SessionUser } from "@/lib/auth";
import type { Role } from "@/types";

export async function getSession() {
  try {
    return await auth.api.getSession({ headers: await headers() });
  } catch {
    return null;
  }
}

export function userRole(user: { role?: string | null } | null | undefined): Role {
  const role = user?.role;
  return role === "owner" || role === "admin" ? role : "customer";
}

/**
 * For private pages. The session lives in a cookie, so reloading a private
 * route keeps a logged-in user on the page instead of bouncing to Login.
 */
export async function requireUser(callbackUrl: string): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  return session.user as SessionUser;
}

/** Role-guarded page: wrong role lands on their own dashboard overview. */
export async function requireRole(
  role: Role | Role[],
  callbackUrl: string,
): Promise<SessionUser> {
  const user = await requireUser(callbackUrl);
  const allowed = Array.isArray(role) ? role : [role];
  if (!allowed.includes(userRole(user))) {
    redirect("/dashboard");
  }
  return user;
}
