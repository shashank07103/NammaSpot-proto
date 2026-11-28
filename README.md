# 📍 NammaSpot (ನಮ್ಮ ಸ್ಪಾಟ್)
> **Fair Bengaluru Meetup Decider — Zero Silk Board Tears & 100% Free APIs**

Built with **React + Vite + TypeScript + Tailwind CSS + Leaflet.js**.  
Requires **zero API keys** and **no paid services**.

---

## 🚀 Quick Start

Run immediately in your terminal:

```bash
npm install
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## 🌟 Core Features & Implementation

### 1. Bengaluru-Locked Leaflet Map
- **Strict Bounds**: Locked to the Greater Bengaluru Metro Area (`lat: 12.80–13.15`, `lng: 77.45–77.78`). Pans and pins outside this region are softly clamped.
- **Interactive Pin-Drop**: Tap anywhere on the Bengaluru map to drop a pin for a new friend or reposition an existing member.
- **GPS Location**: 1-click HTML5 Geolocation with automatic Bengaluru boundary verification and fallback clamping.
- **Quick-Pick Bengaluru Hubs**:
  - 🚇 **Majestic** (Kempegowda Metro Interchange)
  - ☕ **Indiranagar** (100ft Road)
  - 🚀 **Koramangala** (Sony World Signal)
  - 🌳 **Jayanagar** (4th Block Complex)
  - 💻 **Whitefield** (ITPB)
  - ✈️ **Yelahanka** (NES Circle)
  - 🏢 **Electronic City** (Phase 1 Infosys Gate)
  - 🏙️ **HSR Layout**, **Malleshwaram**, and **Church Street / MG Road**
- **Dynamic Centroid**: Continuous geometric midpoint calculation with pulsing animated radar indicator.

---

### 2. Free Venue Search (Overpass OSM + Curated Local Fallback)
- **Live Overpass API Queries**: Queries OpenStreetMap Overpass servers around the group midpoint across multiple mirrors:
  - ☕ **Cafes** (`amenity=cafe`)
  - 🎮 **Game Parlors & Arcades** (`leisure=amusement_arcade`, `escape_game`, `bowling_alley`, `gaming_centre`)
  - 🍽️ **Breweries & Restaurants** (`amenity=restaurant`, `amenity=pub`)
  - 🌳 **Parks & Lakes** (`leisure=park`, `leisure=garden`)
- **Resilient Fallback**: If the Overpass API is rate-limited, slow, or offline, NammaSpot automatically serves a rich, curated dataset of 40+ authentic Bengaluru hotspots (Toit, Dyu Art Cafe, CTR Malleshwaram, Vidyarthi Bhavan, Amoeba, Mystery Rooms, Cubbon Park, Lalbagh, etc.).
- **Adjustable Radius**: Filter spots within 1km, 2km, 3km, or 5km of the group centroid.

---

### 3. Fair Ranking Engine (Minimax + Bengaluru Peak Traffic Chokepoints)
- **Minimax Fairness Criterion**:
  $$\min_{\text{spot}} \max_{i \in \text{friends}} (\text{CommuteTime}_i)$$
  Instead of simple geographic centroids (which often trap a Whitefield friend in 80-minute gridlocks while Indiranagar friends travel 5 minutes), NammaSpot minimizes the maximum commute time for the group and computes a **Fairness Score (0–100%)**.
- **Free OSRM Routing**: Integrates the public Open Source Routing Machine (`router.project-osrm.org`) Table and Driving APIs with an offline tortuosity curvature factor (~1.35x road distance) and mode-specific speed curves.
- **Peak-Hour Traffic Chokepoint Engine**:
  Geometric corridor collision detection applies realistic traffic penalties when a friend's travel path crosses active Bengaluru bottlenecks:
  - 🛑 **Silk Board Junction**: +28m delay
  - 🛑 **Outer Ring Road (ORR Bellandur / Ecospace)**: +32m delay
  - 🛑 **Hebbal Flyover / Airport Rd**: +24m delay
  - 🛑 **Tin Factory / KR Puram Bridge**: +26m delay
  - 🛑 **Goraguntepalya / Tumkur Rd**: +20m delay
  - 🛑 **Sony World Signal (Koramangala)**: +16m delay
- **Transport Mode Modifiers**:
  - 🚇 **Metro**: 80% chokepoint penalty reduction (bypasses road bottlenecks).
  - 🏍️ **Bike**: 50% chokepoint penalty reduction (lane filtering).
  - 🛺 **Auto / 🚕 Cab**: Full road traffic calculation + automatic Bengaluru auto meter estimate (₹36 base + ₹18/km).

---

### 4. Privacy & Group Room
- 🛡️ **Ghost / Privacy Mode**: Option to snap any friend's coordinates to the nearest well-known public landmark junction (e.g., *Silk Board Signal*, *Sony World Signal*, *Domlur Flyover*, *South End Circle Metro*, *Mekhri Circle Underpass*), so residential addresses are never broadcasted.
- 🔗 **Zero-Backend Shareable Links**: Room state (member names, pins, vehicle modes, radius, filters, and votes) is encoded into a URL hash and persisted in `localStorage`.
- 📡 **Multi-Tab Live Sync**: Built-in `BroadcastChannel` synchronizes voting tallies and room modifications across tabs in real-time.
- ⚡ **Optional Supabase Realtime**: Users can optionally provide their own Supabase URL and anon key in the Room modal for multi-device live sync.
- 🗳️ **Live Voting**: Upvote (👍) and Downvote (👎) top spots with celebratory confetti.
- 🧭 **1-Click Google Maps Navigation**: Generates pre-populated directions links for every friend from their location to the venue, plus pre-formatted WhatsApp meetup invites.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Maps**: Leaflet.js + OpenStreetMap Tiles
- **Routing**: Open Source Routing Machine (OSRM)
- **POI Data**: OpenStreetMap Overpass API
- **Icons**: Lucide React
- **Celebration Effects**: Canvas Confetti

---

## 📜 License

MIT License. Designed with ❤️ for Bengaluru.
