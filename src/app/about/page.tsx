import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import { getStats } from "@/lib/api";

export const metadata: Metadata = { title: "About Us" };
export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const stats = await getStats().catch(() => null);
  return (
    <>
      <section className="bg-neutral py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span className="hazard-thin inline-block h-2 w-8 rounded-sm" aria-hidden="true" />
            About RentForge
          </p>
          <h1 className="mt-4 max-w-3xl">Equipment access for every project in Bangladesh</h1>
          <p className="mt-5 max-w-2xl text-lg opacity-90">
            RentForge connects people who need equipment with owners whose gear
            sits idle — from a single camera in Dhaka to a fleet of tractors in
            Rajshahi.
          </p>
        </div>
        <div className="hazard mt-14 h-2.5 w-full" aria-hidden="true" />
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm">
          <Image
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=80"
            alt="Engineer reviewing equipment on site"
            fill
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading align="left" eyebrow="Our story" title="Why we built RentForge" />
          <p className="mt-5 leading-relaxed opacity-85">
            Buying specialised equipment for a short project rarely makes
            sense, yet renting in Bangladesh has meant phone calls, unclear
            pricing and no payment security. RentForge fixes that with
            admin-approved listings, transparent daily/weekly/monthly pricing
            in taka, and secure Stripe payments.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Every listing reviewed and approved before going live",
              "Three roles — customer, owner and admin — with real permissions",
              "Server-calculated pricing: no surprises at checkout",
              "Owners earn from idle gear; renters skip the purchase",
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <FiCheckCircle className="mt-1 shrink-0 text-success" /> {item}
              </li>
            ))}
          </ul>
          <Link href="/equipment" className="btn btn-primary mt-8">
            Browse Equipment <FiArrowRight />
          </Link>
        </div>
      </section>

      <section className="bg-base-200 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center sm:px-6 lg:grid-cols-4">
          {[
            ["Equipment listed", stats?.totalEquipment],
            ["Trusted owners", stats?.totalOwners],
            ["Happy customers", stats?.totalCustomers],
            ["Rentals completed", stats?.totalRentals],
          ].map(([label, value]) => (
            <div key={label as string} className="rounded-2xl bg-base-100 p-6 shadow-sm">
              <p className="font-heading text-4xl font-bold text-accent">
                {value != null ? `${value}+` : "—"}
              </p>
              <p className="mt-1 text-sm opacity-75">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
