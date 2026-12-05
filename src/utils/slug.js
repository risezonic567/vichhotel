import { ourHotelsData } from "../data/hospitalityData.js";
import { destinationsData } from "../data/destinationsData.js";

export const toSlug = (value = "") =>
  value
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function getDestinations() {
  const grouped = new Map();

  ourHotelsData.forEach((hotel) => {
    const name = hotel.destination?.trim();
    if (!name) return;

    const key = name.toLocaleLowerCase();
    if (!grouped.has(key)) grouped.set(key, { name, slug: toSlug(name), hotels: [] });
    grouped.get(key).hotels.push(hotel);
  });

  return [...grouped.values()].map((destination) => ({
    ...destination,
    hotelCount: destination.hotels.length,
    ...destinationsData[destination.slug],
  }));
}
