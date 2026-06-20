"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="p-6 text-center space-y-3">

      <h2 className="text-xl font-bold text-red-600">
        Drivers failed to load
      </h2>

      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-black text-white rounded-lg"
      >
        Retry
      </button>

    </div>
  );
}