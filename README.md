# nextjs-wp-gallery: CS55.13 Assignment 14

Final version of my headless WordPress + Next.js app (continues
[nextjs-wp-artworks](https://github.com/data-aeternum/nextjs-wp-artworks)).
Three WordPress custom post types, each with its own Secure Custom Fields field
group, are served by three custom SQL queries and rendered as linked lists and
dynamically-routed detail pages.

## WordPress (Pantheon)

- Site: https://dev-full-stack-project-awesome.pantheonsite.io/
- Custom post types (registered in the child theme's `functions.php`) and their fields:
  - `artwork`: artist, year_created, medium, museum, description
  - `artist`: nationality, birth_year, death_year, movement
  - `museum`: city, country, year_established, collection_focus
- Three REST endpoints, each backed by its own `$wpdb` query that `INNER JOIN`s
  `wp_posts` with `wp_postmeta` and uses `WHERE p.post_type = '<type>'` (no "post" or "page" rows):
  - https://dev-full-stack-project-awesome.pantheonsite.io/wp-json/twentytwentyfive-child/v1/artworks
  - https://dev-full-stack-project-awesome.pantheonsite.io/wp-json/twentytwentyfive-child/v1/artists
  - https://dev-full-stack-project-awesome.pantheonsite.io/wp-json/twentytwentyfive-child/v1/museums
  (append `/<id>` for one post)
- Artwork images are WordPress featured images (public-domain scans from Wikimedia Commons); the artworks query adds two LEFT JOINs (`_thumbnail_id` -> `_wp_attached_file`) to return an `image_url`
- Child theme source: `wordpress/twentytwentyfive-child/`

## Next.js

- `lib/data.js`: the Node `got` module fetches each endpoint (`getAllIds`, `getSortedList`, `getData`, plus helpers that cross-link artworks, artists and museums)
- `pages/index.js`: three lists of linked titles, one per post type
- `pages/artworks`, `pages/artists`, `pages/museums`: an `index.js` list page and an `[id].js` detail page each
- Post content (HTML from the WordPress editor) is rendered with `dangerouslySetInnerHTML`
- **Incremental Static Regeneration:** every page's `getStaticProps` returns `revalidate: 60`, and `getStaticPaths` uses `fallback: 'blocking'`, so edits appear within a minute and new posts get pages on their first visit, without a redeploy
- Custom styling in `styles/global.css`: custom color palette, two Google Fonts (Playfair Display + Source Sans 3 via `next/font`), responsive grid that stacks on tablets and phones

```bash
npm install
npm run dev
```
