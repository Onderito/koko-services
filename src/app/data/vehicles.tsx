import { Vehicle, City, VehiclePrice } from "../types/vehicle";

export const cities: City[] = [
  { id: "nice", name: "Nice city", displayName: "Nice City" },
  { id: "antibes", name: "Antibes/Juan", displayName: "Antibes/Juan" },
  { id: "cannes", name: "Cannes", displayName: "Cannes" },
  { id: "monaco", name: "Monaco /Cap d'Ail", displayName: "Monaco/Cap d'Ail" },
  { id: "st-tropez", name: "St Tropez", displayName: "Saint-Tropez" },
];

// Prix pour Class E
const classEPrices: Record<string, VehiclePrice> = {
  nice: { transfer: 90, hourly: 90, fullDay: 750 },
  antibes: { transfer: 120, hourly: 90, fullDay: 750 },
  cannes: { transfer: 150, hourly: 90, fullDay: 750 },
  monaco: { transfer: 150, hourly: 90, fullDay: 750 },
  "st-tropez": { transfer: 400, hourly: 90, fullDay: 750 },
};

// Prix pour Class V
const classVPrices: Record<string, VehiclePrice> = {
  nice: { transfer: 110, hourly: 110, fullDay: 880 },
  antibes: { transfer: 150, hourly: 110, fullDay: 880 },
  cannes: { transfer: 180, hourly: 110, fullDay: 880 },
  monaco: { transfer: 180, hourly: 110, fullDay: 880 },
  "st-tropez": { transfer: 500, hourly: 110, fullDay: 880 },
};

// Prix pour Class S
const classSPrices: Record<string, VehiclePrice> = {
  nice: { transfer: 150, hourly: 130, fullDay: 1040 },
  antibes: { transfer: 190, hourly: 130, fullDay: 1040 },
  cannes: { transfer: 220, hourly: 130, fullDay: 1040 },
  monaco: { transfer: 220, hourly: 130, fullDay: 1040 },
  "st-tropez": { transfer: 600, hourly: 130, fullDay: 1040 },
};

// Prix pour Maybach
const maybachPrices: Record<string, VehiclePrice> = {
  nice: { transfer: 300, hourly: 300, fullDay: 2400 },
  antibes: { transfer: 350, hourly: 300, fullDay: 2400 },
  cannes: { transfer: 450, hourly: 300, fullDay: 2400 },
  monaco: { transfer: 450, hourly: 300, fullDay: 2400 },
  "st-tropez": { transfer: 850, hourly: 300, fullDay: 2400 },
};

// Starting prices of routes outside the table above, as their pages state them: one way from Nice Airport. A price
// without a vehicle is the route's lowest starting price.
export const routeStartingPrices: Record<string, { area: string; prices: { vehicleId?: string; transfer: number }[] }> = {
  eze: { area: "Èze", prices: [{ transfer: 110 }] },
  "cap-ferrat": {
    area: "Saint-Jean-Cap-Ferrat",
    prices: [
      { vehicleId: "mercedes-e", transfer: 110 },
      { vehicleId: "mercedes-v", transfer: 140 },
    ],
  },
  sanremo: {
    area: "Sanremo",
    prices: [
      { vehicleId: "mercedes-e", transfer: 220 },
      { vehicleId: "mercedes-v", transfer: 260 },
      { vehicleId: "mercedes-s", transfer: 300 },
      { vehicleId: "mercedes-maybach", transfer: 550 },
    ],
  },
  "isola-2000": { area: "Isola 2000", prices: [{ transfer: 350 }] },
};

export const vehicles: Vehicle[] = [
  {
    id: "mercedes-e",
    name: "Mercedes E-Class",
    passengers: 3,
    image: "/assets/images/cars/class-e/class-e-pricing.webp",
    prices: classEPrices,
  },
  {
    id: "mercedes-v",
    name: "Mercedes V-Class",
    passengers: 7,
    image: "/assets/images/cars/class-v/class-v-pricing.webp",
    prices: classVPrices,
  },
  {
    id: "mercedes-s",
    name: "Mercedes S-Class",
    passengers: 3,
    image: "/assets/images/cars/class-s/class-s-pricing.webp",
    prices: classSPrices,
  },
  {
    id: "mercedes-maybach",
    name: "Mercedes Maybach",
    passengers: 3,
    image: "/assets/images/cars/maybach/maybach-pricing.webp",
    prices: maybachPrices,
  },
];

// The lowest prices across the fleet: one way from Nice Airport to an area of the table, by the hour, and for a day.
export const startingPrices = {
  transfer: (cityId: string) => Math.min(...vehicles.map((v) => v.prices[cityId].transfer)),
  hourly: Math.min(...vehicles.flatMap((v) => Object.values(v.prices).map((p) => p.hourly))),
  fullDay: Math.min(...vehicles.flatMap((v) => Object.values(v.prices).map((p) => p.fullDay))),
};
