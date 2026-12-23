"use client";

import { useState, useTransition } from "react";
import { FiHeart } from "react-icons/fi";
import { toast } from "react-toastify";
import { addFavoriteAction, removeFavoriteAction } from "@/app/actions";

export default function FavoriteButton({
  equipmentId,
  initialFavorite,
}: {
  equipmentId: string;
  initialFavorite: boolean;
}) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  const [pending, startTransition] = useTransition();

  function toggle() {
    startTransition(async () => {
      const result = isFavorite
        ? await removeFavoriteAction(equipmentId)
        : await addFavoriteAction(equipmentId);
      if (result.ok) {
        setIsFavorite((v) => !v);
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-pressed={isFavorite}
      className={`btn ${isFavorite ? "btn-accent" : "btn-outline"}`}
    >
      {pending ? (
        <span className="loading loading-spinner loading-sm" />
      ) : (
        <FiHeart className={isFavorite ? "fill-current" : ""} />
      )}
      {isFavorite ? "Saved to Favorites" : "Add to Favorites"}
    </button>
  );
}
