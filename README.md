# Kia Uttara Karnataka Rally

An open-world 3D driving game set in **Hubballi-Dharwad, Uttara Karnataka**, built with plain ES modules, **Three.js r160**, **Cannon-es** `RaycastVehicle` physics, real **AWS Terrarium** elevation tiles, and **OpenStreetMap** road/building/water/railway layers. Zero build step, zero server, zero API keys, and installable offline as a **PWA**.

---

## Features

- **Real Hubballi-Dharwad Map (`15.30, 74.95, 15.52, 75.20`)**: Pre-baked GeoJSONs in `/data/`, live Overpass API fallback, `tools/fetch_osm.py` (`osmnx`) regeneration script, AWS Terrarium heightmaps, and extensible `data/zones.json` for **Haveri, Sirsi, Dandeli, and Karwar**.
- **Landmarks & Mission Hubs**: Nagshanti Kia showrooms (Amargol PB Road, Gokul Road, Kusugal Road), Unkal Lake & Vivekananda Statue, Rani Chennamma Circle, Hubballi Railway Museum, Karnatak University Dharwad, Nrupatunga Betta, Dharwad Jubilee Circle, and Hubballi Airport.
- **Complete Kia Garage (9 Vehicles)**: Seltos, Sonet, Syros, Carens, Carens Clavis, Sorento, Carnival, EV6 GT-Line, and EV9 AWD — with Draco/KTX2 3-LOD GLB loading + detailed procedural Kia fallback, paint colour picker, and coin upgrades.
- **All 21 Graphics Features (individually toggleable in Settings + LOW/MEDIUM/HIGH/ULTRA + Dynamic FPS Scaler)**:
  1. Procedural Noise · 2. Ridged Noise Hills · 3. Normal Maps · 4. Roughness Maps · 5. Ambient Occlusion Maps · 6. Edge Wear Shader · 7. Photogrammetry Scans · 8. High-Poly LOD Models · 9. HDRI Sky · 10. HDRI Lighting (IBL) · 11. Shadow Maps · 12. Soft Shadows · 13. Volumetric God-Rays · 14. Volumetric Smoke · 15. Planar Reflection · 16. Subsurface Scattering · 17. Particle Systems · 18. Skid Mark Decals · 19. Motion Blur · 20. Colour Grading LUT · 21. Instanced Particles.
- **Gameplay**: Touch controls (steering wheel, buttons, or gyroscope tilt), keyboard, and Gamepad API; AI traffic (cars, NWKRTC buses, auto-rickshaws, bikes, cattle); 7 JSON-driven missions; rotating GPS minimap + full map with Fast Travel; English & Kannada (`ಕನ್ನಡ`) UI; Web Audio API engine/EV/horn/music synth; `localStorage` save progress.

---

## 1. Test Locally

Because the game uses ES modules and a Service Worker, open it via a local HTTP server (not `file://`):

```bash
# Inside the unzipped project folder:
python -m http.server 8000
# (or on Linux/macOS if python points to Python 2)
python3 -m http.server 8000
```

Then open **http://localhost:8000/** in Chrome, Edge, Firefox, or Safari.

---

## 2. Publish Free on GitHub Pages (Exact Steps)

1. **Create a repository**:
   - Sign in to [GitHub](https://github.com) and click **+ → New repository**.
   - Name it e.g. `kia-uttara-karnataka-rally`.
   - Choose **Public** and click **Create repository**.
2. **Upload all files**:
   - Unzip `kia-uttara-karnataka-rally.zip` on your computer.
   - Click **uploading an existing file** on your new GitHub repo page (or push via Git).
   - Drag and drop **all contents inside the folder** (`index.html`, `manifest.webmanifest`, `sw.js`, `README.md`, `src/`, `data/`, `assets/`, `tools/`) into the root of the repository so `index.html` is at the top level.
   - Click **Commit changes**.
3. **Enable GitHub Pages**:
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select Branch: **`main`** and Folder: **`/ (root)`**, then click **Save**.
4. **Open your live game**:
   - Wait ~1–2 minutes for the green check mark.
   - Your game URL will be:
     ```
     https://<your-github-username>.github.io/kia-uttara-karnataka-rally/
     ```
   - Open it on your Android phone or desktop browser and tap **Install App** (or Chrome's **Add to Home Screen**).

---

## 3. Wrap into an Android APK using PWABuilder

Once your GitHub Pages URL is live:

1. Go to **[https://www.pwabuilder.com/](https://www.pwabuilder.com/)**.
2. Paste your live GitHub Pages URL (`https://<username>.github.io/kia-uttara-karnataka-rally/`) and click **Start**.
3. Verify the **Manifest** and **Service Worker** scores are green (ready-to-use `icon-192.png` and `icon-512.png` are already included in `./assets/icons/`).
4. Click **Package for Stores → Android → Generate Package**.
5. Configure your package options:
   - **Package ID**: e.g. `in.uttarakarnataka.kiarally`
   - **App Name**: `Kia Uttara Karnataka Rally`
   - **Display Mode**: `fullscreen`
   - **Orientation**: `landscape`
   - **Signing Key**: Choose **New** (PWABuilder generates a keystore + passwords for you — keep them safe if publishing to Google Play).
6. Click **Download Package** to get a `.zip` containing:
   - An **`.apk`** ready to sideload directly onto any Android device (enable *Install unknown apps*).
   - An **`.aab`** ready for Google Play Console upload.
   - An `assetlinks.json` file — upload it to `.well-known/assetlinks.json` in your GitHub repo to remove the Chrome address bar inside the installed TWA APK.

---

## 4. Optional Upgrades: Custom `seltos.glb`, Scans & Extra Zones

- **Add 3D Car Models**: Drop a Draco-compressed `seltos.glb` (or `seltos_lod0.glb`, `seltos_lod1.glb`, `seltos_lod2.glb`) into `./assets/cars/`. See `assets/README.md` for naming details.
- **Regenerate Full OSM Data or Add Haveri / Sirsi / Dandeli / Karwar**:
  ```bash
  pip install osmnx geopandas shapely
  python tools/fetch_osm.py --zone hubballi-dharwad
  python tools/fetch_osm.py --zone dandeli
  ```
  Then set `"enabled": true` for that zone in `data/zones.json`.
