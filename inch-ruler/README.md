# Inch Ruler

An inch and mm ruler with a fraction calculator, a decimal ↔ fraction chart and a level.
Works on desktop and phone, installs to the home screen with its own icon, and
opens offline after the first visit.

## Files

Keep these together in their own `inch-ruler` folder.

| File | What it does |
| --- | --- |
| `index.html` | The app (single page, no external downloads) |
| `ruler.png` | App icon, 512×512 (home screen and browser tab) |
| `inch-ruler.webmanifest` | App name, icon and full-screen launch settings |
| `inch-ruler-sw.js` | Caches the app so it works without a connection |

## Level

Tap **Level** at the top, then **Turn on level** and choose **Allow** when the phone asks
for Motion & Orientation access. The level only works from the https GitHub Pages link
(or the home-screen app), not from a file or the claude.ai preview.

- **Surface:** lay the phone flat, screen up. The bubble moves to the high side and turns green within 0.2°.
- **Edge:** stand the phone on its long or short edge against the work.
- Readings: degrees, percent slope and rise per foot to the nearest 1/16".
- **Hold** freezes the reading. **Calibrate** sets zero on a surface you know is level
  (Surface and Edge are calibrated separately and remembered on that phone).

If it shows "No readings from the motion sensor" on an iPhone, check
**Settings › Apps › Safari › Motion & Orientation Access**.

## Living next to another app

This app is built to share a GitHub Pages site with other apps:

- Its offline worker only covers the `inch-ruler` folder.
- It only creates and deletes caches whose names start with `inch-ruler-`.
- It saves data under keys starting with `inch-ruler.` (markers and level calibration).

Check your other app's service worker, too. If it deletes **every** cache except
its own when it updates, it will remove this app's offline copy. The fix there is
to delete only caches that start with that app's own prefix, as this app does.

## Publish with GitHub Pages

**Option A: inside the repository that already hosts your other app**
1. Upload the whole `inch-ruler` folder next to your other app's files.
2. It's live at `https://<username>.github.io/<repository>/inch-ruler/`.

**Option B: its own repository**
1. Create a repository (for example `inch-ruler`) and upload the four files to the root of `main`.
2. Open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. It's live at `https://<username>.github.io/inch-ruler/`.

On a free GitHub account, Pages needs a public repository.

## Add to an iPhone home screen

1. Open the link in **Safari**. Include the trailing `/`.
2. Tap **Share → Add to Home Screen**. The ruler icon and the name "Inch Ruler" appear.
3. Open it once while online. After that it also opens with no signal.

On Android, open the link in Chrome and choose **Add to Home screen** or **Install app**.

## Updating the app

1. Replace `index.html` (or any other file).
2. In `inch-ruler-sw.js`, change `VERSION` (for example `PREFIX + "v1"` → `PREFIX + "v2"`).

Phones fetch the new copy the next time the app is opened online.
Markers are saved on each device and are not shared between devices.
