# Tannu's Happy Place 3.0

Plain HTML/CSS/JS. No build step, no dependencies, no environment variables.

## Run locally
    cd tannus-happy-place
    npx serve .          # or: python3 -m http.server 8000
Then open the printed address. (Opening index.html directly works too, but offline caching only runs over http/https.)

## Six pages
Home · Feel Better · Little Love Notes · Fun & Flirty · Our Little Universe · Little Surprises (now with a Plush Pals tab).
Every old feature lives as a tab inside one of them.

## Dolls
Inline SVG plushies made in `script.js` (`dollSVG`): bear, bunny, cat, puppy, panda, penguin, fox, owl, duck, and a little Varun. Plush Pals = Lilly (penguin), Lucy (duck), Mr Rabbit, Varun, Mochi (cat), Teddy (bear). Use `<i class="doll" data-doll="cat" data-fur="orange" data-acc="bow">` anywhere. Tap = jump + speech bubble, press and hold = head pats. Fur presets live in `PRESETS`, sounds in `SAYS`.

## Editing
- `content.js`: WhatsApp number (digits with country code), greetings, moods, hugs, Open-When letters, coupons, pickup lines, Would You Rather, imaginary dates, "Things I Notice" (replace the placeholder), and `voiceNotes` (empty until real recordings are added).
- `script.js`: the original joke/compliment/quote lists, now at the top.
- Photos: `*.webp` are used by the site; the original `*.jpg` files are kept as masters (`tannu5`/`tannu6` are the green lehenga photos, `face5` is the avatar crop). Re-export both if you swap a photo.

## Deploy to Vercel
1. Push this folder to a GitHub repo (or run `npx vercel` inside it).
2. In Vercel: Add New Project, import the repo, Framework Preset "Other", leave Build Command and Output Directory empty.
3. Deploy. No environment variables needed. Bump `VERSION` in `sw.js` when you change files so phones refresh the cache.
