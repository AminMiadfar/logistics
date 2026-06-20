"use client";

import Layout from "@/components/Layout";
import AlertPanel from "@/components/AlertPanel";
import { useDriversStream } from "@/hooks/useDriversStream";

export default function DashboardPage() {
  const drivers = useDriversStream();

  // KPI auto calculated
  const active = drivers.filter((d) => d.status === "moving").length;
  const delayed = drivers.filter((d) => d.status === "stopped").length;
  const atRisk = drivers.filter((d) => d.status === "delivering").length;

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <AlertPanel delayed={delayed} atRisk={atRisk} />

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Active</p>
          <h2 className="text-2xl font-bold">{active}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Delayed</p>
          <h2 className="text-2xl font-bold text-red-500">{delayed}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>At Risk</p>
          <h2 className="text-2xl font-bold text-yellow-500">{atRisk}</h2>
        </div>

      </div>

      {/* Drivers */}
      <div className="bg-white rounded-xl shadow p-5">

        <h2 className="text-xl font-bold mb-4">Drivers</h2>

        <div className="space-y-3">
          {drivers.map((d, i) => (
            <div key={i} className="flex justify-between border-b pb-2">
              <span>{d.name}</span>
              <span>{d.status}</span>
            </div>
          ))}
        </div>

      </div>

    </Layout>
  );
}