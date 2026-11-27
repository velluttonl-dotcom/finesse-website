# Finesse Media Production website

Static [Astro](https://astro.build) rebuild of the old finesseproduction.hu WordPress/Elementor site.
No WordPress, PHP or database: the pages are plain Astro files and the build output is static HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the static site to dist/
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/pages/*.astro` | One file per page: the markup, then a `<style>` block with that page's colours, spacing and type sizes |
| `src/layouts/Layout.astro` | `<head>`, header, footer |
| `src/layouts/global.css` | Base styles and the section / column / widget layout classes the pages use |
| `src/components/` | Header and menu, gallery with lightbox, carousel, testimonials, contact form, icons, images |
| `src/lib/site.ts` | Phone, email, social links, menu items, contact form endpoint |
| `src/assets/uploads/` | Original images (optimised to WebP at build time) |
| `public/video/` | Hero video |

Pages: `/`, `/photography/`, `/video-production/`, `/social-media-management/`, `/our-work/`,
`/about/`, `/contact/`, `/privacy-policy/`, `/adatvedelmi-nyilatkozat/`.

## Contact form

A static site has no server to send email. By default the form opens the visitor's mail app with
the message filled in, addressed to `site.email`. To receive submissions directly, create a form
endpoint (Formspree, Web3Forms, Basin, ...) and paste its URL into `formEndpoint` in `src/lib/site.ts`.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
In the repository go to **Settings → Pages → Source** and choose **GitHub Actions** (one time).
The workflow passes the Pages URL and sub-path to the build, so it works both as
`https://<user>.github.io/<repo>/` and on a custom domain.

Internal links and assets must go through `u()` / `<Img>` / `bg()` from `src/lib/site.ts` so they
keep working under the `/<repo>/` sub-path.

## Not carried over from WordPress

- Analytics, Tag Manager, HubSpot and the cookie banner
- The Complianz-generated cookie policy and terms pages (their text was generated at runtime and is not in the backup)
- The background video of the "How we work" section: it pointed at a template vendor's demo server and was never part of the site's own files, so its still image is used instead
