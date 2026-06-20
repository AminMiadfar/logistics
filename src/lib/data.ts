export type Driver = {
  name: string;
  status: string;
  lat: number;
  lng: number;
  targetLat: number;
  targetLng: number;
};

export const drivers = [
  {
    name: "Ali",
    status: "moving",
    lat: 41.9,
    lng: 12.5,
    targetLat: 41.91,
    targetLng: 12.55,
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
    targetLat: 41.94,
    targetLng: 12.58,
  },
];


export const kpis = {
  activeShipments: 128,
  delayed: 7,
  atRisk: 3,
};

export const ships = [
  {
    name: "MSC Aurora",
    location: "Mediterranean Sea",
    status: "Sailing",
    eta: "2 days",
    destination: "Port of Genoa",
  },
  {
    name: "Evergreen Ocean",
    location: "Port of Shanghai",
    status: "Docked",
    eta: "Loading",
    destination: "Genoa",
  },
  {
    name: "Maersk Horizon",
    location: "Atlantic Ocean",
    status: "Delayed",
    eta: "5 days",
    destination: "Naples",
  },
];


export const shipments = [
  {
    id: "SHP-001",
    origin: "Milan",
    destination: "Rome",
    status: "In Transit",
    eta: "2 days",
  },
  {
    id: "SHP-002",
    origin: "Naples",
    destination: "Turin",
    status: "Delayed",
    eta: "4 days",
  },
];