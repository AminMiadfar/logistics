"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { LatLngExpression } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});



type Driver = {
  name: string;
  status: string;
  lat: number;
  lng: number;
  targetLat?: number;
  targetLng?: number;
};

type Props = {
  drivers: Driver[];
};

export default function MapView({ drivers }: Props) {

  const position: LatLngExpression = [41.9028, 12.4964];

  const [animatedDrivers, setAnimatedDrivers] = useState<Driver[]>(drivers);

  // ✅ اینجا دقیقاً
  console.log("🧠 RAW DRIVERS PROP:", drivers);
  console.log("🚀 ANIMATED DRIVERS:", animatedDrivers);

  useEffect(() => {
    setAnimatedDrivers(drivers);
  }, [drivers]);
  

  // 🚀 INTERPOLATION ENGINE (SMOOTH MOVEMENT)
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedDrivers((prev) =>
        prev.map((d) => {
          if (
            typeof d.targetLat !== "number" ||
            typeof d.targetLng !== "number"
          ) {
            return d;
          }

          return {
            ...d,
            lat: d.lat + (d.targetLat - d.lat) * 0.1,
            lng: d.lng + (d.targetLng - d.lng) * 0.1,
          };
        })
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const safeDrivers = animatedDrivers.filter(
    (d) => typeof d.lat === "number" && typeof d.lng === "number"
  );

  return (
    <MapContainer center={position} zoom={6} className="h-full w-full">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {safeDrivers.map((d, i) => (
        <Marker key={i} position={[d.lat, d.lng]}>
          <Popup>
            <b>{d.name}</b>
            <br />
            {d.status}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}