# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
bun x sv create --template minimal --types ts --add prettier --install bun portfolio
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
# Portfolio

## Production search metadata

The site uses Vercel's production domain for canonical URLs, social image URLs, and the sitemap. Set `SITE_URL` to the full public origin if you need to select a different canonical domain or use a different host. Set `GOOGLE_SITE_VERIFICATION` to the HTML meta tag's verification value if you use that method in Google Search Console.

After deploying, use Search Console's URL Inspection tool to check the homepage and submit `/sitemap.xml`.

## Update Work Experience from LinkedIn

Request your data from [LinkedIn](https://www.linkedin.com/mypreferences/d/download-my-data) and extract `Positions.csv`. Run the importer from the repository root.

```sh
bun run import:experience -- /path/to/Positions.csv
```

The importer replaces the site's experience list with the positions in that export. Review the resulting `src/lib/data/experience.json` before publishing. Repeat the import after downloading a fresh export when your LinkedIn experience changes.
