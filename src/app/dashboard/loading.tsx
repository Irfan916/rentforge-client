export default function DashboardLoading() {
  return (
    <div aria-label="Loading dashboard">
      <div className="h-9 w-64 animate-pulse rounded-lg bg-base-300" />
      <div className="mt-3 h-5 w-full max-w-md animate-pulse rounded bg-base-300/70" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl bg-base-100" />
        ))}
      </div>
      <div className="mt-6 h-80 animate-pulse rounded-2xl bg-base-100" />
      <p className="mt-6 flex items-center gap-2 text-sm opacity-70">
        <span className="loading loading-spinner loading-sm text-primary" />
        Loading your dashboard…
      </p>
    </div>
  );
}
