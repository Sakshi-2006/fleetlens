'use client'

import { MapContainer, Marker, Polyline, TileLayer, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'

const currentPosition: [number, number] = [12.9719, 77.5946]
const route: [number, number][] = [
  [12.9661, 77.5853],
  [12.9682, 77.5889],
  [12.9707, 77.5914],
  [12.9719, 77.5946],
]

const vehicleIcon = L.divIcon({
  className: 'vehicle-marker-shell',
  html: '<span class="vehicle-marker"><span></span></span>',
  iconSize: [34, 34],
  iconAnchor: [17, 17],
})

function MapResize() {
  const map = useMap()
  useEffect(() => {
    const timer = window.setTimeout(() => map.invalidateSize(), 120)
    return () => window.clearTimeout(timer)
  }, [map])
  return null
}

export default function VehicleMap() {
  return (
    <MapContainer
      center={currentPosition}
      zoom={15}
      zoomControl={false}
      scrollWheelZoom={false}
      className="vehicle-map"
      aria-label="Sample vehicle location map centered on Bengaluru"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapResize />
      <Polyline positions={route} pathOptions={{ color: '#ef6a43', weight: 4, opacity: 0.9 }} />
      <Marker position={currentPosition} icon={vehicleIcon}>
        <Tooltip direction="top" offset={[0, -14]} permanent>
          VX-204 · Sample position
        </Tooltip>
      </Marker>
    </MapContainer>
  )
}
