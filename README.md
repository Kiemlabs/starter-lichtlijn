# Lichtlijn

A Dutch-language [Kiem](https://kiem.build/) starter for a fictional one-night light festival in Ghent. Six pages are rendered at build time. Node handles a personalised greeting and a JSON endpoint. Only the group counter on the home page needs browser JavaScript.

![Lichtlijn home page with an illustrated Ghent skyline and a glowing moon](preview.webp)

## Run locally

Use Node.js 22.18 or later and npm. Clone the project or use it as a GitHub template.

```sh
git clone https://github.com/Kiemlabs/starter-lichtlijn.git
cd starter-lichtlijn
npm ci
npm run dev
```

Open the URL printed by Kiem. Try **Extra plek** on the home page, follow the two stops in **Agenda**, then enter a nickname on **Live**. The nickname is part of the URL. The group count resets on reload. Neither feature creates a booking.

## Import through the CLI

The clone instructions above use the checked-in lockfile. With a version of `create-kiem` that supports GitHub starters, you can also use `--template Kiemlabs/starter-lichtlijn`. The CLI generates a fresh manifest and skips the lockfile. Review the source, then run `npm install` and `npm run dev`.

## Make it yours

| Route | What to edit |
| --- | --- |
| `/` | `src/pages/index.kiem` contains the festival details, local counter and CSS scroll animation. |
| `/agenda/` | `src/pages/agenda.page.ts` loads the programme from `src/shows.ts`. |
| `/agenda/kouter/` and `/agenda/reep/` | `src/pages/agenda/[slug].page.ts` generates a page per show. Update the next-stop links in the show data when changing the route. |
| `/bezoek/` | Write visitor information in `src/content/bezoek.md`. A static loader renders it inside the shared layout. |
| `/live/?naam=Noor` | `src/pages/live.page.ts` reads the request. The template escapes the name. |
| `/api/shows` | `src/pages/api/shows.ts` returns the programme as JSON. |
| `/404` | `src/pages/404.kiem` supplies the custom missing-page response. |

Edit the navigation in `src/layouts/Hall.kiem`, the colour palette and responsive CSS in `src/styles/tailwind.css`, and the two original illustrations in `public/`. Replace the sample origin `https://lichtlijn.example` and review the `/agenda%202025` redirect in `kiem.config.json` before publishing.

## Check and build

```sh
npm run check -- --links
npm run kiem -- why / --motion
npm run build
npm run preview
```

For production, keep the full `dist/` directory together and run `node dist/server.mjs`. The server defaults to `127.0.0.1:3000`. Set `HOST` and `PORT` to match your hosting environment. Only `dist/client/` contains public files. A static-only host cannot serve the greeting or the API.

## Package versions

The `kiem` npm alias pins `@kiemlabs/kiem@0.0.1-alpha.8`. This release bundles Tailwind, Markdown, Motion and the Node adapter. No extra Kiem packages are needed.

Once **alpha.9** and the matching optional packages are published, keep the feature flags in `kiem.config.json` and run

```sh
npm install --save-dev --save-exact kiem@npm:@kiemlabs/kiem@0.0.1-alpha.9
npm run kiem -- add tailwind markdown node --dry-run
npm run kiem -- add tailwind markdown node
npm run check -- --links
npm run build
```

Motion stays bundled. Commit the updated manifest and lockfile together.

## License

[MIT](LICENSE)
