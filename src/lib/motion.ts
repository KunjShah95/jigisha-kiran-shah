/**
 * Canonical motion presets — the one place easing/spring values live.
 *
 * The site's live motion is CSS (`.reveal`, `.transition-ui`, `.hero-word`,
 * the cover skyline in index.css) plus the WAAPI page transition in PageTransition.tsx;
 * no animation library is installed. These presets mirror those values so
 * any future motion-library work uses the same system instead of inventing
 * easing per component. Values follow
 * the standard durations cheat sheet: controls 150–200ms ease-out, section
 * reveals 0.5–0.65s once, exits faster than entries, nothing the user
 * touches 50×/day animates at all.
 */
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
} as const;

export const spring = {
  snappy: { type: 'spring', stiffness: 400, damping: 30 },
  soft: { type: 'spring', stiffness: 120, damping: 18 },
  premium: { type: 'spring', stiffness: 100, damping: 15 },
  magnetic: { type: 'spring', stiffness: 150, damping: 25, mass: 0.3 },
  morph: { type: 'spring', stiffness: 260, damping: 40 },
} as const;

/** Section reveal: opacity + slight rise, once, 0.5s ease-out. */
export const reveal = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: ease.out },
} as const;

/** Hero headline: word-by-word blur-in (see `.hero-word` CSS equivalent). */
export const wordStagger = {
  hidden: { opacity: 0, filter: 'blur(10px)' },
  visible: { opacity: 1, filter: 'blur(0px)' },
  transition: (i: number) => ({ duration: 0.4, ease: ease.out, delay: i * 0.08 }),
} as const;
