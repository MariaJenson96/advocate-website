/**
 * Gallery images. Captions and alt text must describe each picture accurately —
 * do not label someone as the advocate unless it is them.
 * Keep `width`/`height` matching the real image to avoid layout shift.
 *
 * Note: photography inside courtrooms is generally not permitted.
 * Use chamber, office, court-complex exterior or event photographs.
 */
export interface GalleryImage {
  src: string
  alt: string
  caption: string
  category: string
  width: number
  height: number
}

export const gallery: GalleryImage[] = [
  { src: '/images/sekin-shiju-portrait.webp', alt: 'Portrait of Adv. Sekin Shiju', caption: 'Adv. Sekin Shiju', category: 'Portrait', width: 1000, height: 1310 },
  { src: '/images/gallery/youtube-channel.webp', alt: 'Sekin Shiju YouTube channel badge', caption: 'Legal awareness on YouTube', category: 'Media', width: 1000, height: 1000 },
  // Images below come from the advocate character sheet (assets-src/brand/advocate-character-sheet.jpg)
  { src: '/images/character/portrait.webp', alt: 'An advocate in robes and bands, arms folded, in a law library', caption: 'In chambers', category: 'Practice', width: 880, height: 1680 },
  { src: '/images/character/in-court.webp', alt: 'An advocate in court reviewing case papers', caption: 'In court', category: 'Practice', width: 640, height: 656 },
  { src: '/images/character/at-desk.webp', alt: 'An advocate writing notes at a desk with law books', caption: 'Drafting & preparation', category: 'Practice', width: 544, height: 656 },
  { src: '/images/character/reading.webp', alt: 'An advocate reading a volume on BNS, CPC, Evidence and the Constitution', caption: 'Legal research', category: 'Research', width: 536, height: 660 },
  { src: '/images/character/full-length.webp', alt: 'An advocate standing in a full-length black gown and white bands', caption: 'In advocate’s robes', category: 'Profession', width: 352, height: 948 },
  { src: '/images/character/explaining.webp', alt: 'An advocate explaining a point during a consultation', caption: 'Explaining the law', category: 'Clients', width: 298, height: 376 },
]
