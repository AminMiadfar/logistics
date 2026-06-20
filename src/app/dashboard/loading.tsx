export default function Loading() {
  return (
    <div className="p-6 space-y-4 animate-pulse">

      <div className="h-8 w-1/3 bg-gray-300 rounded"></div>

      <div className="grid grid-cols-3 gap-4">

        <div className="h-20 bg-gray-300 rounded-xl"></div>
        <div className="h-20 bg-gray-300 rounded-xl"></div>
        <div className="h-20 bg-gray-300 rounded-xl"></div>

      </div>

      <div className="h-40 bg-gray-300 rounded-xl"></div>

    </div>
  );
}
