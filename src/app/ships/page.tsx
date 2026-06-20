import Layout from "@/components/Layout";
import { ships } from "@/lib/data";

export default function ShipsPage() {
  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        Maritime Tracking
      </h1>

      <div className="bg-white p-5 rounded-xl shadow space-y-3">

        {ships.map((ship, i) => (
          <div key={i} className="border-b pb-3">

            <div className="flex justify-between">
              <span className="font-bold">{ship.name}</span>
              <span className="text-gray-500">{ship.status}</span>
            </div>

            <div className="text-sm text-gray-500">
              📍 {ship.location} → {ship.destination}
            </div>

            <div className="text-sm">
              ETA: {ship.eta}
            </div>

          </div>
        ))}

      </div>

    </Layout>
  );
}