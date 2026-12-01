# DWP / GOV.UK Nunjucks starter

Express + TypeScript + Nunjucks starter with a shared GOV.UK base layout and two reusable page layouts.

## Layout inheritance

```text
layouts/main.njk                 # GOV.UK template, shared DWP header/footer and CSS
  └── layouts/dlac-layout-1.njk  # Public pages: header, content and footer
        └── layouts/dlac-layout-2.njk  # Authenticated pages: top nav, side nav, banner, heading and body
```

Use `dlac-layout-1.njk` for login, forgot-password and reset-password pages. Use `dlac-layout-2.njk` for dashboard, admin, student and authenticated shared pages.

## Requirements

- Node.js 20+
- npm

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000. The Windows development shim selects port 3100 by default; set `PORT` to override it.

Demo accounts (password for both: `Password123!`):

| Email | Role |
|---|---|
| admin@example.gov.uk | admin |
| student@example.gov.uk | student |

## Scripts

```bash
npm run dev       # TypeScript watch mode
npm run build     # Compile TypeScript into dist/app
npm start         # Run the compiled application
npm test          # Run unit and HTTP integration tests
npm run scss      # Watch SCSS and compile app/public/css/styles.css
npm run wiremock  # Start the local mock API on port 9090
```

Run `npm run scss` in a separate terminal while developing styles. The layout links to `/public/css/styles.css`, which Express serves from `app/public`.

## Template and component paths

- Nunjucks views: `app/views`
- Shared layouts: `app/views/layouts`
- Reusable components: `app/views/components`
- SCSS source: `assets/scss/styles.scss`
- Compiled CSS: `app/public/css/styles.css`

DWP macro imports use the `components` directory in the Nunjucks loader path. For example: `internal-service-header/macro.njk`.

## Demo limitations

This starter uses an in-memory demo user list and session store. Replace these before production. Do not use the demo password or Express MemoryStore in production.
