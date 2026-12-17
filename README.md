# Shortly: URL shortener UI

A URL shortener front end built for the Frontend Mentor "Shortly" challenge. The interface validates a URL, lets you copy a returned short link, and keeps link history. Shortening requires a working API endpoint.

## Stack

React · Vite · Chakra UI · Zustand · Axios · React Router

## Features

- URL validation before sending, with inline error messages
- Loading state on the shorten button
- Copy-to-clipboard per link, with a copied state
- Link list kept in a Zustand store so it survives navigation
- Responsive header with a mobile menu

## Run locally

```bash
npm install
npm run dev
```

## Note

The client posts to `/shorten-api` (see `src/api/index.js`). That route has to be provided by a shortening API or a rewrite in `vercel.json`; without one, the UI works but shortening returns an error.

## Structure

```
src/
  api/         axios instance
  components/  shorten form, statistics, boost, footer, navbar
  pages/       home
  store/       zustand store
```
