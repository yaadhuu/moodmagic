# MoodMagic

MoodMagic is a mood-based listening app with full-length instrumental mixes. Pick a mood, choose whether to match or lift it, and play the mix. Search the active mix by title, artist, or genre and save favorite tracks in the current browser.

## Local development

Use Node.js 22.12 or later.

```sh
cd client
npm ci
npm run dev
```

The production checks are available from the same directory.

```sh
npm run lint
npm test
npm run build
npm run preview
```

## Deploy

The app builds to static files in `client/dist`. The existing Vercel project uses the **Vite** preset, `client` as its root directory, `npm run build` as its build command, and `dist` as its output directory. No API keys, backend service, or environment variables are required. Deploy the repository root when using the linked project's CLI so Vercel can apply its `client` root setting.

## Music credits

All included recordings are by [Kevin MacLeod (Incompetech)](https://incompetech.com/music/royalty-free/full_list.html), licensed under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). The audio was re-encoded as web-ready MP3s. No compositional edits were made.

Tracks used are Carefree, Sunshine (version 2), Inspired, Snowdrop, Clean Soul, Electrodoodle, Blippy Trance, Chill, Wallpaper, and Dream Culture.
