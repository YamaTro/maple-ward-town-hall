export const agency = {
  "id": "town-hall",
  "name": "Town Hall",
  "network": "maple_town_hall",
  "samples": [
    "I'm an 18-year-old student who just moved to Maple Ward. I need to register my address, dispose of an old desk, get a library card, and apply for a student bus pass — can I do all of this tomorrow morning?",
    "When can I put out a mattress in North Maple Ward?",
    "What do I need to register my new address tomorrow?"
  ],
  "presets": [
    "A student's first morning",
    "Dispose of a bulky item",
    "Register a new address"
  ]
};
export const partners = {
  "library": {
    "label": "Public Library",
    "base": "https://maple-ward-library.netlify.app/",
    "network": "maple_public_library",
    "networkUrl": "https://maple-ward-library.netlify.app/maple_public_library"
  },
  "transit": {
    "label": "Local Transit",
    "base": "https://maple-ward-transit.vercel.app/",
    "network": "maple_local_transit",
    "networkUrl": "https://maple-ward-transit.vercel.app/maple_local_transit"
  }
};
export const callers = [
  "https://maple-ward-library.netlify.app",
  "https://maple-ward-transit.vercel.app"
];
