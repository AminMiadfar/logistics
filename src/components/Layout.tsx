"use client";



import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `block p-2 rounded-lg transition ${
      pathname === path ? "bg-gray-700 text-white" : "text-gray-300 hover:bg-gray-800"
    }`;

  return (
    <div className="flex min-h-screen">

      <aside className="w-64 bg-gray-900 text-white p-5">

        <h2 className="text-xl font-bold mb-6">
          🚛 Control Tower
        </h2>

        <nav className="space-y-2">

          <Link href="/dashboard" className={linkClass("/dashboard")}>
            Dashboard
          </Link>

          <Link href="/drivers" className={linkClass("/drivers")}>
            Drivers
          </Link>

          <Link href="/shipments" className={linkClass("/shipments")}>
            Shipments
          </Link>

          <Link href="/analytics" className={linkClass("/analytics")}>
            Analytics
          </Link>
          
          <Link href="/ships" className={linkClass("/ships")}>
            Ships
          </Link>

          <Link href="/map" className={linkClass("/map")}>
            Map
          </Link>
          
        </nav>

      </aside>

      <main className="flex-1 bg-gray-100 p-6">
        {children}
      </main>

    </div>
  );
}

