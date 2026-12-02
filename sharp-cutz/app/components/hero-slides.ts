export const heroSlides = [
  { src: "/images/hero-barbershop-20261128.jpg", alt: "A Nigerian barber giving a fade in the barbershop", label: "Fades" },
  { src: "/images/slideshow-lineup-20261201.jpg", alt: "A Nigerian barber refining a client's clean hairline", label: "Clean line-ups" },
  { src: "/images/slideshow-kids-20261201.jpg", alt: "A smiling Nigerian boy having his hair cut", label: "Kids' cuts" },
  { src: "/images/slideshow-home-20261201.jpg", alt: "A barber cutting a client's hair on a home veranda", label: "Home service" },
  { src: "/images/slideshow-finish-20261201.jpg", alt: "A client admiring his fresh haircut in a mirror", label: "Fresh finishes" },
] as const;

export function advanceHeroSlide(index: number, direction: number) {
  return ((index + direction) % heroSlides.length + heroSlides.length) % heroSlides.length;
}

export function heroSwipeDirection(deltaX: number, deltaY: number) {
  if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return 0;
  return deltaX < 0 ? 1 : -1;
}