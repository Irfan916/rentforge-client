"use client";

import Link from "next/link";
import { FiAlertTriangle, FiHome, FiRefreshCw } from "react-icons/fi";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-error/15 text-3xl text-error">
        <FiAlertTriangle />
      </span>
      <h1 className="mt-6">Something went wrong</h1>
      <p className="mt-3 opacity-75">
        {error.message || "An unexpected error occurred. Please try again."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn btn-primary" onClick={reset}>
          <FiRefreshCw /> Try Again
        </button>
        <Link href="/" className="btn btn-outline">
          <FiHome /> Back to Home
        </Link>
      </div>
    </section>
  );
}
