export default function AlertPanel({
  delayed,
  atRisk,
}: {
  delayed: number;
  atRisk: number;
}) {
  return (
    <div className="space-y-3">

      {delayed > 0 && (
        <div className="bg-red-100 text-red-700 p-3 rounded-xl">
          🔴 {delayed} shipments are delayed
        </div>
      )}

      {atRisk > 0 && (
        <div className="bg-yellow-100 text-yellow-700 p-3 rounded-xl">
          🟡 {atRisk} shipments at risk
        </div>
      )}

      {delayed === 0 && atRisk === 0 && (
        <div className="bg-green-100 text-green-700 p-3 rounded-xl">
          🟢 All systems normal
        </div>
      )}

    </div>
  );
}