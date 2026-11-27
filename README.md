# Finesse Media Production website

Static [Astro](https://astro.build) rebuild of the old WordPress/Elementor site.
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
| `src/lib/site.ts` | Phone numbers, email, social links, menu items, contact form endpoint |
| `src/data/portfolio.ts` | The photo portfolio: which photos are shown and which category each is in |
| `src/assets/uploads/` | Original images (optimised to WebP at build time) |
| `public/video/` | Hero video |

Pages: `/`, `/photography/`, `/video-production/`, `/social-media-management/`, `/our-work/`,
`/about/`, `/contact/`, `/privacy-policy/`, `/adatvedelmi-nyilatkozat/`.

## Contact form

A static site has no server to send email, so the form posts each message to
[FormSubmit](https://formsubmit.co), which forwards it to the address at the end of `formEndpoint`
in `src/lib/site.ts`. FormSubmit emails that address an "activate" link the first time the form
is used; nothing is delivered until it is clicked. After publishing, send yourself one message
through the live form to confirm it arrives.

To use another service (Formspree, Web3Forms, Basin, ...) paste its endpoint into `formEndpoint`.
With `formEndpoint` empty the form opens the visitor's mail app with the message filled in instead.

## Photo portfolio

`src/data/portfolio.ts` lists the photos of the Photography and Our Work galleries by category.
Move a line to change a photo's category, delete it to remove the photo. The galleries show 24
photos at a time with a "Show more" button.

## Deploying to GitHub Pages

The site is served from the `gh-pages` branch. After committing and pushing changes to `main`,
publish them with:

```bash
npm run deploy
```

That builds the site for `https://<owner>.github.io/<repo>/` and replaces the `gh-pages` branch
with the result (`scripts/deploy.sh`).

To serve the site on its own domain, point the domain's DNS at GitHub Pages first, then add a
file named `CNAME` at the top of the project containing just the domain, commit it and run
`npm run deploy` again: the site is then built for `https://<domain>/`.

To publish automatically on every push instead, the GitHub sign-in needs permission to upload
workflow files (`gh auth refresh -h github.com -s workflow`). Then move
`scripts/github-pages-workflow.yml` to `.github/workflows/deploy.yml`, push, and set
**Settings → Pages → Source** to **GitHub Actions**.

Internal links and assets must go through `u()` / `<Img>` / `bg()` from `src/lib/site.ts` so they
keep working under the `/<repo>/` sub-path.

## Not carried over from WordPress

- Analytics, Tag Manager, HubSpot and the cookie banner
- The Complianz-generated cookie policy and terms pages (their text was generated at runtime and is not in the backup)
- The background video of the "How we work" section: it pointed at a template vendor's demo server and was never part of the site's own files, so its still image is used instead
