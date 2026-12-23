import Link from "next/link";
import { FiFacebook, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { Logo } from "@/components/layout/Navbar";
import { CATEGORIES } from "@/types";

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="hazard h-2.5 w-full" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm opacity-80">
            Rent the gear. Skip the purchase. Quality equipment from trusted
            owners across Bangladesh, booked and paid online in minutes.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { icon: FiFacebook, label: "Facebook" },
              { icon: FaXTwitter, label: "X" },
              { icon: FiInstagram, label: "Instagram" },
              { icon: FiLinkedin, label: "LinkedIn" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={`RentForge on ${label}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-primary hover:text-primary-content"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Quick links">
          <h3 className="text-lg text-primary">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/", "Home"],
              ["/equipment", "All Equipment"],
              ["/how-it-works", "How It Works"],
              ["/about", "About Us"],
              ["/contact", "Contact"],
              ["/dashboard", "Dashboard"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="opacity-80 transition-opacity hover:text-primary hover:opacity-100">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Categories">
          <h3 className="text-lg text-primary">Categories</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link
                  href={`/equipment?category=${encodeURIComponent(category)}`}
                  className="opacity-80 transition-opacity hover:text-primary hover:opacity-100"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="text-lg text-primary">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm opacity-90">
            <li className="flex gap-2.5"><FiMapPin className="mt-0.5 shrink-0 text-primary" /> House 12, Road 5, Dhanmondi, Dhaka 1205, Bangladesh</li>
            <li className="flex gap-2.5"><FiPhone className="mt-0.5 shrink-0 text-primary" /> +880 1700-000000</li>
            <li className="flex gap-2.5"><FiMail className="mt-0.5 shrink-0 text-primary" /> support@rentforge.example</li>
          </ul>
          <p className="mt-4 text-sm opacity-70">Open every day, 8 AM – 10 PM (Asia/Dhaka).</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs opacity-70 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} RentForge. All rights reserved.</p>
          <p>Built for builders, creators and growers across Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}
