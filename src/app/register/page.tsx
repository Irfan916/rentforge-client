import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <AuthShell title="Create your account" subtitle="Join as a customer to rent gear, or as an owner to list equipment and earn.">
      <RegisterForm />
    </AuthShell>
  );
}
