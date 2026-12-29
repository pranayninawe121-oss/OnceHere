# Once Here

One true story a day: what happened on today's date, closest to where you are.

The app is a single `index.html`. No build step, backend or API keys.
`manifest.webmanifest`, `sw.js` and `icons/` make it installable and let it open offline.

- Stories: Wikipedia's "On this day" feed, plus Wikidata within 100 km
- City search: Open-Meteo
- Map: MapLibre GL JS with OpenFreeMap tiles

- German stories come from German Wikipedia's feed. Hindi has no such feed, so Hindi articles are used where they exist
- The collection, stamps and photos stay in the browser (localStorage and IndexedDB)
- Shared links name the story and date, never the sender's location

Add `?date=11-09` to the address to preview any day of the year.
Your location is stored only in your browser, and is rounded to about 1 km before searching Wikidata.

Story text comes from Wikipedia under CC BY-SA 4.0. Map data © OpenStreetMap contributors.

Created by Pranay Ninawe.
