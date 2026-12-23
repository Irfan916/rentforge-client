import type { IconType } from "react-icons";

export default function StatCard({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string;
  value: string;
  icon: IconType;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider opacity-60">{label}</p>
          <p className="mt-2 font-heading text-3xl font-bold">{value}</p>
          {hint && <p className="mt-1 text-sm opacity-70">{hint}</p>}
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral text-lg text-primary">
          <Icon />
        </span>
      </div>
    </div>
  );
}
