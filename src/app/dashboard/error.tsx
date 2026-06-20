"use client";

export default function Error({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div className="p-6 text-center space-y-4">

      <h2 className="text-2xl font-bold text-red-600">
        Something went wrong 🚨
      </h2>

      <p className="text-gray-600">
        We couldn’t load the dashboard data.
      </p>

      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-black text-white rounded-lg"
      >
        Try again
      </button>

    </div>
  );
}