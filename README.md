# Developer Status Links

Developer Status Links is a small static status page hub for quickly opening official status pages of commonly used developer services.

## Features

- Search status pages
- Filter by category
- Show critical services
- Create custom filters
- Save custom filters to LocalStorage
- Copy status URLs
- Export visible links as Markdown
- Works as a static site

## Tech Stack

- pnpm
- Vite
- React
- Tailwind CSS
- Biome
- GitHub Pages

## Requirements

- Node.js 22 or later
- pnpm

## Setup

```bash
pnpm install
```

## Development

```bash
pnpm dev
```

## Check

```bash
pnpm check
```

Auto-fix and format:

```bash
pnpm check:write
```

## Build

```bash
pnpm build
```

## Preview production build

```bash
pnpm preview
```

## Deploy to GitHub Pages

This project is deployed with GitHub Actions.

If the repository URL is:

```txt
https://github.com/<username>/developer-status-links
```

and the Pages URL is:

```txt
https://<username>.github.io/developer-status-links/
```

make sure `vite.config.js` contains:

```js
base: "/developer-status-links/";
```

Then enable GitHub Pages:

1. Open repository settings
2. Go to Pages
3. Set Source to GitHub Actions
4. Push to `main`

## LocalStorage

Custom filters are saved in the browser with this key:

```txt
developer-status-links.custom-filters.v1
```

No backend or database is required.