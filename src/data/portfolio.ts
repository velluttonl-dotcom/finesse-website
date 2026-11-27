// The photo portfolio shown on the Photography and Our Work pages.
//
// Each category lists its photos (paths inside src/assets/uploads). To move a photo to
// another category, move its line; to remove it from the galleries, delete its line.
// Files named portfolio/vn-NNN.jpg were added in 2026 from the Vivien Naomi portfolio
// (NNN is the photo's position there); the rest are the site's earlier photos.

/** Set to false to show only the 2026 portfolio photos. */
const SHOW_EARLIER_PHOTOS = true;

const byCategory: Record<string, string[]> = {
  Product: [
    '2021/04/termek_foto_4.jpg',
    '2021/04/termek_fotok_social-media.jpg',
    '2021/04/termek_foto_kisfilm.jpg',
    '2021/04/termek_fotozas_reklamfilm.jpg',
    '2021/04/termekfoto_layflat.jpg',
    '2021/04/termek_foto_e-commerce.jpg',
    '2021/04/reklamfilm_3.jpg',
    '2021/04/termek_fotozas_5.jpg',
    'portfolio/vn-006.jpg',
    'portfolio/vn-062.jpg',
    'portfolio/vn-101.jpg',
    'portfolio/vn-102.jpg',
    'portfolio/vn-103.jpg',
    'portfolio/vn-104.jpg',
    'portfolio/vn-105.jpg',
    'portfolio/vn-106.jpg',
  ],
  Branding: [
    '2021/04/brandingphotography.jpg',
    '2021/04/termek_fotozas.jpg',
    '2021/04/kampany_foto_2.jpg',
    '2021/04/reklamfilm3_1.jpg',
    '2021/04/kampany_fotozas.jpg',
    '2021/04/kampany_fotok.jpg',
    '2021/04/kampany_video.jpg',
    'portfolio/vn-063.jpg',
    'portfolio/vn-064.jpg',
    'portfolio/vn-065.jpg',
    'portfolio/vn-066.jpg',
    'portfolio/vn-099.jpg',
  ],
  LookBook: [
    'portfolio/vn-003.jpg',
    'portfolio/vn-004.jpg',
    'portfolio/vn-005.jpg',
    'portfolio/vn-071.jpg',
    'portfolio/vn-076.jpg',
    'portfolio/vn-077.jpg',
    'portfolio/vn-072.jpg',
    'portfolio/vn-074.jpg',
    'portfolio/vn-075.jpg',
    'portfolio/vn-073.jpg',
    'portfolio/vn-121.jpg',
    '2021/04/lookbook_fotozas.jpg',
    '2021/04/lookbook_fotozas_2.jpg',
    '2021/04/termek_foto_1.jpg',
    '2021/04/lookbook_termek_fotozas.jpg',
    '2021/04/lookbook_termek_2.jpg',
    '2021/04/termek_lookbook.jpg',
    '2021/04/lookbook_fotozas_kepek.jpg',
    'portfolio/vn-132.jpg',
    'portfolio/vn-133.jpg',
    'portfolio/vn-134.jpg',
    'portfolio/vn-136.jpg',
    'portfolio/vn-137.jpg',
    'portfolio/vn-123.jpg',
    'portfolio/vn-128.jpg',
    'portfolio/vn-130.jpg',
    'portfolio/vn-126.jpg',
    'portfolio/vn-127.jpg',
    'portfolio/vn-129.jpg',
    'portfolio/vn-131.jpg',
  ],
  Fashion: [
    'portfolio/vn-011.jpg',
    'portfolio/vn-012.jpg',
    'portfolio/vn-013.jpg',
    'portfolio/vn-014.jpg',
    'portfolio/vn-015.jpg',
    'portfolio/vn-016.jpg',
    'portfolio/vn-017.jpg',
    'portfolio/vn-018.jpg',
    'portfolio/vn-019.jpg',
    'portfolio/vn-020.jpg',
    'portfolio/vn-021.jpg',
    'portfolio/vn-022.jpg',
    'portfolio/vn-023.jpg',
    'portfolio/vn-024.jpg',
    'portfolio/vn-025.jpg',
    'portfolio/vn-027.jpg',
    'portfolio/vn-028.jpg',
    'portfolio/vn-029.jpg',
    'portfolio/vn-030.jpg',
    'portfolio/vn-031.jpg',
    'portfolio/vn-034.jpg',
    'portfolio/vn-036.jpg',
    'portfolio/vn-067.jpg',
    'portfolio/vn-068.jpg',
    'portfolio/vn-069.jpg',
    'portfolio/vn-070.jpg',
    'portfolio/vn-113.jpg',
    'portfolio/vn-114.jpg',
    'portfolio/vn-115.jpg',
    'portfolio/vn-057.jpg',
    'portfolio/vn-058.jpg',
    'portfolio/vn-060.jpg',
    'portfolio/vn-061.jpg',
    'portfolio/vn-007.jpg',
    'portfolio/vn-008.jpg',
    'portfolio/vn-009.jpg',
    'portfolio/vn-010.jpg',
    'portfolio/vn-037.jpg',
    'portfolio/vn-038.jpg',
    'portfolio/vn-039.jpg',
    'portfolio/vn-040.jpg',
    'portfolio/vn-041.jpg',
    'portfolio/vn-043.jpg',
    'portfolio/vn-048.jpg',
    'portfolio/vn-052.jpg',
    'portfolio/vn-100.jpg',
  ],
  Beauty: [
    'portfolio/vn-001.jpg',
    'portfolio/vn-059.jpg',
    'portfolio/vn-047.jpg',
    'portfolio/vn-049.jpg',
    'portfolio/vn-050.jpg',
    'portfolio/vn-051.jpg',
    'portfolio/vn-053.jpg',
    'portfolio/vn-054.jpg',
    'portfolio/vn-055.jpg',
    'portfolio/vn-026.jpg',
    'portfolio/vn-032.jpg',
    'portfolio/vn-033.jpg',
    'portfolio/vn-035.jpg',
    'portfolio/vn-044.jpg',
    'portfolio/vn-045.jpg',
    'portfolio/vn-046.jpg',
    'portfolio/vn-056.jpg',
    'portfolio/vn-107.jpg',
    'portfolio/vn-108.jpg',
    'portfolio/vn-109.jpg',
    'portfolio/vn-112.jpg',
    'portfolio/vn-118.jpg',
    'portfolio/vn-119.jpg',
    'portfolio/vn-120.jpg',
    '2021/04/beauty_photoshoot.jpg',
    '2021/03/beauty7-copy.png',
    '2021/04/beauty_fotozas.jpg',
    '2021/04/beauty_foto.jpg',
    '2021/04/beauty_3.jpg',
    '2021/04/ekszer_foto_3.jpg',
    'portfolio/vn-135.jpg',
    'portfolio/vn-138.jpg',
    'portfolio/vn-139.jpg',
    'portfolio/vn-140.jpg',
    'portfolio/vn-141.jpg',
  ],
  Corporate: [
    '2021/04/ipari_park_fotozas.jpg',
    '2021/04/ipari_park_dokumentumfilm.jpg',
    '2021/04/dron-felvetelek.jpg',
    '2021/04/bemutatkozo_video.jpg',
    '2021/04/reklam_film_keszites.jpg',
    '2021/04/ipari_park_video.jpg',
    '2021/04/image_film.jpg',
    '2021/04/dron_2.jpg',
    '2021/04/ceges_fotok_epulet.jpg',
  ],
  Architectural: [
    '2021/06/architectualphotography3.jpg',
    '2021/06/enteriorphotography3-scaled.jpg',
    '2021/06/enteriorphotography.jpg',
    '2021/06/enteriorphotography5-.jpg',
    '2021/06/enteriorphotography8.jpg',
    '2021/06/enteriorphotography4.jpg',
    '2021/06/architectualphotography.jpg',
    '2021/06/architectualphotography2.jpg',
    '2021/06/enteriorphotography6-.jpg',
    '2021/06/enteriorphotography7-copy.jpg',
  ],
  'Corporate Headshots': ['2021/04/uzleti_portre.jpg'],
};

export interface Photo {
  img: string;
  cat: string;
}

const shown = Object.entries(byCategory)
  .map(([cat, list]) => [cat, list.filter((img) => SHOW_EARLIER_PHOTOS || img.startsWith('portfolio/'))] as const)
  .filter(([, list]) => list.length > 0);

/** Filter buttons, in the order they are shown. */
export const photoCats = shown.map(([cat]) => cat);

/**
 * Every photo, ordered for the "All" view: each category is spread evenly through the
 * list so the first screens show a mix instead of one category after another.
 * Within a category the order above is kept.
 */
export const photos: Photo[] = shown
  .flatMap(([cat, list], c) => list.map((img, i) => ({ img, cat, at: (i + 0.5) / list.length + c * 1e-6 })))
  .sort((a, b) => a.at - b.at)
  .map(({ img, cat }) => ({ img, cat }));
