/* GALLERY: the photos and videos shown in the "Photos & videos" section.

   HOW TO ADD YOUR OWN
   1. Copy your file into  site/   (photos: JPG ~1600px wide; videos: MP4 under ~20 MB)
   2. Add a line to the list below. Copy an existing line and change it. Keep the commas and "double quotes".

   Photo:    {"type": "photo",   "src": "ship-deck.jpg", "caption": "On deck, British Unity", "category": "At sea"},
   Video:    {"type": "video",   "src": "engine-watch.mp4", "poster": "engine-watch.jpg", "caption": "Night watch", "category": "At sea"},
   YouTube:  {"type": "youtube", "src": "https://www.youtube.com/watch?v=VIDEO_ID", "caption": "My talk", "category": "Speaking"},

   Optional extras: "wide": true makes a tile double width; "tag": "2010" adds a small label.
   Categories become filter buttons automatically (e.g. "At sea", "The switch", "Today", "Speaking").
   The items marked "AI illustration" are placeholders: delete or replace them as your real photos arrive.
   Order on the page = order in this list. */

window.GALLERY = [
 {
  "type": "photo",
  "src": "then-me.jpg",
  "caption": "Me during my sailing days, in the engine room",
  "category": "At sea",
  "tag": "Real photo"
 },
 {
  "type": "photo",
  "src": "at-sea-4.jpg",
  "caption": "Sunset over the tanker's main deck",
  "category": "At sea",
  "wide": true,
  "tag": "Real photo"
 },
 {
  "type": "photo",
  "src": "at-sea-1.jpg",
  "caption": "Rescue boat in the water, another ship on the horizon",
  "category": "At sea",
  "tag": "Real photo"
 },
 {
  "type": "photo",
  "src": "at-sea-2.jpg",
  "caption": "Rescue boat heading back to the ship",
  "category": "At sea",
  "tag": "Real photo"
 },
 {
  "type": "photo",
  "src": "at-sea-3.jpg",
  "caption": "Crew in the rescue boat, open sea all around",
  "category": "At sea",
  "tag": "Real photo"
 },
 {
  "type": "photo",
  "src": "at-sea-5.jpg",
  "caption": "Another day ends at sea",
  "category": "At sea",
  "tag": "Real photo"
 },
 {
  "type": "photo",
  "src": "at-sea-6.jpg",
  "caption": "Landfall: a coastal village seen from the ship",
  "category": "At sea",
  "wide": true,
  "tag": "Real photo"
 },
 {
  "type": "video",
  "src": "voyage-reel.mp4",
  "poster": "the-leap.jpg",
  "caption": "The voyage in 45 seconds",
  "category": "The story",
  "wide": true,
  "tag": "Film"
 },
 {"type":"photo","src":"honour-ges-2010.jpg","caption":"Commendation from The Great Eastern Shipping Co. for courage and dependability during the Red Sea piracy attack on Jag Layak, 2010","category":"Honours","tag":"2010"},
 {"type":"photo","src":"honour-oi-champion.jpg","caption":"Named OI Champion, FIFA 2026 at WPP","category":"Honours","tag":"2026"},
 {"type":"photo","src":"honour-oi-trophy.jpg","caption":"The OI Champion award: a hand-beaded Coca-Cola bottle with my name on it","category":"Honours","tag":"2026"}
];
