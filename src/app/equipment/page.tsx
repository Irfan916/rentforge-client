import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FiPackage } from "react-icons/fi";
import EquipmentCard from "@/components/equipment/EquipmentCard";
import FilterBar from "@/components/equipment/FilterBar";
import { getEquipment, type EquipmentQuery } from "@/lib/api";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "All Equipment" };
export const dynamic = "force-dynamic";

export default async function EquipmentPage({
  searchParams,
}: {
  searchParams: Promise<EquipmentQuery>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const [session, result] = await Promise.all([
    getSession(),
    getEquipment({ ...params, page: String(page), limit: "9" }).catch(() => ({
      items: [],
      total: 0,
      page,
      totalPages: 0,
    })),
  ]);

  const pageHref = (target: number) => {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value && key !== "page") next.set(key, value);
    }
    next.set("page", String(target));
    return `/equipment?${next.toString()}`;
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
        <span className="hazard-thin inline-block h-2 w-8 rounded-sm" aria-hidden="true" />
        Equipment catalogue
      </p>
      <h1 className="mt-3">All Equipment</h1>
      <p className="mt-3 max-w-2xl opacity-75">
        Search approved equipment from owners across Bangladesh. Filter by
        category, rental type, price and availability.
      </p>

      <div className="mt-8">
        <Suspense fallback={<div className="h-36 animate-pulse rounded-2xl bg-base-200" />}>
          <FilterBar />
        </Suspense>
      </div>

      <p className="mt-8 text-sm opacity-75">
        Showing <strong>{result.items.length}</strong> of <strong>{result.total}</strong>{" "}
        equipment{result.totalPages > 1 ? ` · Page ${result.page} of ${result.totalPages}` : ""}
      </p>

      {result.items.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-base-300 bg-base-100 p-12 text-center">
          <FiPackage className="mx-auto text-5xl text-accent" />
          <h2 className="mt-4 !text-2xl">No equipment found</h2>
          <p className="mx-auto mt-2 max-w-md opacity-75">
            Nothing matches those filters right now. Try a different search
            term, category or price range.
          </p>
          <Link href="/equipment" className="btn btn-primary btn-sm mt-6">
            Clear Filters
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.items.map((equipment, i) => (
            <EquipmentCard
              key={equipment._id}
              equipment={equipment}
              isLoggedIn={Boolean(session)}
              index={i}
            />
          ))}
        </div>
      )}

      {result.totalPages > 1 && (
        <nav className="mt-10 flex justify-center" aria-label="Equipment pages">
          <div className="join">
            <Link
              href={pageHref(Math.max(1, page - 1))}
              aria-disabled={page <= 1}
              className={`btn join-item ${page <= 1 ? "btn-disabled" : ""}`}
            >
              Previous
            </Link>
            {Array.from({ length: result.totalPages }).map((_, i) => (
              <Link
                key={i}
                href={pageHref(i + 1)}
                aria-current={page === i + 1 ? "page" : undefined}
                className={`btn join-item ${page === i + 1 ? "btn-primary" : ""}`}
              >
                {i + 1}
              </Link>
            ))}
            <Link
              href={pageHref(Math.min(result.totalPages, page + 1))}
              aria-disabled={page >= result.totalPages}
              className={`btn join-item ${page >= result.totalPages ? "btn-disabled" : ""}`}
            >
              Next
            </Link>
          </div>
        </nav>
      )}
    </section>
  );
}
