import type { Metadata } from "next";
import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiHeart,
  FiLayers,
  FiList,
  FiPlusCircle,
  FiTool,
  FiUsers,
} from "react-icons/fi";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import StatCard from "@/components/dashboard/StatCard";
import {
  getAdminAnalytics,
  getFavorites,
  getMyRentals,
  getOwnerAnalytics,
} from "@/lib/api";
import { formatBDT } from "@/lib/format";
import { requireUser, userRole } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

function Header({ name, role }: { name: string; role: string }) {
  return (
    <header>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
        <span className="hazard-thin inline-block h-2 w-8 rounded-sm" aria-hidden="true" />
        {role} dashboard
      </p>
      <h1 className="mt-2 !text-4xl">Welcome, {name}</h1>
      <p className="mt-2 opacity-75">Here is what is happening with your RentForge account.</p>
    </header>
  );
}

export default async function DashboardPage() {
  const user = await requireUser("/dashboard");
  const role = userRole(user);

  if (role === "customer") {
    const [rentals, favorites] = await Promise.all([
      getMyRentals().catch(() => []),
      getFavorites().catch(() => []),
    ]);
    const paid = rentals.filter((r) => r.paymentStatus === "paid");
    const spent = paid.reduce((sum, r) => sum + r.totalAmount, 0);
    return (
      <>
        <Header name={user.name} role={role} />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total rentals" value={String(rentals.length)} icon={FiCalendar} />
          <StatCard label="Paid bookings" value={String(paid.length)} icon={FiCheckCircle} />
          <StatCard label="Favorites" value={String(favorites.length)} icon={FiHeart} />
          <StatCard label="Total spent" value={formatBDT(spent)} icon={FiDollarSign} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/equipment" className="btn btn-primary">Browse Equipment <FiArrowRight /></Link>
          <Link prefetch={false} href="/dashboard/my-rentals" className="btn btn-outline">My Rentals</Link>
          <Link prefetch={false} href="/dashboard/favorites" className="btn btn-outline">Favorites</Link>
        </div>
      </>
    );
  }

  if (role === "owner") {
    const analytics = await getOwnerAnalytics().catch(() => null);
    return (
      <>
        <Header name={user.name} role={role} />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="My equipment" value={String(analytics?.totalEquipment ?? "—")} icon={FiTool} />
          <StatCard label="Pending approval" value={String(analytics?.pendingEquipment ?? "—")} icon={FiClock} />
          <StatCard label="Total rentals" value={String(analytics?.totalRentals ?? "—")} icon={FiList} hint={`${analytics?.completedRentals ?? 0} completed`} />
          <StatCard label="Total earnings" value={analytics ? formatBDT(analytics.totalEarnings) : "—"} icon={FiDollarSign} />
        </div>
        <section className="mt-8 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
          <h2 className="!text-2xl">Monthly earnings</h2>
          <div className="mt-5">
            <AnalyticsChart
              amountLabel="Earnings"
              data={(analytics?.monthlyEarnings ?? []).map((m) => ({
                month: m.month,
                amount: m.earnings,
                bookings: m.bookings,
              }))}
            />
          </div>
        </section>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link prefetch={false} href="/dashboard/add-equipment" className="btn btn-primary"><FiPlusCircle /> Add Equipment</Link>
          <Link prefetch={false} href="/dashboard/my-equipment" className="btn btn-outline">My Equipment</Link>
          <Link prefetch={false} href="/dashboard/equipment-rentals" className="btn btn-outline">Equipment Rentals</Link>
        </div>
      </>
    );
  }

  const analytics = await getAdminAnalytics().catch(() => null);
  return (
    <>
      <Header name={user.name} role={role} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total users" value={String(analytics?.totalUsers ?? "—")} icon={FiUsers} />
        <StatCard label="Total equipment" value={String(analytics?.totalEquipment ?? "—")} icon={FiLayers} />
        <StatCard label="Total bookings" value={String(analytics?.totalBookings ?? "—")} icon={FiList} hint={`${analytics?.completedRentals ?? 0} completed`} />
        <StatCard label="Pending approvals" value={String(analytics?.pendingApprovals ?? "—")} icon={FiClock} />
        <StatCard label="Total revenue" value={analytics ? formatBDT(analytics.totalRevenue) : "—"} icon={FiDollarSign} />
      </div>
      <section className="mt-8 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
        <h2 className="!text-2xl">Monthly bookings &amp; revenue</h2>
        <div className="mt-5">
          <AnalyticsChart
            amountLabel="Revenue"
            data={(analytics?.monthlyBookings ?? []).map((m) => ({
              month: m.month,
              amount: m.revenue,
              bookings: m.bookings,
            }))}
          />
        </div>
      </section>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link prefetch={false} href="/dashboard/all-equipment" className="btn btn-primary">Review Equipment <FiArrowRight /></Link>
        <Link prefetch={false} href="/dashboard/all-users" className="btn btn-outline">All Users</Link>
        <Link prefetch={false} href="/dashboard/all-rentals" className="btn btn-outline">All Rentals</Link>
      </div>
    </>
  );
}
