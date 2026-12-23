import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheckCircle,
  FiInfo,
  FiMail,
  FiMapPin,
  FiPackage,
  FiTag,
} from "react-icons/fi";
import BookingModal from "@/components/equipment/BookingModal";
import FavoriteButton from "@/components/equipment/FavoriteButton";
import { checkFavorite, getEquipmentById } from "@/lib/api";
import { formatBDT, formatDate, initials, rentalUnitLabel, statusBadgeClass } from "@/lib/format";
import { requireUser, userRole } from "@/lib/session";

export const metadata: Metadata = { title: "Equipment Details" };
export const dynamic = "force-dynamic";

export default async function EquipmentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser(`/equipment/${id}`);
  const role = userRole(user);
  const equipment = await getEquipmentById(id, true).catch(() => null);
  if (!equipment) notFound();
  const isFavorite = role === "customer" ? await checkFavorite(id) : false;
  const available = equipment.availableQuantity > 0;

  const facts = [
    { icon: FiTag, label: "Category", value: equipment.category },
    { icon: FiMapPin, label: "Location", value: equipment.location },
    { icon: FiPackage, label: "Available quantity", value: `${equipment.availableQuantity} unit(s)` },
    { icon: FiInfo, label: "Condition", value: equipment.condition },
    { icon: FiTag, label: "Brand", value: equipment.brand || "—" },
    { icon: FiTag, label: "Model", value: equipment.model || "—" },
    { icon: FiCalendar, label: "Rental type", value: equipment.rentalType },
    { icon: FiCalendar, label: "Listed on", value: formatDate(equipment.createdAt) },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <Link href="/equipment" className="btn btn-ghost btn-sm -ml-2">
        <FiArrowLeft /> Back to All Equipment
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-base-200 shadow-sm">
            <Image
              src={equipment.image}
              alt={equipment.name}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
              priority
            />
            <span className={`badge absolute right-4 top-4 ${available ? "badge-success" : "badge-error"}`}>
              {available ? "Available" : "Unavailable"}
            </span>
            {equipment.status !== "approved" && (
              <span className={`badge absolute left-4 top-4 ${statusBadgeClass(equipment.status)}`}>
                {equipment.status}
              </span>
            )}
          </div>

          <div className="mt-8 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
            <h2 className="!text-2xl">About this equipment</h2>
            <p className="mt-3 leading-relaxed opacity-85">{equipment.description}</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="flex gap-3 rounded-xl bg-base-200 p-4">
                  <fact.icon className="mt-0.5 shrink-0 text-lg text-accent" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider opacity-60">{fact.label}</dt>
                    <dd className="mt-0.5 font-semibold capitalize">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            {equipment.terms && (
              <>
                <h3 className="mt-8 !text-xl">Rental terms</h3>
                <p className="mt-2 whitespace-pre-line leading-relaxed opacity-85">{equipment.terms}</p>
              </>
            )}
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-7 lg:sticky lg:top-24">
            <span className="badge badge-neutral">{equipment.category}</span>
            <h1 className="mt-3 !text-4xl">{equipment.name}</h1>
            <p className="mt-2 flex items-center gap-1.5 opacity-75">
              <FiMapPin className="text-accent" /> {equipment.location}
            </p>
            <p className="mt-5 border-y border-base-300 py-4">
              <span className="font-heading text-4xl font-bold text-accent">
                {formatBDT(equipment.rentalPrice)}
              </span>
              <span className="opacity-70"> / {rentalUnitLabel(equipment.rentalType)}</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm opacity-85">
              <li className="flex gap-2"><FiCheckCircle className="mt-0.5 shrink-0 text-success" /> {equipment.availableQuantity} unit(s) available</li>
              <li className="flex gap-2"><FiCheckCircle className="mt-0.5 shrink-0 text-success" /> Secure payment via Stripe</li>
              <li className="flex gap-2"><FiCheckCircle className="mt-0.5 shrink-0 text-success" /> Admin-approved listing</li>
            </ul>

            {role === "customer" ? (
              <div className="mt-6 flex flex-col gap-3">
                <BookingModal equipment={equipment} />
                <FavoriteButton equipmentId={equipment._id} initialFavorite={isFavorite} />
              </div>
            ) : (
              <div className="alert mt-6 text-sm" role="note">
                <FiInfo className="shrink-0 text-lg" />
                <span>
                  You are signed in as {role === "owner" ? "an owner" : "an admin"}.
                  Only customer accounts can book or favorite equipment.
                </span>
              </div>
            )}

            <div className="mt-7 border-t border-base-300 pt-6">
              <h3 className="!text-lg">Equipment owner</h3>
              <div className="mt-3 flex items-center gap-3">
                {equipment.ownerImage ? (
                  <span className="relative block h-12 w-12 overflow-hidden rounded-full">
                    <Image src={equipment.ownerImage} alt={equipment.ownerName} fill sizes="48px" className="object-cover" />
                  </span>
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral font-bold text-primary">
                    {initials(equipment.ownerName)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate font-semibold">{equipment.ownerName}</p>
                  <p className="flex items-center gap-1 truncate text-sm opacity-70">
                    <FiMail className="shrink-0" /> {equipment.ownerEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
