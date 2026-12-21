// Demo photos for the homepage, until the API serves real product photos (Phase 3).
// Every photo is a whole photo from Pexels, never a cut-out, so the wall color stays (D-028).

export const photoLicence = {
  name: 'Pexels License',
  url: 'https://www.pexels.com/license/',
} as const;

/** Each photo is stored at two widths only, to stay inside Vercel's free image limit (D-028). */
export type PhotoSize = 'sm' | 'lg';

export interface DemoPhoto {
  /** The Pexels photo number, also the file name. */
  id: string;
  source: `https://www.pexels.com/photo/${string}/`;
  /** Size of the large file; the small file is 800 wide with the same shape. */
  width: number;
  height: number;
}

const smallWidth = 800;

const portrait = { width: 1600, height: 2400 };
const landscape = { width: 2560, height: 1707 };

const sizes: Record<string, { width: number; height: number }> = {
  '5775938': portrait,
  '5775941': portrait,
  '5776005': portrait,
  '7515716': portrait,
  '7515718': portrait,
  '7515720': portrait,
  '7515726': portrait,
  '7515728': portrait,
  '7515730': portrait,
  '8004295': portrait,
  '8004302': portrait,
  '8004306': portrait,
  '8004313': portrait,
  '8004315': landscape,
  '8004317': { width: 1600, height: 2235 },
  '8004318': portrait,
  '8004863': portrait,
  '8005066': landscape,
  '8422778': { width: 1600, height: 2397 },
  '8422780': { width: 1600, height: 2397 },
  '8422783': { width: 1600, height: 2397 },
  '8422784': { width: 1600, height: 2397 },
  '11034406': portrait,
  '11059415': portrait,
  '11059419': portrait,
  '11059420': portrait,
  '11059838': portrait,
  '11091439': landscape,
  '26524779': portrait,
  '26524781': portrait,
  '26524782': portrait,
  '26524783': portrait,
};

export const photos: Record<string, DemoPhoto> = Object.fromEntries(
  Object.entries(sizes).map(([id, size]) => [
    id,
    { id, source: `https://www.pexels.com/photo/${id}/`, ...size },
  ]),
);

export function photoSrc(id: string, size: PhotoSize): string {
  return `/demo/photos/${id}-${size}.webp`;
}

export function photoWidth(photo: DemoPhoto, size: PhotoSize): number {
  return size === 'sm' ? smallWidth : photo.width;
}

export function isLandscape(photo: DemoPhoto): boolean {
  return photo.width > photo.height;
}
