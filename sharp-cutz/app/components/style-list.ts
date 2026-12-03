import type { BookingPreset } from "./booking/BookingModal";

export type StyleItem = {
  name: string;
  text: string;
  src: string;
  alt: string;
  preset: NonNullable<BookingPreset>;
};

export const styles: StyleItem[] = [
  {
    name: "Wave cut",
    text: "Deep 360 waves brushed in daily. Start with a low cut and keep your brush close.",
    src: "/images/gallery-wave-20261203.jpg",
    alt: "A barber dusting off a client's fresh low cut with a brush",
    preset: { service: "Shop cut", style: "Wave cut" },
  },
  {
    name: "Afro",
    text: "Full, rounded and shaped clean around the edges. Pick your height and we keep it even.",
    src: "/images/gallery-afro-20261203.jpg",
    alt: "A barber trimming a full afro with scissors and a comb",
    preset: { service: "Shop cut", style: "Afro" },
  },
  {
    name: "Fade",
    text: "Skin fade, low fade or taper — blended smooth from skin to top, sharp on the line.",
    src: "/images/gallery-fade-20261203.jpg",
    alt: "Close-up of a barber using a razor on a precise skin fade",
    preset: { service: "Shop cut", style: "Fade" },
  },
  {
    name: "Lineup",
    text: "Crisp hairline and beard edges squared up with the trimmer for that fresh look.",
    src: "/images/gallery-lineup-20261203.jpg",
    alt: "A barber edging a clean hairline with an electric trimmer",
    preset: { service: "Shop cut", style: "Lineup" },
  },
  {
    name: "Kids' cut",
    text: "Gentle, quick cuts for boys of any age. Weekday afternoons are the fastest.",
    src: "/images/gallery-kids-20261203.jpg",
    alt: "A young boy happily getting a haircut in the barber chair",
    preset: { service: "Kids' cut", style: "Kids' cut" },
  },
  {
    name: "Home service",
    text: "Any of these styles at your gate — we bring the full kit to your compound.",
    src: "/images/gallery-home-20261203.jpg",
    alt: "A barber touching up a client's hairstyle during a home visit",
    preset: { service: "Home service", style: "Home service" },
  },
];
