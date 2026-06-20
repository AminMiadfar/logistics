"use client";

import { useState } from "react";
import Layout from "@/components/Layout";
import { useDriversStream } from "@/hooks/useDriversStream";

export default function DriversPage() {
  const allDrivers = useDriversStream();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredDrivers = allDrivers.filter((d) => {
    const matchSearch = d.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchFilter = filter === "all" || d.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Drivers</h1>

      {/* Search + Filter */}
      <div className="flex gap-3 mb-4">
        <input
          className="border p-2 rounded w-1/2"
          placeholder="Search drivers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="moving">Moving</option>
          <option value="stopped">Stopped</option>
          <option value="delivering">Delivering</option>
        </select>
      </div>

      {/* Drivers List */}
      <div className="bg-white p-5 rounded-xl shadow space-y-3">
        {filteredDrivers.map((d, i) => (
          <div
            key={i}
            className="flex justify-between border-b pb-2 items-center"
          >
            <span className="font-medium">{d.name}</span>

            <span
              className={
                d.status === "moving"
                  ? "text-green-500"
                  : d.status === "stopped"
                  ? "text-red-500"
                  : "text-yellow-500"
              }
            >
              {d.status}
            </span>
          </div>
        ))}
      </div>
    </Layout>
  );
}