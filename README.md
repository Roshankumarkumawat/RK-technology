# RK Technology

A Next.js website with 28 service pages, 72 solution pages, a portfolio, case studies, a blog and enquiry forms.

## Run locally

Use Node.js 22 or 24 and npm. Open a terminal in the extracted `rk-technology` folder.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

## Production build

```sh
npm run build
npm start
```

## Search indexing

Set `RK_SITE_URL` to your production origin, such as `https://your-domain.example`, before building and running the production server. The site uses this value for canonical URLs, the sitemap and the sitemap link in `robots.txt`.

After deployment, open `/sitemap.xml` on the live domain and submit it in Google Search Console. Catalog search results use `noindex`. Each numbered catalog page points to its own canonical URL.

## Enquiries

On Vercel, connect a private Vercel Blob store with the `RK_ENQUIRY_BLOB` environment variable prefix to use `RK_ENQUIRY_BLOB_STORE_ID` with OIDC. A private store using the default `BLOB_STORE_ID` or `BLOB_READ_WRITE_TOKEN` also works. Each submission is saved as a private JSON file under `enquiries/` in the store.

When running on a server with a writable filesystem, the app stores enquiries in `../work/rk-enquiries.ndjson`, relative to the project root. Set `RK_ENQUIRY_FILE` to use a different writable file.

## Project structure

- `app/` contains routes, styles and the enquiry API.
- `components/` contains the navigation, page layouts and forms.
- `lib/` contains the service, solution, portfolio and blog content.
- `public/assets/` contains the site's images.
