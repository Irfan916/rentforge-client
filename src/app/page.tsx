import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiTool } from "react-icons/fi";
import EquipmentCard from "@/components/equipment/EquipmentCard";
import {
  Categories,
  CtaSection,
  Hero,
  HowItWorksSteps,
  Reviews,
  WhyChooseUs,
} from "@/components/home/HomeSections";
import SectionHeading from "@/components/ui/SectionHeading";
import { getEquipment, getReviews, getStats } from "@/lib/api";
import { initials } from "@/lib/format";
import { getSession } from "@/lib/session";
import type { Equipment } from "@/types";

export const dynamic = "force-dynamic";

async function safe<T>(promise: Promise<T>, fallback: T): Promise<T> {
  try {
    return await promise;
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const [session, featured, recent, reviews, stats] = await Promise.all([
    getSession(),
    safe(getEquipment({ limit: "6" }), { items: [], total: 0, page: 1, totalPages: 0 }),
    safe(getEquipment({ sort: "newest", limit: "4" }), { items: [], total: 0, page: 1, totalPages: 0 }),
    safe(getReviews(6), []),
    safe(getStats(), null),
  ]);
  const isLoggedIn = Boolean(session);
  const owners = Array.from(
    new Map(
      [...featured.items, ...recent.items].map((item: Equipment) => [
        item.ownerEmail,
        { name: item.ownerName, image: item.ownerImage, location: item.location },
      ]),
    ).values(),
  ).slice(0, 4);

  return (
    <>
      <Hero stats={stats} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Featured equipment"
            title="Ready to rent now"
            description="Popular, admin-approved gear available for your next project."
          />
          <Link href="/equipment" className="btn btn-outline">
            View All Equipment <FiArrowRight />
          </Link>
        </div>
        {featured.items.length === 0 ? (
          <EmptyState message="Equipment listings are on their way. Please check back shortly." />
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.items.map((equipment, i) => (
              <EquipmentCard key={equipment._id} equipment={equipment} isLoggedIn={isLoggedIn} index={i} />
            ))}
          </div>
        )}
      </section>

      <Categories />
      <WhyChooseUs />

      <section className="bg-base-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="How it works"
            title="From search to site in four steps"
            description="No phone tag, no guesswork — transparent pricing and secure online payment."
          />
          <HowItWorksSteps />
        </div>
      </section>

      <Reviews reviews={reviews} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          align="left"
          eyebrow="Recently added"
          title="Fresh on the yard"
          description="The newest approved listings from owners across Bangladesh."
        />
        {recent.items.length === 0 ? (
          <EmptyState message="No new listings yet — owners are adding equipment every day." />
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recent.items.map((equipment, i) => (
              <EquipmentCard key={equipment._id} equipment={equipment} isLoggedIn={isLoggedIn} index={i} />
            ))}
          </div>
        )}

        {owners.length > 0 && (
          <div className="mt-14 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
            <h3 className="!text-2xl">Trusted owners on RentForge</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {owners.map((owner) => (
                <div key={owner.name} className="flex items-center gap-3">
                  {owner.image ? (
                    <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full">
                      <Image src={owner.image} alt={owner.name} fill sizes="48px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral font-bold text-primary">
                      {initials(owner.name)}
                    </span>
                  )}
                  <span>
                    <span className="block font-semibold">{owner.name}</span>
                    <span className="block text-sm opacity-70">{owner.location}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <CtaSection />
    </>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-base-300 bg-base-100 p-10 text-center">
      <FiTool className="mx-auto text-4xl text-accent" />
      <p className="mx-auto mt-4 max-w-md opacity-75">{message}</p>
      <Link href="/equipment" className="btn btn-primary btn-sm mt-5">
        Browse All Equipment
      </Link>
    </div>
  );
}
