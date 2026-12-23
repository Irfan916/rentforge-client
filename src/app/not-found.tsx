import Link from "next/link";
import { FiHome, FiSearch } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="font-heading text-8xl font-bold text-primary">404</p>
      <div className="hazard-thin mx-auto mt-2 h-2 w-32 rounded-sm" aria-hidden="true" />
      <h1 className="mt-6 !text-4xl">Page not found</h1>
      <p className="mt-3 opacity-75">
        The page or equipment you are looking for may have been moved, removed,
        or is still waiting for admin approval.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary"><FiHome /> Back to Home</Link>
        <Link href="/equipment" className="btn btn-outline"><FiSearch /> Browse Equipment</Link>
      </div>
    </section>
  );
}
