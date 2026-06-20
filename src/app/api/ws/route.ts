import { NextRequest } from "next/server";

let clients: any[] = [];

let drivers = [
  {
    name: "Ali",
    status: "moving",
    lat: 41.9028,
    lng: 12.4964,
    targetLat: 41.91,
    targetLng: 12.50,
  },
  {
    name: "John",
    status: "stopped",
    lat: 41.88,
    lng: 12.48,
    targetLat: 41.88,
    targetLng: 12.48,
  },
  {
    name: "Sara",
    status: "delivering",
    lat: 41.92,
    lng: 12.52,
    targetLat: 41.90,
    targetLng: 12.55,
  },
];

function randomStatus() {
  const statuses = ["moving", "stopped", "delivering"];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

// هر 3 ثانیه دیتا تغییر می‌کنه
setInterval(() => {
  drivers = drivers.map((d) => ({
    ...d,
    status: randomStatus(),
  }));

  // broadcast به همه client ها
  clients.forEach((c) => {
    c.write(`data: ${JSON.stringify(drivers)}\n\n`);
  });
}, 3000);

export async function GET(req: NextRequest) {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();

      clients.push({
        write: (data: string) => {
          controller.enqueue(encoder.encode(data));
        },
      });

      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify(drivers)}\n\n`)
      );
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}