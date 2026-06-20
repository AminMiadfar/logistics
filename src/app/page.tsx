import Link from "next/link";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">
        Logistics App
      </h1>

      <Link href="/dashboard" className="text-blue-500 underline">
        Go to Dashboard →
      </Link>
    </div>
  );
}