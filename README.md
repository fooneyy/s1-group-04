# s1-group-04 · Section 1 · Group 04
CampusEats for IIUM: one app, every member's shop.
Live: https://s1-group-04.web.app

## Members
| Matric  | Role       | Shop        | Feature | Branch          | Folder               |
|---------|------------|-------------|---------|-----------------|----------------------|
| 2415293 | Setup lead | Iman's Steak House | Favourites | feature/iman-shop-favourites | src/pages/FavoritesPage.jsx |
| 2417109 | Member     |  |  |  |  |
| 2410285 | Member     | Healthy Bites | Allergen and Halal Info | feature-allergen | `src/features/allergen/` |

## Features
| Feature | Problem it solves (who it helps) | Screen / route | Firestore data | Offline strategy |
|---------|----------------------------------|----------------|----------------|------------------|
| Favourites | Lets students save menu items to view later | `/favorites` | Browser `localStorage`, stored per signed-in user | Available in the same browser offline; not synced across devices |
|  |  |  |  |  |
| Allergen and Halal Info | Helps students with allergies or dietary needs by showing clear halal/allergen info | `/vendor/:id` | `allergens` and `halal` fields on each menu item | Menu data uses the offline caching. Allergen options is cached using Workbox `StaleWhileRevalidate` |


## Run it
1. git clone <https://github.com/fooneyy/s1-group-04> && cd s1-group-04
2. npm install
3. Create .env.local with the VITE_FIREBASE_* keys (from the group chat, never on GitHub)
4. npm run dev

## Test accounts (for the demo; passwords shared privately)
| Role    | Email                   |
|---------|-------------------------|
| Admin   | admin@test.com          |
| Vendor  | vendor-2410285@test.com |
| Student | student@test.com        |

## Tech
React 19 + Vite · React Router · Context API · Firebase Auth, Firestore, Hosting · vite-plugin-pwa (Workbox)

## Offline behaviour (v1.1)
 
| What | Handled by | Strategy / behaviour | Owner |
|---|---|---|---|
| App shell (HTML, JS, CSS, icons) | Precache | Precache | Setup lead |
| Page URLs (/shop/:id, /orders) | navigateFallback | index.html | Setup lead |
| /__/auth/ (Google sign-in) | Denylist | Network only | Setup lead |
| Menu photos | menu-images | CacheFirst | Setup lead |
| Firestore data | Firestore cache | Cached reads, queued writes | Setup lead |
| /data/allergens.json | allergen-data | StaleWhileRevalidate | 2410285 |

## Allergen and Halal Information

The feature provides:

- Allergen information for menu items.
- Halal status information:
  - Vendor declared halal.
  - Not halal.
  - Not provided.
- Allergen filtering to hide menu items containing selected allergens.
- Allergen options loaded from a JSON file.
- Default allergen options as a fallback if the JSON request fails.
- Offline access to allergen options through Workbox caching.

## Releases
- v1.0 (13 Dec): every shop + every feature (screen, data, rule)
- v1.1 (27 Dec): installable, every feature works offline

## AI use
See AI_USAGE.md (each member logs their own entries under their matric).

<!-- Rules: every member's matric must be in the Members table (the status check reads it).
     Matric numbers and test emails only: no names, phone numbers, real emails or passwords. -->
