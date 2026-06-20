import { drivers } from "@/lib/data";

export function getDrivers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(drivers);
    }, 800); // شبیه API delay
  });
}

