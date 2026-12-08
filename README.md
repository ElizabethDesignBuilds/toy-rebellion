# Rudolph's Toy Rebellion - Pride of the North Pole

Interactive timed scavenger hunt for the MAXX Potential Tack-a-Thon (Reindeer Rebellion 2026), reskinned as a Christmas savannah / reindeer-pride adventure (original look — not affiliated with any film).

## Features
- 12 classic 90s toy stages (answers stay hidden until you solve them)
- Easy / Medium / Hard levels (60s / 35s / 15s per card)
- Lives: Easy 5, Medium 3, Hard 2 — wrong guesses and timeouts cost a life
- Clue drip: first clue shows immediately, more unlock every 10 seconds
- End-screen brag with level, toys, lives left, time, and a copyable boast
- Progress saved in the browser
- Christmas savannah visual theme: sunset skies, gold trail UI, snowfall, reindeer pride energy

## How to play
1. Pick **Easy**, **Medium**, or **Hard**
2. Click any mystery toy card — its timer starts and clues drip in
3. Guess before the card timer hits zero (don't burn all your lives)
4. Clear all 12 for the victory brag — or copy your defeat line and rematch

## How to run locally
Open `index.html` in a browser, or serve the folder with any static file server.

## Deploy
Push to GitHub and use GitHub Pages from the `main` branch root.

Live GitHub Pages: https://elizabethdesignbuilds.github.io/toy-rebellion/

## Customize
Edit `stages`, `LEVELS`, and `CLUE_DRIP_MS` in `script.js` to change toys, timers, lives, or clue pacing.
