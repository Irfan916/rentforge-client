"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  FiBarChart2,
  FiCalendar,
  FiHeart,
  FiHome,
  FiLayers,
  FiList,
  FiLogOut,
  FiMenu,
  FiPlusCircle,
  FiTool,
  FiUser,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { signOut } from "@/lib/auth-client";
import type { Role } from "@/types";

const LINKS: Record<Role, { href: string; label: string; icon: typeof FiHome }[]> = {
  customer: [
    { href: "/dashboard", label: "Overview", icon: FiBarChart2 },
    { href: "/dashboard/my-rentals", label: "My Rentals", icon: FiCalendar },
    { href: "/dashboard/favorites", label: "Favorites", icon: FiHeart },
    { href: "/dashboard/profile", label: "Profile", icon: FiUser },
  ],
  owner: [
    { href: "/dashboard", label: "Overview & Analytics", icon: FiBarChart2 },
    { href: "/dashboard/add-equipment", label: "Add Equipment", icon: FiPlusCircle },
    { href: "/dashboard/my-equipment", label: "My Equipment", icon: FiTool },
    { href: "/dashboard/equipment-rentals", label: "Equipment Rentals", icon: FiList },
    { href: "/dashboard/profile", label: "Profile", icon: FiUser },
  ],
  admin: [
    { href: "/dashboard", label: "Overview & Analytics", icon: FiBarChart2 },
    { href: "/dashboard/all-users", label: "All Users", icon: FiUsers },
    { href: "/dashboard/all-equipment", label: "All Equipment", icon: FiLayers },
    { href: "/dashboard/all-rentals", label: "All Rentals", icon: FiList },
    { href: "/dashboard/profile", label: "Profile", icon: FiUser },
  ],
};

export default function Sidebar({
  role,
  userName,
}: {
  role: Role;
  userName: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    await signOut();
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  }

  const nav = (
    <nav className="flex h-full flex-col gap-1 p-4" aria-label="Dashboard">
      <div className="px-2 pb-4">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
          {role} dashboard
        </p>
        <p className="mt-1 truncate font-heading text-xl font-bold uppercase">{userName}</p>
      </div>
      {LINKS[role].map((link) => {
        const active =
          link.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            prefetch={false}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-semibold transition-colors ${
              active ? "bg-primary text-primary-content" : "hover:bg-white/10"
            }`}
          >
            <link.icon className="shrink-0 text-lg" /> {link.label}
          </Link>
        );
      })}
      <div className="mt-auto space-y-1 border-t border-white/10 pt-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-semibold transition-colors hover:bg-white/10"
        >
          <FiHome className="text-lg" /> Back to Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left font-semibold transition-colors hover:bg-white/10"
        >
          <FiLogOut className="text-lg" /> Logout
        </button>
      </div>
    </nav>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-base-300 bg-base-100 px-4 py-3 lg:hidden">
        <span className="font-heading text-lg font-bold uppercase">
          {role} Dashboard
        </span>
        <button
          type="button"
          className="btn btn-ghost btn-circle btn-sm"
          aria-label={open ? "Close dashboard menu" : "Open dashboard menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
        </button>
      </div>
      {open && <div className="bg-neutral text-neutral-content lg:hidden">{nav}</div>}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 bg-neutral text-neutral-content lg:block">
        {nav}
      </aside>
    </>
  );
}
