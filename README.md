# 🏟️ Athlos Anywhere (MVP)

**Built with:** CesiumJS, Vite, TypeScript, Node.js, npm

---

## 🎯 Mission

Athlos Anywhere brings the **Athlos** vision to life — staging world-class track & field events in unconventional, breathtaking locations around the globe. Inspired by Alexis Ohanian’s mission to reimagine how and where athletes perform, this app leverages **CesiumJS** to identify and visualize real-world terrains that could host official, regulation-compliant events.

The app models venues like **Times Square** (Long Jump) and **Icahn Stadium** to explore where else in the world these events could be possible.

---

## 🧩 Core Features

### 🌍 3D Global Visualization

* Uses **Cesium World Terrain** and **OSM Buildings** for accurate topography.
* Smooth camera controls: pan, zoom, and rotate.

### 🏃 Event Placement

* Drop track & field templates anywhere on Earth.
* Supported event types:

  * **Long Jump:** 45m runway + 9x2.75m pit.
  * **100m Sprint:** 100m × (6 lanes × 1.22m each).
* Adjustable heading (0–360°) to align with terrain or street layout.

### 🧮 Terrain Suitability Analysis

* Terrain elevation sampling via `sampleTerrainMostDetailed()`.
* Computes slope across event length.
* Pass/Fail scoring based on slope ≤ 1%.
* Visual polygon overlay (green for pass, red for fail).

### 📍 Scene Presets

* **Fly To:**

  * Times Square Long Jump (40.758896 N, –73.985130 W)
  * Icahn Stadium (40.7934 N, –73.9261 W)

### 🧭 Story Mode (Stretch Goal)

* Animated flyover between Athlos NYC locations.
* Overlay describing Athlos’ mission and Alexis Ohanian’s sponsorship of global women’s sports.

---

## 🧱 Technical Overview

### 🛠 Stack

* **Framework:** Vite + TypeScript
* **Library:** CesiumJS (npm package)
* **CSS:** Tailwind or vanilla CSS
* **Environment:** `.env` for Cesium token

### 📦 Install & Run

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

### 🗂 Folder Structure

```
src/
 ├─ main.ts                 # initializes Cesium Viewer
 ├─ components/
 │   ├─ EventPlacement.ts   # adds polygons, slope analysis
 │   ├─ ControlsUI.ts       # buttons, sliders, status updates
 │   └─ CameraPresets.ts    # flyTo() for Times Sq / Icahn
 ├─ utils/
 │   └─ terrainUtils.ts     # sampling + slope math
 ├─ styles.css
 └─ index.html
```

### 🔧 Key Functions

```ts
function initCesium(containerId: string): Cesium.Viewer;
function buildEventPolygon(origin: Cartographic, heading: number, type: "longjump" | "sprint"): Cartesian3[];
async function analyzeTerrainSlope(origin: Cartographic, heading: number, type: string): Promise<number>;
function addPolygonToScene(coords: Cartesian3[], pass: boolean): Entity;
function flyToPreset(viewer: Cesium.Viewer, preset: "timesSquare" | "icahn"): void;
```

---

## 🚀 User Flow

1. Launch the app → global Cesium view loads.
2. Click **Fly to Times Square** or **Fly to Icahn Stadium**.
3. Adjust heading slider.
4. Click **Place Event** → polygon appears.
5. App samples terrain → PASS/FAIL displayed.
6. Visual feedback via colored overlay.
7. *(Optional)* Start **Story Mode** to fly through event sites.

---

## ✅ Acceptance Criteria

* Cesium terrain + OSM buildings load successfully.
* Event templates render with correct geometry.
* Slope analysis returns pass/fail ≤1 sec.
* FlyTo transitions work smoothly.
* Environment variables handle Cesium ion token securely.
* App builds and runs using `npm run dev`.

---

## 🧠 Stretch Goals

* Auto-scan mode: test multiple headings and rank terrain suitability.
* Save candidate sites to local storage or GeoJSON.
* Shareable URLs encoding lat/lon/heading.
* Optional AR overlay integration.

---

## 📜 References

* [CesiumJS Quickstart](https://cesium.com/learn/cesiumjs-learn/cesiumjs-quickstart/)
* [NBC Sports x Cesium (Paris 2024)](https://cesium.com/blog/2024/07/30/nbc-sports-uses-cesium-for-broadcast-coverage-of-summer-games-in-paris/)
* [Forbes: Alexis Ohanian and Athlos NYC](https://www.forbes.com/sites/katelynhutchison/2024/09/28/how-alexis-ohanian-changed-the-landscape-of-womens-sports-with-athlos/)

---

