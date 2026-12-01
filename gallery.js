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
  "type": "video",
  "src": "voyage-reel.mp4",
  "poster": "the-leap.jpg",
  "caption": "The voyage in 45 seconds",
  "category": "The story",
  "wide": true,
  "tag": "Film"
 },
 {
  "type": "photo",
  "src": "chief-engineer.jpg",
  "caption": "The Chief Engineer who encouraged me to make the switch",
  "category": "The switch",
  "tag": "AI illustration"
 },
 {
  "type": "photo",
  "src": "tanker.jpg",
  "caption": "Crude oil tankers, Aframax & Suezmax",
  "category": "At sea",
  "tag": "AI illustration"
 },
 {
  "type": "photo",
  "src": "channel-breakdown.jpg",
  "caption": "Main engine breakdown, English Channel",
  "category": "At sea",
  "tag": "AI illustration"
 },
 {
  "type": "photo",
  "src": "red-sea.jpg",
  "caption": "Piracy attack, Red Sea, 2010",
  "category": "At sea",
  "tag": "AI illustration"
 },
 {
  "type": "photo",
  "src": "party-at-sea.jpg",
  "caption": "Parties at sea",
  "category": "At sea",
  "tag": "AI illustration"
 },
 {
  "type": "video",
  "src": "engine-room.mp4",
  "poster": "engine-room.jpg",
  "caption": "The engine room",
  "category": "At sea",
  "tag": "Motion"
 },
 {
  "type": "photo",
  "src": "the-leap.jpg",
  "caption": "The bridge: stepping ashore in 2014",
  "category": "The switch",
  "tag": "AI-generated image"
 },
 {
  "type": "video",
  "src": "ai-ocean.mp4",
  "poster": "ai-ocean.jpg",
  "caption": "The AI room",
  "category": "Today",
  "tag": "Motion"
 },
 {
  "type": "photo",
  "src": "ports-scrapbook.jpg",
  "caption": "Ports of call in 20+ countries",
  "category": "At sea",
  "wide": true,
  "tag": "AI illustration"
 }
];
