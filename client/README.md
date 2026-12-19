# Reactivities Client

The React + TypeScript frontend for the Reactivities activity management application.

## Overview

Users can browse activities, view activity details, create and edit activities, and delete records. The interface is built with Material UI and React 19, with API state managed through TanStack Query and Axios.

## Technology

- React 19
- TypeScript
- Vite
- React Router
- Material UI and Emotion
- TanStack Query
- TanStack Query Devtools
- Axios
- ESLint

## Development

```powershell
npm install
npm run dev
```

The client uses `VITE_API_URL` from `.env.development`:

```text
https://localhost:5001/api
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Full-Stack Documentation

The repository-level [README](../README.md) includes backend setup, architecture, API endpoints, and the complete technology overview.
