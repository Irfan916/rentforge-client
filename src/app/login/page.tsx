import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Login" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  if (await getSession()) redirect(callbackUrl || "/dashboard");
  return (
    <AuthShell title="Welcome back" subtitle="Login to book equipment, manage rentals or list your own gear.">
      <LoginForm callbackUrl={callbackUrl || "/dashboard"} />
    </AuthShell>
  );
}
