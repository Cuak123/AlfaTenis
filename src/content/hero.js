// @ts-check

/**
 * Hero copy and artwork.
 *
 * Photo: from the client's tournament batch, 2026-11-19
 * (assets-source/inbox/torneos-alumnos/6e89e875…jpg, 3024x4032). A single
 * adult player mid-forehand with the ball in the air — the subject sits at
 * 31–48% of the width, which is why the copy went to the right and the
 * gradient with it. No minors, no FAP crest, no third-party brand mark.
 * (The windscreen carries faint "FUERZA AÉREA DEL PERÚ" lettering. That is the
 * venue's own name, which the client prints on its tournament flyers; it is
 * the crest that the brief rules out, not the name.)
 *
 * Cropped 3024x1701 at y=1150 for 16:9, then 1800px wide at WebP q78 — never
 * upscaled, asserted at conversion. q78 rather than the usual 85 because this
 * is the LCP element and the clay texture is noisy: 85 cost 321 KB for no
 * visible gain, 78 costs 229 KB.
 *
 * This replaces a 950x714 crop that upscaled on any wide desktop — the TODO
 * that asked for a ≥2000px landscape source is now closed.
 *
 * Copy note: `subcopy` is a shortened form of `brand.tagline` — same facts,
 * fewer words, and it no longer repeats "Lima" straight after the eyebrow.
 * No claim here goes beyond the confirmed tagline.
 */
export const hero = {
  eyebrow: 'Academia de alto rendimiento · Lima',
  headline: 'Domina la cancha.',
  headlineAccent: 'Tu evolución empieza aquí.',
  subcopy:
    'Formamos jugadores desde los 3 años, de principiantes a competitivos, con entrenadores de circuito nacional.',
  ctaLabel: 'Agenda tu clase de prueba',
  /**
   * The price goes HERE and not on the button. The button is the moment of the
   * click; a figure on it adds friction exactly where it costs most. Directly
   * under it, the same figure is information rather than an obstacle — and it
   * has to be on the page at all, because a charge first mentioned inside the
   * WhatsApp chat both defeats the filter it exists for and ambushes the
   * visitor. The old note here said "Te respondemos por WhatsApp", which the
   * green button already implies.
   */
  ctaNote: 'S/ 20 que se descuentan de tu primer paquete.',
  image: {
    src: '/images/hero-grupo.webp',
    width: 1800,
    height: 1012,
    alt: 'Ocho jugadores adultos de Alfa Tenis posan juntos en la cancha de arcilla al atardecer.',
    /**
     * ── Why this photo ─────────────────────────────────────────────────────
     * The previous hero, a player mid-forehand, was WITHDRAWN BY THE CLIENT on
     * 2026-12-01 and must not come back. Its files are deleted from
     * `public/images/`; `public/` is published verbatim, so leaving them would
     * have kept it reachable by URL.
     *
     * All 131 photos in ~/alfa-tenis-fotos were reviewed for a replacement.
     * The 26 landscape frames are every one of them posed group lines, prize
     * hand-overs or shots of trophies; of the 95 portraits only three looked
     * like action and all three are distant with a cluttered background. The
     * batch contains no second close action photo. Marco chose this group
     * frame as the interim.
     *
     * Be honest about what it is: eight adults standing still. It does not
     * say "tennis" the way the withdrawn one did, and both crops are built to
     * limit that rather than fix it. **Ask the client for a proper action
     * photo** — landscape, subject to one side, clean backdrop (the green
     * windscreen works), nothing shot against the sky.
     *
     * ── The crops ──────────────────────────────────────────────────────────
     * Desktop takes a 3400x1912 window from y=1000 of the 4032x3024 original,
     * which drops the apartment block out of frame and makes the group big
     * enough to read. The right-to-left gradient then covers the last five
     * players, so a desktop visitor sees two or three of the eight.
     *
     * The phone file solves a harder problem: in the original the group spans
     * 36%-85% of the height, which is exactly where the copy sits. The window
     * starts at y=950 so the heads land at 7% and the faces clear the
     * headline; everything below the chest is behind the text on purpose.
     *
     * Art direction, so it needs <picture> + media, not srcset/sizes: the two
     * files have different aspect ratios and srcset is only allowed to choose
     * between renditions of the SAME crop.
     */
    phone: {
      src: '/images/hero-grupo-phone.webp',
      width: 620,
      height: 1120,
      /** Matches Tailwind's `sm` breakpoint: below it, use this file. */
      media: '(max-width: 639px)',
    },
  },
};
