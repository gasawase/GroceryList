# GroceryList

This week's grocery list, as a web page for shopping on a phone.

The list is made in my private grocery app (a desktop app that keeps my recipes, plans the week's meals, and builds the shopping list from them). Its **Export > Publish to Web** writes the page into this repo and pushes it, and GitHub Pages serves it at:

**https://gasawase.github.io/GroceryList/**

## Using it on a phone

1. Open the address above in Chrome.
2. Use the menu > **Add to Home screen**.
3. From then on, the home screen icon opens the newest list. With no signal (say, in the back of the store), it opens the last list it saw.

The page has four tabs:

| Tab | What's there |
|---|---|
| List | The shopping list by aisle, with big boxes to tick off, a store to buy each item at, and prices |
| Week | The meal plan for the days the list covers |
| Recipes | How to cook each recipe, with ingredients and steps to tick off (the screen stays on) |
| Scan | Scanning barcodes into the app; this only works at home, while the app is running |

Ticks, store picks, and typed prices are kept in the phone's browser, so they're still there after the phone sleeps or the tab closes.

## How the phone and the PC talk

GitHub only hosts the page. It never sees ticks or scans, and nothing on the phone is sent back through it.

- **Away from home** (at the store), the page works on its own. Everything you do stays in the phone's browser.
- **At home**, while the app's **Phone Scans** is on, the page also sends ticks and scans straight to the PC over the home Wi-Fi, so the app's list matches what you bought. The PC can only be reached from the home network, and the only outside web page it takes these from is this list.

## What's in this repo

| File | What it is |
|---|---|
| `index.html` | The list. One self-contained page: styles, fonts, scripts, and recipe pictures are all built in. |
| `sw.js` | A small service worker that keeps a copy of the page on the phone, so it opens with no signal. It tries the network first and falls back to the saved copy after 4 seconds. |
| `README.md` | This file. |

**Don't edit `index.html` or `sw.js` by hand:** every publish replaces both. Other files (like this README) are kept.

## How publishing works

- The app writes `index.html` and `sw.js`, then commits and pushes with the PC's own git login.
- The repo keeps only **one commit**. Each publish replaces it with a fresh commit and force-pushes, so the public repo never builds up a history of past weeks' lists. To update another clone after a publish, reset instead of pulling: `git fetch` then `git reset --hard origin/main`.
- Only the list comes here, never the app's data. The app refuses to publish if the page holds anything marked private (like health data), or if this repo contains a database, settings, keys, or similar files.
- The page asks search engines not to list it (`noindex, nofollow`), but anyone with the address can open it: GitHub Pages sites are always public.

## Setting up a list repo like this one

1. Make a small **public** repo on GitHub and clone it to the PC.
2. In the repo's **Settings > Pages**, choose **Deploy from a branch**, with `main` and `/ (root)`.
3. In the app, use **Export > Publish to Web** and pick the cloned folder when it asks. The app remembers the folder after that.
4. GitHub takes a minute or two to show each new list.
