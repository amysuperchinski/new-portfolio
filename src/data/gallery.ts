/**
 * "Life beyond the screen" gallery (About page).
 *
 * HOW TO ADD OR CHANGE PHOTOS
 * 1. Export each photo twice as WebP, with no location data:
 *      <name>.webp      about 1600px on its longest side (opened in the large view)
 *      <name>-800.webp  800px wide (shown on the page)
 * 2. Put both in public/images/about/gallery/<category>/
 * 3. List the photo below with its real sizes and a description of what's in it.
 * Layout: the FIRST photo of a category is the large featured one; the next two sit stacked beside it.
 * Places (six photos) uses its own mosaic, set in about.css (.gallery-photos--places).
 * `position` sets which part of a photo stays in view when it's cropped to fit its space.
 * Missing files are skipped at build time, so a typo never shows a broken image.
 */

export interface GalleryImage {
  src: string; // large version
  srcSmall: string; // 800px version shown on the page
  width: number; // real pixel size of the large version
  height: number;
  alt: string;
  location?: string; // shown small under the photo
  position?: string; // object-position: the part of the photo to keep in view, e.g. '50% 30%' (the large view always shows the full photo)
}

export interface GalleryCategory {
  id: string; // letters and dashes only
  label: string; // shown in the category navigation
  icon?: 'cat';
  intro?: string;
  // Optional heading block (used by "Meet Junior")
  heading?: string;
  subtitle?: { role: string; details: string };
  description?: string;
  images: GalleryImage[];
}

const g = (cat: string, name: string, w: number, h: number, alt: string, extra: Partial<GalleryImage> = {}): GalleryImage => ({
  src: `/images/about/gallery/${cat}/${name}.webp`,
  srcSmall: `/images/about/gallery/${cat}/${name}-800.webp`,
  width: w, height: h, alt, ...extra,
});

export const galleryCategories: GalleryCategory[] = [
  {
    id: 'art',
    label: 'Art',
    intro: 'Sometimes I like to make something without a brief, a deadline or an undo button.',
    images: [
      g('art', 'pink-canvas', 1600, 1600, 'A finished abstract painting in soft pink with bold black shapes and drips, leaning against a wall.', { position: '50% 50%' }),
      g('art', 'pink-details', 1200, 1600, 'Close-up of a painting in progress, with splashes of pink, black, white and gold.', { position: '50% 45%' }),
      g('art', 'blue-canvas', 1200, 1600, 'An abstract painting in progress, with pours of bright blue, lilac, white and black.', { position: '50% 40%' }),
    ],
  },
  {
    id: 'live-music',
    label: 'Live music',
    intro: 'One of my favourite places to be is somewhere in a crowd, listening to a band I love.',
    images: [
      g('music', 'linkin-park', 1200, 1600, 'Amy looking back over her shoulder in the crowd at a Linkin Park concert.', { position: '50% 60%' }),
      g('music', 'acoustic-show', 1207, 1600, 'A smiling performer playing an acoustic guitar on a dark stage.', { position: '50% 30%' }),
      g('music', 'stadium', 1200, 1600, 'A stadium concert at night, with the singer on a giant screen beside the lit-up stage.', { position: '50% 55%' }),
    ],
  },
  {
    id: 'places',
    label: 'Places',
    intro: 'A few places I’ve been lucky enough to explore, including a city I’ve called home twice.',
    images: [
      g('places', 'vatican-sunset', 1067, 1600, 'St Peter’s Basilica and an obelisk silhouetted against a pink sunset sky.', { location: 'Vatican City', position: '50% 50%' }),
      g('places', 'london-autumn', 1067, 1600, 'A white London terrace on a bright autumn day, framed by yellow leaves.', { location: 'London', position: '50% 45%' }),
      g('places', 'london-rooftops', 1067, 1600, 'London rooftops and a church spire under a pale sky.', { location: 'London', position: '50% 62%' }),
      g('places', 'rome-ceiling', 1067, 1600, 'An ornate painted and gilded ceiling covered in frescoes.', { location: 'Rome', position: '50% 35%' }),
      g('places', 'colosseum', 1067, 1600, 'The Colosseum’s arches glowing orange against a blue evening sky.', { location: 'Rome', position: '40% 50%' }),
      g('places', 'london-streets', 1200, 1600, 'A red telephone box on a London street corner, with a red bus passing.', { location: 'London', position: '60% 78%' }),
    ],
  },
  {
    id: 'junior',
    label: 'Meet Junior',
    icon: 'cat',
    heading: 'Meet Junior.',
    subtitle: { role: 'Junior Product Designer', details: 'Full-time · Remote' },
    description: 'My favourite coworker. Despite years of experience, Junior has shown very little interest in becoming a Senior.',
    images: [
      g('junior', 'junior-surprised', 900, 1600, 'Junior looking up at the camera with wide yellow eyes.', { position: '50% 30%' }),
      g('junior', 'junior-blanket', 1200, 1600, 'Junior wrapped in a grey blanket on the sofa, looking straight at the camera.', { position: '50% 35%' }),
      g('junior', 'junior-tongue', 1200, 1600, 'Junior, a fluffy black cat, mid-lick with the tip of the tongue out.', { position: '45% 38%' }),
    ],
  },
];
