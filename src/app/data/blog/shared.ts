// Shared by the article files: prices read from the price list (data/vehicles.tsx), the airport's place for the
// structured data, and the short "Why choose Kokolimo" section.

import type { BlogSection } from "./types";
import { vehicles } from "../vehicles";

export const euro = (n: number) => `€${n.toLocaleString("en-GB")}`;

const car = (carId: string) => vehicles.find((v) => v.id === carId)!;

export const carPrice = (carId: string, cityId: string, kind: "transfer" | "hourly" | "fullDay" = "transfer") =>
  euro(car(carId).prices[cityId][kind]);

/** The hourly price of a car for a number of hours, "€360" for four hours in an E-Class. */
export const hoursPrice = (carId: string, hours: number) => euro(car(carId).prices.nice.hourly * hours);

/** "an E-Class costs €150, a V-Class €180, an S-Class €220 and a Maybach €450" for one town. */
export const fourCars = (cityId: string) =>
  `an E-Class costs ${carPrice("mercedes-e", cityId)}, a V-Class ${carPrice("mercedes-v", cityId)}, an S-Class ${carPrice("mercedes-s", cityId)} and a Maybach ${carPrice("mercedes-maybach", cityId)}`;

export const NICE_AIRPORT = { name: "Nice Côte d'Azur Airport", latitude: 43.6653, longitude: 7.2153 };

/** The short "Why choose Kokolimo" section placed first in an article, for the trip it names. */
export const whyKokolimo = (trip: string): BlogSection => ({
  id: "why-kokolimo",
  title: `Why choose Kokolimo for your ${trip}`,
  paragraphs: ["We are a chauffeur company based in Nice, and we have been driving visitors along the Riviera since 2018. You can book us day and night."],
  bullets: [
    "Your price is fixed, and we confirm it in writing before you book.",
    "We track your flight, and your driver waits in arrivals with a name sign.",
    "The first hour of waiting is included, even if your flight is late.",
    `All our cars are Mercedes, and our V-Class takes up to ${car("mercedes-v").passengers} people.`,
    "In December 2026, we are rated 5.0 on Google from 31 reviews and 4.8 on Tripadvisor from 165 reviews.",
  ],
});
