import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** Deploy base without a trailing slash ("" locally, "/<repo>" on a GitHub project site). */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the deploy base. Use for every internal link and public asset. */
export const u = (path: string) => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;

/** Same as `u`, for root-relative links inside rich-text HTML. */
export const rich = (html: string) => html.replaceAll('href="/', `href="${BASE}/`);

const files = import.meta.glob<ImageMetadata>('../assets/uploads/**/*.{jpg,jpeg,png,svg,webp}', {
  eager: true,
  import: 'default',
});

/** Look up an image in src/assets/uploads by its path, e.g. "2021/04/beauty3.jpg". */
export function asset(rel: string): ImageMetadata {
  const hit = files[`../assets/uploads/${rel}`];
  if (!hit) throw new Error(`Missing image: src/assets/uploads/${rel}`);
  return hit;
}

/** Optimised URL for an image used as a CSS background or a lightbox target. */
export async function bg(rel: string, width = 1920): Promise<string> {
  const src = asset(rel);
  if (src.format === 'svg') return src.src;
  return (await getImage({ src, width: Math.min(width, src.width), format: 'webp' })).src;
}

export const site = {
  name: 'Finesse Media Production',
  tagline: 'Media Production, Social Media Management',
  phone: '+36 70 364 1290',
  phoneHref: 'tel:+36703641290',
  email: 'info@finesseproduction.hu',
  /**
   * Where the contact form posts to. A static site has no server, so leave this
   * empty to open the visitor's mail app with the message pre-filled, or paste a
   * form endpoint (Formspree, Web3Forms, Basin...) to receive submissions directly.
   */
  formEndpoint: '',
  social: [
    { label: 'YouTube', icon: 'fab fa-youtube', href: 'https://www.youtube.com/channel/UCTZ0-ZhG2HYqKDKFYP-XKpQ' },
    { label: 'Facebook', icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/FinesseMediaProduction' },
    { label: 'Instagram', icon: 'fab fa-instagram', href: 'https://www.instagram.com/finessemediaproduction' },
    { label: 'LinkedIn', icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/company/finessemediaproduction' },
  ],
};

export const services = [
  { label: 'Photography Services', href: '/photography/' },
  { label: 'Video Production Services', href: '/video-production/' },
  { label: 'Social Media Management', href: '/social-media-management/' },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', children: services },
  { label: 'Our Work', href: '/our-work/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'About', href: '/about/' },
];
