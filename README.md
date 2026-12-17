# Fleetline

Fleetline is a responsive fleet operations dashboard for monitoring vehicle activity, route positions, telemetry, and geofence events.

**Live app:** [https://fleetlens-iota.vercel.app](https://fleetlens-iota.vercel.app)

## Overview

The dashboard presents a sample fleet operations workspace with vehicle search and selection, an interactive map centered on Bengaluru, live-state summaries, and recent activity. This project uses demo data and does not send commands or connect to a real vehicle tracking system.

## Features

- Fleet summary cards for online vehicles, active vehicles, distance, and alerts
- Interactive Leaflet map with OpenStreetMap tiles and sample vehicle positions
- Searchable vehicle list with selectable vehicle details
- Vehicle telemetry for speed, fuel level, and GPS update status
- Recent fleet activity and geofence event timeline
- UI-only vehicle lock simulation
- Responsive desktop and mobile layout

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Leaflet and React Leaflet
- Lucide React
- Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 20 or newer
- pnpm

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open `http://localhost:3000` in a browser.

### Production Build

```bash
pnpm build
pnpm start
```

## Project Structure

```text
app/
  layout.tsx       Root layout, metadata, fonts, and analytics
  page.tsx         Dashboard entry point
  globals.css      Application styles
components/
  vehicle-dashboard.tsx
  vehicle-map.tsx
public/            Icons and static assets
```

## Demo Data

All vehicle records, locations, telemetry, and activity events are sample data. The lock control only updates the interface state and is not connected to a real vehicle or fleet management API.
