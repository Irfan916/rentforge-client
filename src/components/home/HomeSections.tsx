"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FiArrowRight,
  FiCalendar,
  FiCamera,
  FiCheckCircle,
  FiCreditCard,
  FiFilm,
  FiMonitor,
  FiSearch,
  FiShield,
  FiStar,
  FiSun,
  FiTool,
  FiTruck,
  FiUsers,
} from "react-icons/fi";
import { FaTractor } from "react-icons/fa6";
import SectionHeading from "@/components/ui/SectionHeading";
import { initials } from "@/lib/format";
import type { Review, SiteStats } from "@/types";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

export function Hero({ stats }: { stats: SiteStats | null }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const statItems = [
    { label: "Equipment Listed", value: stats?.totalEquipment },
    { label: "Trusted Owners", value: stats?.totalOwners },
    { label: "Happy Customers", value: stats?.totalCustomers },
    { label: "Rentals Completed", value: stats?.totalRentals },
  ];
  return (
    <section className="relative overflow-hidden bg-neutral text-white">
      <Image
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80"
        alt="Heavy construction equipment at work on a site in Bangladesh"
        fill
        sizes="100vw"
        className="object-cover opacity-35"
        priority
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <span className="hazard-thin h-2 w-6 rounded-sm" aria-hidden="true" />
            Bangladesh&apos;s equipment rental marketplace
          </p>
          <h1 className="mt-5">
            Rent the gear.
            <br />
            <span className="text-primary">Skip the purchase.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg opacity-90">
            Excavators in Dhaka, cameras in Chattogram, tractors in Rajshahi —
            book quality equipment from verified owners and pay securely online.
          </p>
          <form
            className="mt-8 flex max-w-xl overflow-hidden rounded-xl bg-white p-1.5 shadow-xl"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/equipment${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
            }}
          >
            <label className="flex flex-1 items-center gap-2 px-3 text-neutral">
              <FiSearch className="shrink-0 opacity-50" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search equipment or location…"
                aria-label="Search equipment"
                className="w-full bg-transparent py-2.5 outline-none placeholder:text-neutral/50"
              />
            </label>
            <button type="submit" className="btn btn-primary shrink-0">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/equipment" className="btn btn-primary">
              Browse Equipment <FiArrowRight />
            </Link>
            <Link href="/register" className="btn btn-outline border-white/60 text-white hover:bg-white hover:text-neutral">
              List Your Equipment
            </Link>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4"
        >
          {statItems.map((stat) => (
            <div key={stat.label} className="bg-neutral/70 px-5 py-5 backdrop-blur">
              <dd className="font-heading text-3xl font-bold text-primary">
                {stat.value != null ? `${stat.value}+` : "—"}
              </dd>
              <dt className="mt-1 text-sm opacity-85">{stat.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
      <div className="hazard relative h-2.5 w-full" aria-hidden="true" />
    </section>
  );
}

const CATEGORY_CARDS = [
  { name: "Construction Equipment", icon: FiTool, blurb: "Excavators, mixers, scaffolding & power tools", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80" },
  { name: "Photography Equipment", icon: FiCamera, blurb: "Cameras, lenses, drones & studio lighting", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80" },
  { name: "Vehicles & Transportation", icon: FiTruck, blurb: "Pickups, microbuses & cargo transport", image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80" },
  { name: "Agriculture Equipment", icon: FaTractor, blurb: "Tractors, harvesters & irrigation gear", image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80" },
  { name: "Electronics", icon: FiMonitor, blurb: "Projectors, sound systems & generators", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80" },
  { name: "Event Equipment", icon: FiFilm, blurb: "Stages, tents, chairs & decoration kits", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80" },
];

export function Categories() {
  return (
    <section className="bg-base-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Browse by category"
          title="Gear for every job"
          description="Six categories covering construction sites, weddings, farms, film sets and everything in between."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_CARDS.map((category, i) => (
            <motion.div key={category.name} {...fadeUp} transition={{ duration: 0.45, delay: i * 0.06 }}>
              <Link
                href={`/equipment?category=${encodeURIComponent(category.name)}`}
                className="group relative block h-full overflow-hidden rounded-2xl shadow-sm"
              >
                <span className="relative block aspect-[16/9]">
                  <Image src={category.image} alt={category.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-neutral/55 transition-colors group-hover:bg-neutral/45" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <category.icon className="text-2xl text-primary" />
                  <span className="mt-2 block font-heading text-2xl font-bold uppercase leading-tight">{category.name}</span>
                  <span className="mt-1 block text-sm opacity-90">{category.blurb}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const items = [
    { icon: FiShield, title: "Verified listings", text: "Every item is reviewed and approved by our admin team before it goes live, so what you book is what you get." },
    { icon: FiCreditCard, title: "Secure Stripe payments", text: "Pay online with card through Stripe Checkout. Your booking is confirmed the moment payment succeeds." },
    { icon: FiUsers, title: "Trusted local owners", text: "Rent from owners in Dhaka, Chattogram, Khulna, Sylhet and beyond — with real availability and clear terms." },
    { icon: FiSun, title: "Flexible rental periods", text: "Daily, weekly or monthly pricing to match your project, with transparent totals before you pay a taka." },
  ];
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Why RentForge" title="Built for serious work" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div key={item.title} {...fadeUp} transition={{ duration: 0.45, delay: i * 0.07 }} className="h-full rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral text-xl text-primary">
                <item.icon />
              </span>
              <h3 className="mt-4 !text-xl">{item.title}</h3>
              <p className="mt-2 text-sm opacity-75">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSteps() {
  const steps = [
    { icon: FiSearch, title: "Find your gear", text: "Search and filter by category, location, price and availability." },
    { icon: FiCalendar, title: "Pick your dates", text: "Choose the rental period and quantity — the total is calculated instantly." },
    { icon: FiCreditCard, title: "Pay securely", text: "Complete payment through Stripe Checkout to confirm your booking." },
    { icon: FiCheckCircle, title: "Get to work", text: "Coordinate delivery with the owner and start your project on time." },
  ];
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <motion.div key={step.title} {...fadeUp} transition={{ duration: 0.45, delay: i * 0.08 }} className="relative h-full rounded-2xl bg-neutral p-6 text-neutral-content">
          <span className="font-heading text-5xl font-bold text-primary/40">{String(i + 1).padStart(2, "0")}</span>
          <step.icon className="mt-3 text-2xl text-primary" />
          <h3 className="mt-2 !text-xl">{step.title}</h3>
          <p className="mt-2 text-sm opacity-85">{step.text}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function Reviews({ reviews }: { reviews: Review[] }) {
  return (
    <section className="bg-base-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Customer reviews"
          title="What renters say"
          description="Real feedback from customers who booked through RentForge."
        />
        {reviews.length === 0 ? (
          <p className="mx-auto mt-10 max-w-md rounded-2xl border border-dashed border-base-300 bg-base-100 p-8 text-center opacity-75">
            Reviews will appear here soon. Be the first to rent and share your experience.
          </p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, i) => (
              <motion.figure key={review._id} {...fadeUp} transition={{ duration: 0.45, delay: (i % 3) * 0.07 }} className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
                <div className="flex gap-1 text-primary" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, star) => (
                    <FiStar key={star} className={star < Math.round(review.rating) ? "fill-current" : "opacity-30"} />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed opacity-85">
                  “{review.comment}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-base-300 pt-4">
                  {review.customerImage ? (
                    <span className="relative block h-10 w-10 overflow-hidden rounded-full">
                      <Image src={review.customerImage} alt={review.customerName} fill sizes="40px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral text-sm font-bold text-primary">
                      {initials(review.customerName)}
                    </span>
                  )}
                  <span className="font-semibold">{review.customerName}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="relative overflow-hidden rounded-3xl bg-neutral px-6 py-14 text-center text-white sm:px-12">
        <div className="hazard absolute inset-x-0 top-0 h-2.5" aria-hidden="true" />
        <h2>Own equipment sitting idle?</h2>
        <p className="mx-auto mt-4 max-w-xl opacity-90">
          List it on RentForge, get approved by our team, and start earning
          from builders, creators and farmers near you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="btn btn-primary">Become an Owner <FiArrowRight /></Link>
          <Link href="/equipment" className="btn btn-outline border-white/60 text-white hover:bg-white hover:text-neutral">Browse Equipment</Link>
        </div>
      </motion.div>
    </section>
  );
}
