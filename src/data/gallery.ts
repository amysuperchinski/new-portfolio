/**
 * "Life beyond the screen" gallery (About page).
 *
 * HOW TO ADD PHOTOS
 * 1. Export each photo as WebP, about 1600px on its longest side (quality ~82), with EXIF/location removed.
 * 2. Put it in public/images/about/gallery/<category>/, e.g. public/images/about/gallery/art/blue-study.webp
 * 3. Add an entry to that category's `images` below, with the file's real pixel width and height
 *    (they keep the layout from jumping and preserve the photo's own proportions):
 *      { src: '/images/about/gallery/art/blue-study.webp', width: 1600, height: 2000,
 *        alt: 'Abstract painting in deep blues with a single ochre stroke.', caption: 'Blue study', year: '2025' }
 * 4. That's it. The first photo in a category is the large lead image, the next two sit beside it,
 *    and the rest flow underneath.
 *
 * WHAT VISITORS SEE
 * - No photos anywhere: the section shows its short text version (aboutLife.fallback in about.ts).
 * - Categories without photos are hidden. With one category, there are no category buttons.
 * - Files that don't exist are skipped at build time, so a typo never shows a broken image.
 *
 * Only add photos that are meant for this gallery. The camera portrait stays the only photo of Amy on the page.
 */

export interface GalleryImage {
  src: string; // path inside /public, starting with /images/about/gallery/
  width: number; // real pixel size
  height: number;
  alt: string; // what's in the photo, for people who can't see it
  caption?: string;
  location?: string;
  year?: string;
  aspect?: string; // optional preferred ratio, e.g. '4 / 5' (otherwise the photo's own ratio is used)
}

export interface GalleryCategory {
  id: string; // used in the page's HTML ids; letters and dashes only
  label: string;
  intro: string;
  images: GalleryImage[];
}

export const galleryCategories: GalleryCategory[] = [
  {
    id: 'art',
    label: 'Art',
    intro: 'Sometimes I like to make something without a brief, a deadline or an undo button.',
    images: [],
  },
  {
    id: 'live-music',
    label: 'Live music',
    intro: 'One of my favourite places to be is somewhere in a crowd, listening to a band I love.',
    images: [],
  },
  {
    id: 'places',
    label: 'Places',
    intro: 'A few places I’ve been lucky enough to explore, including a city I’ve called home twice.',
    images: [],
  },
  {
    id: 'my-cat',
    label: 'My cat',
    intro: 'My favourite coworker. Occasionally helpful, frequently asleep and always involved.',
    images: [],
  },
];
