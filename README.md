# Z900 Dream Garage — updated project

An offline-first installable Progressive Web App for tracking savings towards a Kawasaki Z900.

## Included features
- Savings target (default ₹12,00,000), editable any time
- Deposit history with Cash, UPI, Savings Account and Bank payment methods
- Monthly total, progress bar and remaining balance
- CSV export
- Purchase target date with a live days-remaining countdown
- Save/change target date and Reset Countdown
- Resetting the countdown only clears the target date; it preserves the savings target and every deposit
- Local browser storage and offline app shell

## Upload to GitHub
1. Extract this ZIP on your computer.
2. Open your repository `suryachozhan/Z900`.
3. Choose **Add file → Upload files**.
4. Upload the six files from this folder (`index.html`, `app.js`, `manifest.json`, `icon.svg`, `sw.js`, `README.md`) into the repository root.
5. Commit the changes to the `main` branch.
6. Wait for GitHub Pages to finish deploying.

## Install on OnePlus 12R
1. Open the published GitHub Pages URL in Chrome.
2. Use Chrome's three-dot menu → **Install app** or **Add to Home screen**.
3. Open the app once online. The app shell is then available offline.

## Important
- This is an installable PWA, not a signed native Android APK.
- Savings are stored locally in the browser on this device. Export CSV regularly for backup.
- The app uses the existing localStorage key `z900-dream-garage-v1` to preserve previously recorded deposits on the same browser/device.
