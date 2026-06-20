import Layout from "@/components/Layout";

const shipments = [
  { id: "SHP-001", origin: "Milan", destination: "Rome", status: "In Transit", eta: "2 days" },
  { id: "SHP-002", origin: "Naples", destination: "Turin", status: "Delayed", eta: "4 days" },
  { id: "SHP-003", origin: "Genoa", destination: "Florence", status: "Delivered", eta: "Completed" },
];

function StatusBadge({ status }: { status: string }) {
  const base = "px-2 py-1 rounded-full text-sm font-medium";

  if (status === "Delivered")
    return <span className={`${base} bg-green-100 text-green-700`}>{status}</span>;

  if (status === "Delayed")
    return <span className={`${base} bg-red-100 text-red-700`}>{status}</span>;

  return <span className={`${base} bg-yellow-100 text-yellow-700`}>{status}</span>;
}

export default function ShipmentsPage() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Shipments</h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left p-3">ID</th>
              <th className="text-left p-3">Origin</th>
              <th className="text-left p-3">Destination</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">ETA</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map((s) => (
              <tr key={s.id} className="border-t hover:bg-gray-50">

                <td className="p-3 font-medium">{s.id}</td>
                <td className="p-3">{s.origin}</td>
                <td className="p-3">{s.destination}</td>

                <td className="p-3">
                  <StatusBadge status={s.status} />
                </td>

                <td className="p-3 text-gray-500">{s.eta}</td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </Layout>
  );
}