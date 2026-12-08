# Rudolph's Toy Rebellion - Mad Toy Store Dash

Interactive timed scavenger hunt for the MAXX Potential Tack-a-Thon (Reindeer Rebellion 2026).

## Features
- 12 classic 90s toy stages (answers stay hidden until you solve them)
- Easy / Medium / Hard levels (60s / 35s / 15s per card)
- Lives: Easy 5, Medium 3, Hard 2 — wrong guesses and timeouts cost a life
- Clue drip: first clue shows immediately, more unlock every 10 seconds
- End-screen brag with level, toys, lives left, time, and a copyable boast
- Mall PA announcer (on-screen + optional browser voice)
- Mall aisle map + Midnight Madness boss rush (Aisle 12 unlocks after 11 clears; half timer, double drip)
- Progress saved in the browser
- 90s Christmas toy-store copy with a warm holiday visual theme

## How to play
1. Pick **Easy**, **Medium**, or **Hard**
2. Clear the 11 regular aisles — timers start and clues drip in
3. Unlock **Midnight Madness** in Aisle 12 (half the time, double drip speed)
4. Survive the boss rush for the victory brag — or copy your defeat line and rematch

## How to run locally
Open `index.html` in a browser, or serve the folder with any static file server.

## Deploy
Push to GitHub and use GitHub Pages from the `main` branch root.

Live GitHub Pages: https://elizabethdesignbuilds.github.io/toy-rebellion/

## Customize
Edit `stages`, `LEVELS`, and `CLUE_DRIP_MS` in `script.js` to change toys, timers, lives, or clue pacing.
