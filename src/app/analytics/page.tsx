"use client";

import Layout from "@/components/Layout";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", delays: 2 },
  { name: "Tue", delays: 5 },
  { name: "Wed", delays: 3 },
  { name: "Thu", delays: 8 },
  { name: "Fri", delays: 4 },
];

export default function AnalyticsPage() {
  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        Analytics
      </h1>

      <div className="bg-white p-5 rounded-xl shadow">

        <h2 className="text-xl font-bold mb-4">
          Delivery Delays Trend
        </h2>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={data}>

              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="delays"
                stroke="#ef4444"
                strokeWidth={3}
              />

            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

    </Layout>
  );
}