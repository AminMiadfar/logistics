"use client";

import dynamic from "next/dynamic";
import { useDriversStream } from "@/hooks/useDriversStream";
import Link from "next/link";

const MapComponent = dynamic(() => import("./MapView"), {
  ssr: false,
});

export default function MapPage() {
  const drivers = useDriversStream() || [];

  return (
    <div className="h-screen w-full flex flex-col">

      {/* Top Navigation */}
      <div className="p-3 flex gap-3 bg-white border-b">
        <Link href="/dashboard" className="text-blue-600">
          Dashboard
        </Link>

        <Link href="/drivers" className="text-blue-600">
          Drivers
        </Link>

        <Link href="/map" className="text-blue-600">
          Map
        </Link>
      </div>

      {/* Map */}
      <div className="flex-1">
        <MapComponent drivers={drivers} />
      </div>

    </div>
  );
}