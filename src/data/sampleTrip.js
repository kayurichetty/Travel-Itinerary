// Starting trip data. Edit days and activities on the page with the
// Add and Edit buttons. This file is only used the very first time the
// shared trip is created in Firestore; after that the site uses Firestore.
const sampleTrip = {
  title: "Itinerary",
  destination: "Day Plans",
  days: [
    { date: "2026-12-15", title: "", activities: [] },
    { date: "2026-12-16", title: "", activities: [] },
    { date: "2026-12-17", title: "", activities: [] },
    { date: "2026-12-18", title: "", activities: [] },
    { date: "2026-12-19", title: "", activities: [] },
    { date: "2026-12-20", title: "", activities: [] },
    { date: "2026-12-21", title: "", activities: [] },
    { date: "2026-12-22", title: "", activities: [] },
  ],
};

export default sampleTrip;
