"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface ChartPoint {
  month: string;
  amount: number;
  bookings: number;
}

export default function AnalyticsChart({
  data,
  amountLabel,
}: {
  data: ChartPoint[];
  amountLabel: string;
}) {
  if (data.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-base-300 p-8 text-center text-sm opacity-75">
        No monthly activity yet. Completed rentals will appear in this chart.
      </p>
    );
  }
  return (
    <div className="h-80 w-full" role="img" aria-label={`${amountLabel} by month chart`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            formatter={(value, name) => [
              name === amountLabel ? `৳${Number(value).toLocaleString("en-IN")}` : value,
              name,
            ]}
          />
          <Legend />
          <Bar dataKey="amount" name={amountLabel} fill="#f59e0b" radius={[6, 6, 0, 0]} />
          <Bar dataKey="bookings" name="Bookings" fill="#334155" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
