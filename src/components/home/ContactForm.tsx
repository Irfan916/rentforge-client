"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { toast } from "react-toastify";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.subject.trim().length < 3) next.subject = "Please add a subject.";
    if (form.message.trim().length < 10) next.message = "Message must be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    toast.success("Thanks for reaching out! We will reply within one working day.");
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  const field = (
    label: string,
    key: keyof typeof form,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label className="label" htmlFor={key}><span className="label-text font-semibold">{label}</span></label>
      <input
        id={key}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className={`input input-bordered w-full ${errors[key] ? "input-error" : ""}`}
        {...props}
      />
      {errors[key] && <p className="mt-1.5 text-sm text-error">{errors[key]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
      <div className="grid gap-x-4 sm:grid-cols-2">
        {field("Your name", "name", { autoComplete: "name", placeholder: "Full name" })}
        {field("Email", "email", { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
      </div>
      {field("Subject", "subject", { placeholder: "How can we help?" })}
      <div>
        <label className="label" htmlFor="message"><span className="label-text font-semibold">Message</span></label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your project or question…"
          className={`textarea textarea-bordered w-full ${errors.message ? "textarea-error" : ""}`}
        />
        {errors.message && <p className="mt-1.5 text-sm text-error">{errors.message}</p>}
      </div>
      <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto">
        <FiSend /> Send Message
      </button>
    </form>
  );
}
