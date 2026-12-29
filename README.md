DailyTrack Website / PWA
========================

Run locally:
1. npm install
2. npm run dev    (development)
3. npm run build  (production build in dist/)

What works:
- Add, edit, delete income & expense transactions
- Automatic total balance calculation
- Categories, date, notes
- Search and filters
- বাংলা / English language switch
- Dark / Light theme
- JSON backup export & restore
- Print / Save as PDF
- PWA manifest + offline service worker

Important:
- Data is stored in the browser's localStorage. Clearing browser data will
  delete it; export a backup regularly.
- Installing as a PWA requires HTTPS hosting.
- This is a Website/PWA, not a native Android APK. To ship it on Android,
  wrap these web files in a Capacitor project and build from there.
- No cloud sync, PIN lock, receipt OCR or recurring payments in this version.
