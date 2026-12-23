export default function Loading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6" aria-label="Loading">
      <div className="hazard-thin h-2 w-24 rounded-sm" aria-hidden="true" />
      <div className="mt-6 h-10 w-72 animate-pulse rounded-lg bg-base-300" />
      <div className="mt-4 h-5 w-full max-w-xl animate-pulse rounded bg-base-200" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-base-300">
            <div className="aspect-[4/3] animate-pulse bg-base-200" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-3/4 animate-pulse rounded bg-base-200" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-base-200" />
              <div className="h-9 w-full animate-pulse rounded bg-base-200" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 flex items-center gap-2 text-sm opacity-70">
        <span className="loading loading-spinner loading-sm text-primary" /> Loading RentForge…
      </p>
    </section>
  );
}
