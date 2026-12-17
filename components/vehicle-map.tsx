'use client'

import { MapContainer, Marker, Polyline, TileLayer, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'

const vehicleLocations: Record<string, [number, number]> = {
  'VX-204': [12.9719, 77.5946],
  'VX-118': [12.9352, 77.6245],
  'VX-091': [12.9757, 77.6053],
}

const routeByVehicle: Record<string, [number, number][]> = {
  'VX-204': [[12.9661, 77.5853], [12.9682, 77.5889], [12.9707, 77.5914], vehicleLocations['VX-204']],
  'VX-118': [[12.9294, 77.6172], [12.931, 77.6194], [12.9331, 77.6221], vehicleLocations['VX-118']],
  'VX-091': [[12.9815, 77.6003], [12.9794, 77.6021], [12.9776, 77.6038], vehicleLocations['VX-091']],
}

function makeVehicleIcon(selected: boolean) {
  return L.divIcon({
    className: 'vehicle-marker-shell',
    html: `<span class="vehicle-marker${selected ? ' vehicle-marker-selected' : ''}"><span></span></span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  })
}

function MapFocus({ position }: { position: [number, number] }) {
  const map = useMap()
  useEffect(() => {
    map.setView(position, 15, { animate: false })
  }, [map, position])
  return null
}

interface VehicleMapProps {
  selectedVehicleId: string
  onSelectVehicle: (vehicleId: string) => void
}

export default function VehicleMap({ selectedVehicleId, onSelectVehicle }: VehicleMapProps) {
  const selectedPosition = vehicleLocations[selectedVehicleId] ?? vehicleLocations['VX-204']
  const selectedRoute = routeByVehicle[selectedVehicleId] ?? routeByVehicle['VX-204']

  return (
    <MapContainer
      center={selectedPosition}
      zoom={15}
      zoomControl={false}
      scrollWheelZoom={false}
      className="vehicle-map"
      aria-label="Sample vehicle locations map centered on Bengaluru"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapFocus position={selectedPosition} />
      <Polyline positions={selectedRoute} pathOptions={{ color: '#ef6a43', weight: 4, opacity: 0.9 }} />
      {Object.entries(vehicleLocations).map(([vehicleId, position]) => {
        const selected = vehicleId === selectedVehicleId
        return (
          <Marker
            key={vehicleId}
            position={position}
            icon={makeVehicleIcon(selected)}
            eventHandlers={{ click: () => onSelectVehicle(vehicleId) }}
          >
            <Tooltip direction="top" offset={[0, -14]}>{vehicleId}{selected ? ' · Selected' : ''}</Tooltip>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
