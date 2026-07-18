# Unhold

Unhold is a static Astro website for a psychotherapy and counseling practice. It presents the practice brand, introduces the therapeutic approach, lists services and rates, and includes a contact form UI for consultation inquiries.

## Project Summary

The site is built as a small multi-page marketing website:

- `Home` (`/`): Hero section, service preview, and contact section.
- `About` (`/about`): Therapeutic approach, specializations, and experience summary.
- `Services` (`/services`): Individual and group therapy offerings, rates, and FAQ content.
- Shared layout: Sticky navigation, mobile menu, footer, global Tailwind theme colors, and optimized local images.

The contact form is currently frontend-only. It does not submit to an API or email service yet.

## Tech Stack

- Astro 6
- Tailwind CSS 4 via the Vite plugin
- TypeScript configuration through Astro
- npm for dependency management

## Requirements

- Node.js `>=22.12.0`
- npm

Check your local versions:

```sh
node --version
npm --version
```

## Install Dependencies

From the project root:

```sh
npm install
```

For a clean install that exactly follows `package-lock.json`, use:

```sh
npm ci
```

## Run Locally

Start the Astro development server:

```sh
npm run dev
```

Astro will print the local URL in the terminal. By default, the site runs at:

```text
http://localhost:4321
```

## Build for Production

Create a static production build:

```sh
npm run build
```

The generated site is written to:

```text
dist/
```

## Preview the Production Build

After building, preview the generated site locally:

```sh
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Builds the static production site into `dist/`. |
| `npm run preview` | Serves the production build locally for review. |
| `npm run astro` | Runs Astro CLI commands. |

## Project Structure

```text
.
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── Therapist_profile.png
│   │   ├── background.svg
│   │   ├── astro.svg
│   │   └── unhold_logo.png
│   ├── components/
│   │   ├── Contact.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Navbar.astro
│   │   ├── ServicesPreview.astro
│   │   └── Welcome.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── about.astro
│   │   ├── index.astro
│   │   └── services.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package-lock.json
├── package.json
└── tsconfig.json
```

## Styling

Global styling lives in `src/styles/global.css`. The custom Tailwind theme defines:

- `brand-light`
- `brand`
- `brand-dark`

These colors are used throughout the pages and shared components.
