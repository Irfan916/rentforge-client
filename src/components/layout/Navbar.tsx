"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { FiLogOut, FiMenu, FiTool, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { signOut, useSession } from "@/lib/auth-client";
import { initials } from "@/lib/format";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/equipment", label: "All Equipment" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="RentForge home">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral text-primary">
        <FiTool className="text-xl" />
      </span>
      <span className="font-heading text-2xl font-bold uppercase tracking-wide">
        Rent<span className="text-primary">Forge</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const user = session?.user;

  async function handleLogout() {
    await signOut();
    toast.success("Logged out successfully.");
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  const linkClass = (href: string) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:text-primary ${
      pathname === href ? "text-primary" : ""
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <div className="hazard-thin h-1.5 w-full" aria-hidden="true" />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {!isPending &&
            (user ? (
              <>
                <Link prefetch={false} href="/dashboard" className="btn btn-primary btn-sm hidden sm:inline-flex">
                  Dashboard
                </Link>
                <div className="dropdown dropdown-end">
                  <button type="button" tabIndex={0} className="btn btn-ghost btn-circle avatar" aria-label="Account menu">
                    {user.image ? (
                      <span className="relative block h-9 w-9 overflow-hidden rounded-full">
                        <Image src={user.image} alt={user.name} fill sizes="36px" className="object-cover" />
                      </span>
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral text-sm font-bold text-primary">
                        {initials(user.name)}
                      </span>
                    )}
                  </button>
                  <ul tabIndex={0} className="menu dropdown-content z-50 mt-2 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
                    <li className="menu-title">
                      <span className="truncate">{user.name}</span>
                      <span className="truncate text-xs font-normal opacity-70">{user.email}</span>
                    </li>
                    <li><Link prefetch={false} href="/dashboard">Dashboard</Link></li>
                    <li><Link prefetch={false} href="/dashboard/profile">Profile</Link></li>
                    <li>
                      <button type="button" onClick={handleLogout}>
                        <FiLogOut /> Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-ghost btn-sm hidden sm:inline-flex">Login</Link>
                <Link href="/register" className="btn btn-primary btn-sm hidden sm:inline-flex">Register</Link>
              </>
            ))}
          <button
            type="button"
            className="btn btn-ghost btn-circle btn-sm lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-base-300 bg-base-100 px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.href)} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-base-300 pt-3">
              {user ? (
                <>
                  <Link prefetch={false} href="/dashboard" className="btn btn-primary btn-sm flex-1" onClick={() => setOpen(false)}>Dashboard</Link>
                  <button type="button" className="btn btn-outline btn-sm flex-1" onClick={handleLogout}>
                    <FiLogOut /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="btn btn-outline btn-sm flex-1" onClick={() => setOpen(false)}>Login</Link>
                  <Link href="/register" className="btn btn-primary btn-sm flex-1" onClick={() => setOpen(false)}>Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
