'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, ChevronDown,
  CircleHelp, Clock3, Crosshair, Fuel, Gauge, Layers2, LockKeyhole,
  MapPinned, MoreHorizontal, Navigation, Radio, Search, ShieldCheck,
  SlidersHorizontal, Truck, Wifi, X,
} from 'lucide-react'

const VehicleMap = dynamic(() => import('@/components/vehicle-map'), {
  ssr: false,
  loading: () => <div className="map-loading">Loading map tiles…</div>,
})

const vehicles = [
  { id: 'VX-204', name: 'Delivery van · North route', place: 'Indiranagar, Bengaluru', state: 'In motion', speed: '42', seen: 'Just now', selected: true },
  { id: 'VX-118', name: 'Service vehicle · East route', place: 'Koramangala, Bengaluru', state: 'Parked', speed: '0', seen: '2 min ago', selected: false },
  { id: 'VX-091', name: 'Fleet sedan · Central route', place: 'MG Road, Bengaluru', state: 'Idle', speed: '0', seen: '5 min ago', selected: false },
]

const events = [
  { time: '10:42:18', title: 'Vehicle moving', detail: 'VX-204 · 42 km/h · Indiranagar', kind: 'normal' },
  { time: '10:38:04', title: 'Geofence boundary crossed', detail: 'VX-204 · North route perimeter', kind: 'alert' },
  { time: '10:16:51', title: 'Vehicle parked', detail: 'VX-118 · Koramangala', kind: 'normal' },
]

