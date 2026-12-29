Z900 DREAM GARAGE — V2 PROJECT FILES

Files included:
- app.js: deposit reset with archived history; countdown timer and existing savings functions.
- index.html: Reset deposits button added beside Export CSV.
- sw.js: service worker cache updated to V4.
- manifest.json and icon.svg: existing PWA support files.

MANUAL GITHUB UPDATE
1. Open your suryachozhan/Z900 repository on GitHub.
2. Open each of app.js, index.html, and sw.js.
3. Use the pencil/Edit button, replace the full file contents with the matching file from this ZIP, and commit the changes.
4. Do not delete or replace manifest.json or icon.svg; they are included for reference only and are unchanged.
5. After GitHub Pages deploys, close and reopen the installed PWA. If the old version remains, fully close it and reopen after a short wait so the V4 service worker cache can activate.

RESET DEPOSITS BEHAVIOUR
- Current total, progress, monthly total, and active deposit count reset to zero.
- Previous deposits remain visible as Archived and are excluded from totals.
- CSV export includes both Active and Archived rows.
- Target amount, countdown date, and payment method options remain unchanged.

Existing app savings are stored locally in the browser under z900-dream-garage-v1. Updating these source files does not erase that local data. Export a CSV backup before testing reset.
