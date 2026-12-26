# Z900 Dream Garage

A small offline-first installable PWA for tracking your Z900 savings. It stores data in this browser/device using localStorage.

## Publish with GitHub Pages
1. Create a new GitHub repository named `z900-dream-garage`.
2. Upload all files in this folder to the repository root (not the ZIP itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then Save.
6. Wait for the published URL shown on the Pages screen.

## Install on OnePlus 12R
1. Open the published HTTPS URL in Chrome on your phone.
2. Tap Chrome's three-dot menu → **Install app** (or **Add to Home screen**).
3. Confirm. Open it from the new Z900 Garage icon.
4. Open it once while online; after that the app shell works offline.

## Notes
- Default target is ₹12,00,000. Change it inside the app at any time.
- Deposits support Cash, UPI, Savings Account and Bank.
- Data is local to this browser/app installation. Export CSV regularly for backup.
- This is a PWA, not a signed native APK. A native APK can be packaged later using a Trusted Web Activity workflow once the GitHub Pages URL is live.
