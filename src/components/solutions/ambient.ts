import type { CSSProperties } from "react";

/*
 * Ambient copy of a hero image: the same artwork, heavily blurred and stretched across the full
 * screen width behind the sharp (framed) artwork, so its colours reach both edges on wide screens.
 * Inline styles, so they apply even before a stylesheet change has been picked up.
 */
export const ambientFrame: CSSProperties = {
  maskImage: "linear-gradient(180deg, #000 65%, transparent)",
  /* Fades in together with the sharp artwork, so the blur never shows on its own while loading */
  animation: "hero-art-in 1.4s var(--ease-out) both",
  WebkitMaskImage: "linear-gradient(180deg, #000 65%, transparent)",
};

export const ambientImage: CSSProperties = {
  filter: "blur(4.5rem) saturate(1.15)",
  transform: "scale(1.15)",
};

/** Section-level fade at the bottom of an edge plate. */
export const plateFade: CSSProperties = {
  maskImage: "linear-gradient(180deg, #000 70%, transparent)",
  WebkitMaskImage: "linear-gradient(180deg, #000 70%, transparent)",
  animation: "hero-art-in 1.4s var(--ease-out) both",
};

/*
 * Edge plate (scripts/hero-art/build-edge-plates.py): a soft colour field built only from a hero
 * image's top and side edges, 3x the image in each direction. Put it in a box 300% the size of the
 * image's own box, offset by -100% both ways; with the same fit ("cover" for object-cover,
 * "contain" for object-contain) and right alignment, its middle third lines up exactly with the
 * image, and the outer parts carry the edge colours to the full width of the screen.
 */
export function edgePlate(src: string, fit: "cover" | "contain"): CSSProperties {
  return {
    backgroundImage: `url("${src.replace(/\.(webp|png|jpe?g)$/i, "-plate.webp")}")`,
    backgroundSize: fit,
    backgroundPosition: "66.667% 50%",
    backgroundRepeat: "no-repeat",
  };
}

/*
 * Soft brand shade on the left of a hero, so wide screens carry a little colour on both sides
 * (the artwork and its colours sit on the right). Deliberately much lighter than the right side.
 * Sizes are % of the hero, so it grows with the screen.
 */
export const leftShade: CSSProperties = {
  background:
    "radial-gradient(48% 70% at 0% 32%, color-mix(in oklab, var(--accent-from) 12%, transparent), transparent 72%)," +
    "radial-gradient(38% 55% at 6% 92%, color-mix(in oklab, var(--accent-to) 9%, transparent), transparent 70%)",
};
