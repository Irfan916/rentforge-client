"use client";

import Link from "next/link";
import { useState } from "react";
import { FiShoppingBag, FiTool } from "react-icons/fi";
import { toast } from "react-toastify";
import GoogleButton from "@/components/auth/GoogleButton";
import PasswordField, { validatePassword } from "@/components/auth/PasswordField";
import { signUp } from "@/lib/auth-client";

type RegisterRole = "customer" | "owner";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<RegisterRole>("customer");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Name must be at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (image) {
      try {
        const url = new URL(image);
        if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
      } catch {
        next.image = "Photo URL must start with http:// or https://.";
      }
    }
    const passwordError = validatePassword(password);
    if (passwordError) next.password = passwordError;
    if (confirm !== password) next.confirm = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);
    const { error } = await signUp.email({
      name: name.trim(),
      email,
      password,
      image: image || undefined,
      role,
      phone: phone || undefined,
    });
    setLoading(false);
    if (error) {
      toast.error(error.message || "Registration failed. Please try again.");
      return;
    }
    toast.success("Account created. Welcome to RentForge!");
    // Full-page navigation: avoids serving a stale prefetched login redirect.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/dashboard";
  }

  const field = (
    label: string,
    id: string,
    value: string,
    setValue: (v: string) => void,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label className="label" htmlFor={id}>
        <span className="label-text font-semibold">{label}</span>
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`input input-bordered w-full ${errors[id] ? "input-error" : ""}`}
        {...props}
      />
      {errors[id] && <p className="mt-1.5 text-sm text-error">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-1 sm:grid-cols-2 sm:gap-x-4">
        {field("Full name", "name", name, setName, { autoComplete: "name", placeholder: "Your name" })}
        {field("Email", "email", email, setEmail, { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
        {field("Photo URL (optional)", "image", image, setImage, { placeholder: "https://…" })}
        {field("Phone (optional)", "phone", phone, setPhone, { type: "tel", autoComplete: "tel", placeholder: "+880 1…" })}
      </div>

      <fieldset className="mt-4">
        <legend className="label-text font-semibold">I want to join as</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(
            [
              { value: "customer", label: "Customer", hint: "Rent equipment", icon: FiShoppingBag },
              { value: "owner", label: "Owner", hint: "List & earn", icon: FiTool },
            ] as const
          ).map(({ value, label, hint, icon: Icon }) => (
            <label
              key={value}
              className={`cursor-pointer rounded-xl border-2 p-4 text-center transition-colors ${
                role === value
                  ? "border-primary bg-primary/10"
                  : "border-base-300 hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="role"
                value={value}
                checked={role === value}
                onChange={() => setRole(value)}
                className="sr-only"
              />
              <Icon className="mx-auto text-2xl text-accent" />
              <span className="mt-1.5 block font-heading text-lg font-bold uppercase">{label}</span>
              <span className="block text-xs opacity-70">{hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-1 sm:grid-cols-2 sm:gap-x-4">
        <PasswordField
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="new-password"
          placeholder="Upper + lowercase, 6+ chars"
        />
        <PasswordField
          label="Confirm password"
          name="confirm"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
          autoComplete="new-password"
          placeholder="Repeat your password"
        />
      </div>

      <button type="submit" className="btn btn-primary mt-6 w-full" disabled={loading}>
        {loading && <span className="loading loading-spinner loading-sm" />}
        Create account
      </button>
      <GoogleButton />
      <p className="mt-6 text-center text-sm opacity-80">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-accent hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
