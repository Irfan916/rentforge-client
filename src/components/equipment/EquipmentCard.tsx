"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMapPin, FiPackage } from "react-icons/fi";
import { formatBDT, rentalUnitLabel } from "@/lib/format";
import type { Equipment } from "@/types";

export default function EquipmentCard({
  equipment,
  isLoggedIn = false,
  index = 0,
}: {
  equipment: Equipment;
  isLoggedIn?: boolean;
  index?: number;
}) {
  const detailsHref = isLoggedIn
    ? `/equipment/${equipment._id}`
    : `/login?callbackUrl=${encodeURIComponent(`/equipment/${equipment._id}`)}`;
  const available = equipment.availableQuantity > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.07 }}
      className="card flex h-full flex-col overflow-hidden border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-lg"
    >
      <figure className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-base-200">
        <Image
          src={equipment.image}
          alt={equipment.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="badge badge-neutral absolute left-3 top-3">{equipment.category}</span>
        <span className={`badge absolute right-3 top-3 ${available ? "badge-success" : "badge-error"}`}>
          {available ? "Available" : "Unavailable"}
        </span>
      </figure>
      <div className="card-body flex flex-1 flex-col gap-2 p-5">
        <h3 className="line-clamp-1 !text-xl">{equipment.name}</h3>
        <p className="flex items-center gap-1.5 text-sm opacity-75">
          <FiMapPin className="shrink-0 text-accent" /> {equipment.location}
          <span aria-hidden="true">·</span>
          <FiPackage className="shrink-0 text-accent" /> {equipment.availableQuantity} in stock
        </p>
        <p className="line-clamp-2 text-sm opacity-75">{equipment.description}</p>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-base-300 pt-4">
          <p>
            <span className="font-heading text-2xl font-bold text-accent">
              {formatBDT(equipment.rentalPrice)}
            </span>
            <span className="text-sm opacity-70"> / {rentalUnitLabel(equipment.rentalType)}</span>
          </p>
          <Link prefetch={false} href={detailsHref} className="btn btn-primary btn-sm shrink-0">
            View Details <FiArrowRight />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
