import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RemoveFavoriteButton } from "@/components/dashboard/ActionButtons";
import { EmptyTable } from "@/components/dashboard/BookingsTable";
import { getFavorites } from "@/lib/api";
import { formatBDT, formatDate, rentalUnitLabel } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Favorites" };
export const dynamic = "force-dynamic";

export default async function FavoritesPage() {
  await requireRole("customer", "/dashboard/favorites");
  const favorites = await getFavorites().catch(() => []);
  return (
    <>
      <header>
        <h1 className="!text-4xl">Favorites</h1>
        <p className="mt-2 opacity-75">Equipment you saved for later. View details to book, or remove it from the list.</p>
      </header>
      <div className="mt-8">
        {favorites.length === 0 ? (
          <EmptyTable message="No favorites yet. Open any equipment details page and tap Add to Favorites." />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
            <table className="table">
              <thead><tr><th>Equipment</th><th>Category</th><th>Location</th><th>Price</th><th>Saved</th><th>Actions</th></tr></thead>
              <tbody>
                {favorites.map((favorite) => {
                  const item = favorite.equipment;
                  return (
                    <tr key={favorite._id}>
                      <td>
                        <div className="flex items-center gap-3">
                          {item?.image && (
                            <span className="relative block h-11 w-14 shrink-0 overflow-hidden rounded-lg">
                              <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                            </span>
                          )}
                          <span className="font-semibold">{item?.name ?? "Equipment removed"}</span>
                        </div>
                      </td>
                      <td>{item?.category ?? "-"}</td>
                      <td>{item?.location ?? "-"}</td>
                      <td className="whitespace-nowrap font-bold text-accent">
                        {item ? `${formatBDT(item.rentalPrice)} / ${rentalUnitLabel(item.rentalType)}` : "-"}
                      </td>
                      <td className="whitespace-nowrap">{formatDate(favorite.createdAt)}</td>
                      <td>
                        <span className="flex items-center gap-1">
                          {item && <Link prefetch={false} href={`/equipment/${item._id}`} className="btn btn-primary btn-xs">View</Link>}
                          <RemoveFavoriteButton equipmentId={favorite.equipmentId} />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
