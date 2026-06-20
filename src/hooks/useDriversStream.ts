"use client";

import { useEffect, useState } from "react";

type Driver = {
  name: string;
  status: string;
  lat: number;
  lng: number;
  targetLat?: number;
  targetLng?: number;
};

export function useDriversStream() {
  const [drivers, setDrivers] = useState<Driver[]>([]);

  useEffect(() => {
    const eventSource = new EventSource("/api/ws");
    
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("🔥 RAW FROM SERVER:", data);
      setDrivers(data);
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return drivers;
}