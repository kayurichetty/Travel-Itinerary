# Travel Itinerary

A React + Vite web app for planning travel itineraries.

## Getting started

1. Install [Node.js](https://nodejs.org) (LTS version) if you haven't already.
2. In this folder, run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the URL it prints (usually http://localhost:5173).

## Scripts

| Command           | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the dev server (hot reload)  |
| `npm run build`   | Build for production into `dist/`  |
| `npm run preview` | Preview the production build       |

## Project structure

```
├── public/              Static files served as-is (favicon, etc.)
├── src/
│   ├── assets/          Images and other imported assets
│   ├── components/      Reusable UI components
│   │   ├── Header.jsx
│   │   ├── TripOverview.jsx
│   │   ├── DayCard.jsx
│   │   └── ActivityItem.jsx
│   ├── data/            Sample / seed data
│   ├── hooks/           Custom React hooks (e.g. useLocalStorage)
│   ├── styles/          Global CSS
│   ├── utils/           Helper functions
│   ├── App.jsx          Root component
│   └── main.jsx         Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Ideas for next steps

- Add / edit / delete days and activities (the `useLocalStorage` hook already persists changes)
- Support multiple trips
- Add a budget tracker or packing list
- Add routing with `react-router-dom` for separate pages
