"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FiFilter, FiSearch, FiX } from "react-icons/fi";
import { CATEGORIES } from "@/types";

export default function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("search") ?? "");
  const [minPrice, setMinPrice] = useState(params.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(params.get("maxPrice") ?? "");

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    router.push(`${pathname}?${next.toString()}`);
  }

  function applySearchAndPrice(event: React.FormEvent) {
    event.preventDefault();
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of [
      ["search", search.trim()],
      ["minPrice", minPrice],
      ["maxPrice", maxPrice],
    ] as const) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    next.delete("page");
    router.push(`${pathname}?${next.toString()}`);
  }

  const selectClass = "select select-bordered w-full";
  return (
    <form
      onSubmit={applySearchAndPrice}
      className="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm sm:p-5"
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <label className="input input-bordered flex items-center gap-2 lg:col-span-2">
          <FiSearch className="shrink-0 opacity-60" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or location (e.g. excavator, Dhaka)…"
            className="grow"
            aria-label="Search equipment"
          />
        </label>
        <select
          className={selectClass}
          aria-label="Category"
          value={params.get("category") ?? ""}
          onChange={(e) => update("category", e.target.value)}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        <select
          className={selectClass}
          aria-label="Sort by"
          value={params.get("sort") ?? ""}
          onChange={(e) => update("sort", e.target.value)}
        >
          <option value="">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>
        <select
          className={selectClass}
          aria-label="Rental type"
          value={params.get("rentalType") ?? ""}
          onChange={(e) => update("rentalType", e.target.value)}
        >
          <option value="">All Rental Types</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <select
          className={selectClass}
          aria-label="Availability"
          value={params.get("availability") ?? "all"}
          onChange={(e) => update("availability", e.target.value === "all" ? "" : e.target.value)}
        >
          <option value="all">All Availability</option>
          <option value="available">Available Only</option>
        </select>
        <input
          type="number"
          min={0}
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Min price (৳)"
          aria-label="Minimum price"
          className="input input-bordered w-full"
        />
        <input
          type="number"
          min={0}
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max price (৳)"
          aria-label="Maximum price"
          className="input input-bordered w-full"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="submit" className="btn btn-primary btn-sm">
          <FiFilter /> Apply Filters
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setSearch("");
            setMinPrice("");
            setMaxPrice("");
            router.push(pathname);
          }}
        >
          <FiX /> Clear All
        </button>
      </div>
    </form>
  );
}
