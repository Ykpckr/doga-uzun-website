# Photo shoot shot list: Dyt. Doğa Uzun website

The site currently uses photos cropped from Instagram. They are phone shots and small
(420–1080 px), so they look soft on large and retina screens. One half-day shoot at the
clinic replaces all of them and is the single biggest step toward a premium look.

**Where:** her clinic in Ankara, in natural daylight (late morning; the lounge gets strong sun).
**Who:** a portrait or brand photographer. A half day is enough.
**Deliver:** full-resolution JPEGs, at least 2400 px on the long edge, colour-corrected,
**with no text, logos or filters** added.

## Wardrobe and styling

- Two or three outfits in solid, muted colours. Black, cream, olive or deep blue all suit the
  site's palette and her clinic. Avoid busy patterns and logos.
- Natural make-up and hair. No white coat needed; the brand is warm, not clinical.
- Props: a ceramic tea set (she bought teacups for clients), a notebook, seasonal produce
  from an Ankara market (pomegranate, quince or figs, depending on the month).

## Shots needed, mapped to the site

| # | Shot | Orientation | Where it goes | File to replace |
|---|---|---|---|---|
| 1 | **Hero portrait.** Doğa standing, three-quarter length, relaxed and looking at the camera, soft daylight, uncluttered background (the clinic's teal door or a plain wall). Leave space above her head. | Portrait 3:4 | Home page hero (arch frame; currently a licensed Unsplash still life, so optional) | `src/assets/photos/hero-still-life.jpg` |
| 2 | **Close portrait.** Head and shoulders, warm smile, shallow depth of field. | Portrait 4:5 | About page, article author photo | `src/assets/photos/portrait-door.jpg` |
| 3 | **Consultation in progress.** Doğa across the table from a client (seen from behind or anonymised), notebook open, tea on the table. | Landscape 4:3 | Home clinic section (large image) | `src/assets/photos/lounge.jpg` |
| 4 | **Body analysis.** Doğa beside the Tanita analyser, reading the printout or the screen. | Portrait 3:4 | Home clinic section | `src/assets/photos/tanita.jpg` |
| 5 | **Door sign detail.** The "Diyetisyen Doğa Uzun, Uygulama Odası" sign, straight on, sharp. | Square 1:1 | Home clinic section | `src/assets/photos/doorsign.jpg` |
| 6 | **The room, empty.** Wide shot of the lounge in daylight, tidy, with the art prints visible. | Landscape 5:4 | About page, beside the quote | `src/assets/photos/artwall.jpg` |
| 7 | **Hands and food.** Doğa's hands preparing a plate or holding seasonal produce on a light surface. | Portrait 4:5 | Recipes page header | `src/assets/photos/breakfast.jpg` |
| 8 | **Online session.** Doğa at a laptop on a video call, warm light, clinic in the background. | Landscape | Optional: Services page, "Online" | (new) |
| 9 | **Recipe photos.** The six site recipes, plated, shot from 45° or overhead on a neutral surface. | Square or 4:3 | Recipe pages and cards | add `image:` in each recipe file |

## Swapping photos in

1. Rename each new photo to the file name in the table and replace the old file in
   `src/assets/photos/`. Any size works; the site generates optimised versions automatically.
2. If the subject sits off-centre, adjust `focus` for that photo in `src/data/photos.ts`
   (for example `'50% 30%'` keeps the upper middle in frame).
3. Run `npm run build`.

The original Instagram images and crops are in `photo-source/instagram/` for reference.
