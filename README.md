# Frontend

This folder contains the frontend for the project, built with Vite and React.

## Contents

- `index.html` — App HTML entry point.
- `src/` — React source files.
	- `main.jsx` — App bootstrap.
	- `App.jsx` — Main application component.
	- `api/axios.js` — Axios instance for API calls.
- `public/` — Static assets served by Vite.

## Requirements

- Node.js 16+ (or LTS)
- npm or yarn

## Setup

1. Install dependencies:

```bash
cd Frontend
npm install
# or
# yarn
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the app in your browser at `http://localhost:5173` (default Vite port).

## Build

```bash
npm run build
```

The production build will be output to `dist/` by default.

## Linting

Run ESLint (if configured):

```bash
npm run lint
```

## Notes

- API base URL and environment-specific settings are configured in the root or in `vite.config.js`.
- See `package.json` for available scripts.

If you want, I can also add a short developer guide, CI steps, or environment variable examples.