export default function VehicleDashboard() {
  const [selected, setSelected] = useState('VX-204')
  const [locked, setLocked] = useState(false)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [range, setRange] = useState('Live')

  const activeVehicle = vehicles.find((vehicle) => vehicle.id === selected) ?? vehicles[0]
  const visibleVehicles = vehicles.filter((vehicle) =>
    `${vehicle.id} ${vehicle.name} ${vehicle.place}`.toLowerCase().includes(search.toLowerCase()),
  )

  function toggleSimulation() {
    const nextState = !locked
    setLocked(nextState)
    setNotice(`Simulation only: ${activeVehicle.id} marked ${nextState ? 'locked' : 'unlocked'}. No vehicle command was sent.`)
    window.setTimeout(() => setNotice(''), 4200)
  }

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="Fleetline overview">
          <span className="brand-mark"><Navigation size={17} strokeWidth={2.4} /></span>
          <span>fleetline<span className="brand-period">.</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch" type="button"><span className="workspace-avatar">N</span><span><strong>Northstar Logistics</strong><small>Operations team</small></span><ChevronDown size={15} /></button>
        <div className="nav-group-label">MONITOR</div>
        <nav className="primary-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#overview" aria-label="Overview"><Layers2 size={17} />Overview<span className="nav-count">3</span></a>
          <a className="nav-link" href="#vehicles" aria-label="Vehicles"><Truck size={17} />Vehicles</a>
          <a className="nav-link" href="#map"><MapPinned size={17} />Live map</a>
          <a className="nav-link" href="#activity"><Activity size={17} />Activity log<span className="nav-dot" /></a>
        </nav>
        <div className="nav-group-label tools-label">MANAGE</div>
        <nav className="primary-nav" aria-label="Management navigation">
          <a className="nav-link" href="#geofences"><Crosshair size={17} />Geofences</a>
          <a className="nav-link" href="#settings"><SlidersHorizontal size={17} />Settings</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="plan-card"><div className="plan-top"><span className="plan-indicator" />All systems operational</div><p>Tracker sync is up to date.</p><div className="plan-meter"><span /></div><small>3 of 10 vehicles active</small></div>
          <button className="help-link" type="button"><CircleHelp size={16} />Help center<ArrowUpRight size={13} /></button>
          <button className="profile-button" type="button"><span className="profile-avatar">AM</span><span><strong>Alex Morgan</strong><small>Fleet administrator</small></span><MoreHorizontal size={18} /></button>
        </div>
      </aside>

      <section className="main-area" id="overview">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div>
          <div className="topbar-actions"><span className="demo-badge"><span />DEMO DATA</span><button className="icon-button notification-button" type="button" aria-label="Notifications"><Bell size={18} /><i /></button><span className="topbar-divider" /><span className="today-label"><Clock3 size={15} />Today, Dec 17</span></div>
        </header>

        <div className="content-wrap">
          <div className="page-heading"><div><p className="eyebrow">THURSDAY, DECEMBER 17, 2026 <span>·</span> LIVE OPERATIONS</p><h1>Good morning, Alex <span className="heading-spark">↗</span></h1><p className="subheading">Here&apos;s what&apos;s happening across your fleet today.</p></div><button className="outline-button" type="button" onClick={() => setNotice('Demo data refreshed. No live vehicle connection is configured.')}><Radio size={15} />Refresh data</button></div>

          {notice && <div className="notice" role="status"><span>{notice}</span><button type="button" aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={15} /></button></div>}

          <section className="metrics-grid" aria-label="Fleet summary">
            <article className="metric-card"><div className="metric-top"><span>Vehicles online</span><span className="metric-icon"><Truck size={16} /></span></div><div className="metric-value">03 <small>/ 10</small></div><div className="metric-footer"><span className="metric-live"><i />All trackers connected</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>Currently moving</span><span className="metric-icon"><Navigation size={16} /></span></div><div className="metric-value">01</div><div className="metric-footer"><span className="trend-positive"><ArrowUpRight size={13} />1 vehicle</span><span>on the road</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>Distance today</span><span className="metric-icon"><MapPinned size={16} /></span></div><div className="metric-value">128.4 <small>km</small></div><div className="metric-footer"><span className="trend-positive"><ArrowUpRight size={13} />12.8%</span><span>vs. yesterday</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>Needs attention</span><span className="metric-icon metric-alert-icon"><AlertTriangle size={16} /></span></div><div className="metric-value">01</div><div className="metric-footer"><span className="metric-alert-text">Geofence event</span><span>· 10:38 am</span></div></article>
          </section>

          <section className="map-section" id="map">
            <div className="section-heading map-heading"><div><div className="section-title-row"><h2>Live fleet map</h2><span className="live-pill"><i />LIVE</span></div><p>Vehicle positions and recent route activity</p></div><div className="map-tools"><div className="range-switch" role="group" aria-label="Map time range">{['Live', 'Today'].map((item) => <button type="button" key={item} className={range === item ? 'range-active' : ''} onClick={() => setRange(item)}>{item}</button>)}</div><button type="button" className="icon-button map-layer-button" aria-label="Map layers"><Layers2 size={16} /></button></div></div>
            <div className="map-layout"><div className="map-canvas"><VehicleMap selectedVehicleId={selected} onSelectVehicle={setSelected} /><div className="map-overlay-tag"><span className="map-location-icon"><MapPinned size={13} /></span><span><strong>Bengaluru, India</strong><small>3 vehicles in view</small></span></div><div className="map-attribution-note">Sample GPS coordinates · OpenStreetMap</div><button type="button" className="map-focus-button" aria-label="Center map"><Crosshair size={16} /></button></div>
              <aside className="vehicle-panel" id="vehicles"><div className="vehicle-panel-head"><div><h3>Vehicles <span>03</span></h3><p>Click to view on map</p></div><button type="button" className="icon-button small-icon-button" aria-label="Vehicle options"><MoreHorizontal size={17} /></button></div><label className="search-box"><Search size={15} /><input aria-label="Search vehicles" placeholder="Search vehicles" value={search} onChange={(event) => setSearch(event.target.value)} /></label><div className="vehicle-list">{visibleVehicles.map((vehicle) => <button type="button" key={vehicle.id} className={`vehicle-row ${selected === vehicle.id ? 'vehicle-selected' : ''}`} onClick={() => { setSelected(vehicle.id); setLocked(false) }}><span className="vehicle-symbol"><Truck size={17} /></span><span className="vehicle-copy"><strong>{vehicle.id}<span className="vehicle-state-dot" /></strong><small>{vehicle.name}</small><span className="vehicle-place"><MapPinned size={11} />{vehicle.place}</span></span><span className="vehicle-speed"><strong>{vehicle.speed}</strong><small>km/h</small></span></button>)}</div><div className="panel-divider" /><div className="selected-vehicle-label">SELECTED VEHICLE</div><div className="selected-vehicle"><div className="selected-icon"><Truck size={17} /></div><div className="selected-name"><strong>{activeVehicle.id}</strong><small>{activeVehicle.name}</small></div><button type="button" className={`sim-lock ${locked ? 'sim-lock-on' : ''}`} onClick={toggleSimulation} aria-label={`Simulation only: mark ${activeVehicle.id} ${locked ? 'unlocked' : 'locked'}`} title="UI simulation only"><LockKeyhole size={15} /></button></div><div className="simulation-note">Demo control only · no vehicle connection</div></aside>
            </div>
          </section>

          <section className="bottom-grid"><article className="detail-card"><div className="section-heading compact-heading"><div><h2>Vehicle overview</h2><p>Latest telemetry from {activeVehicle.id}</p></div><button className="text-button" type="button" onClick={() => setNotice('Vehicle details are sample data in this prototype.')}>View details <ArrowUpRight size={14} /></button></div><div className="detail-metrics"><div className="detail-metric"><span className="detail-icon"><Gauge size={16} /></span><span><small>Current speed</small><strong>{activeVehicle.speed} <em>km/h</em></strong></span><span className="detail-trend">{activeVehicle.speed === '0' ? 'Stationary' : 'Moving'}</span></div><div className="detail-metric"><span className="detail-icon"><Fuel size={16} /></span><span><small>Fuel level</small><strong>68 <em>%</em></strong></span><span className="detail-trend"><ArrowDownRight size={13} />−4% today</span></div><div className="detail-metric"><span className="detail-icon"><Wifi size={16} /></span><span><small>Last update</small><strong>Just now</strong></span><span className="detail-trend">GPS signal strong</span></div></div></article>
            <article className="activity-card" id="activity"><div className="section-heading compact-heading"><div><h2>Recent activity</h2><p>Events across your fleet</p></div><button className="text-button" type="button" onClick={() => setNotice('Showing the latest sample activity.')}>View all <ArrowUpRight size={14} /></button></div><div className="event-list">{events.map((event) => <div className="event-row" key={event.time}><span className={`event-marker ${event.kind === 'alert' ? 'event-marker-alert' : ''}`}>{event.kind === 'alert' ? <AlertTriangle size={13} /> : <Navigation size={12} />}</span><span className="event-copy"><strong>{event.title}</strong><small>{event.detail}</small></span><time>{event.time}</time></div>)}</div></article></section>
          <footer className="page-footer"><span><ShieldCheck size={14} />Demo environment · No live vehicle data or controls</span><span>Last synced just now <i /></span></footer>
        </div>
      </section>
    </main>
  )
}
