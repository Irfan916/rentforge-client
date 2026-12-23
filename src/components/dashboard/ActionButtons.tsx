"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { FiCheck, FiHeart, FiTrash2, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import {
  deleteEquipmentAction,
  removeFavoriteAction,
  updateEquipmentStatusAction,
  updateUserRoleAction,
  type ActionResult,
} from "@/app/actions";
import type { Role } from "@/types";

function useAction() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  function run(action: () => Promise<ActionResult>) {
    startTransition(async () => {
      const result = await action();
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }
  return { pending, run };
}

export function RemoveFavoriteButton({ equipmentId }: { equipmentId: string }) {
  const { pending, run } = useAction();
  return (
    <button
      type="button"
      className="btn btn-ghost btn-sm text-error"
      disabled={pending}
      onClick={() => run(() => removeFavoriteAction(equipmentId))}
    >
      {pending ? <span className="loading loading-spinner loading-xs" /> : <FiHeart className="fill-current" />}
      Remove
    </button>
  );
}

export function DeleteEquipmentButton({ id, name }: { id: string; name: string }) {
  const { pending, run } = useAction();
  return (
    <button
      type="button"
      className="btn btn-ghost btn-sm text-error"
      disabled={pending}
      aria-label={`Delete ${name}`}
      onClick={() => {
        if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
          run(() => deleteEquipmentAction(id));
        }
      }}
    >
      {pending ? <span className="loading loading-spinner loading-xs" /> : <FiTrash2 />}
      Delete
    </button>
  );
}

export function EquipmentStatusButtons({ id, status }: { id: string; status: string }) {
  const { pending, run } = useAction();
  return (
    <span className="flex gap-1">
      <button
        type="button"
        className="btn btn-success btn-xs"
        disabled={pending || status === "approved"}
        onClick={() => run(() => updateEquipmentStatusAction(id, "approved"))}
      >
        <FiCheck /> Approve
      </button>
      <button
        type="button"
        className="btn btn-error btn-xs"
        disabled={pending || status === "rejected"}
        onClick={() => run(() => updateEquipmentStatusAction(id, "rejected"))}
      >
        <FiX /> Reject
      </button>
    </span>
  );
}

export function RoleSelect({ userId, role }: { userId: string; role: Role }) {
  const { pending, run } = useAction();
  const [value, setValue] = useState<Role>(role);
  return (
    <select
      aria-label="Change user role"
      className="select select-bordered select-sm"
      value={value}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value as Role;
        setValue(next);
        run(() => updateUserRoleAction(userId, next));
      }}
    >
      <option value="customer">Customer</option>
      <option value="owner">Owner</option>
      <option value="admin">Admin</option>
    </select>
  );
}
