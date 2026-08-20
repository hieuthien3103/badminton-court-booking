import { useEffect, useState } from 'react'
import { CircleMarker, MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import type { LeafletMouseEvent } from 'leaflet'
import 'leaflet/dist/leaflet.css'

type Coordinates = { address: string; latitude: number; longitude: number }

type LocationPickerProps = {
  value?: Coordinates
  onChange: (location: Coordinates) => void
}

const defaultLocation = { latitude: 10.7769, longitude: 106.7009 }

async function reverseGeocode(latitude: number, longitude: number) {
  const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=vi`)
  if (!response.ok) throw new Error('Không thể lấy địa chỉ')
  const result = await response.json()
  return result.display_name ?? ''
}

async function searchAddress(query: string) {
  const response = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=vn&accept-language=vi&q=${encodeURIComponent(query)}`)
  if (!response.ok) throw new Error('Không thể tìm địa chỉ')
  return response.json() as Promise<Array<{ display_name: string; lat: string; lon: string }>>
}

function MapLocationEvents({ onSelect }: { onSelect: (event: LeafletMouseEvent) => void }) {
  useMapEvents({ click: onSelect })
  return null
}

function MapViewport({ latitude, longitude }: { latitude: number; longitude: number }) {
  const map = useMap()

  useEffect(() => {
    map.setView([latitude, longitude], 16, { animate: true })
  }, [latitude, longitude, map])

  return null
}

export function GoogleLocationPicker({ value, onChange }: LocationPickerProps) {
  const location = value ?? { address: '', ...defaultLocation }
  const [query, setQuery] = useState(location.address)
  const [suggestions, setSuggestions] = useState<Array<{ display_name: string; lat: string; lon: string }>>([])
  const [isSearching, setIsSearching] = useState(false)
  const [message, setMessage] = useState('')

  async function chooseCoordinates(latitude: number, longitude: number, address = '') {
    try {
      const resolvedAddress = address || await reverseGeocode(latitude, longitude)
      setQuery(resolvedAddress)
      onChange({ address: resolvedAddress, latitude, longitude })
      setMessage('')
    } catch {
      setMessage('Không lấy được tên địa chỉ. Bạn có thể nhập địa chỉ thủ công.')
      onChange({ address: query, latitude, longitude })
    }
  }

  async function handleSearch() {
    if (!query.trim()) return
    setIsSearching(true)
    setMessage('')
    try {
      setSuggestions(await searchAddress(query.trim()))
    } catch {
      setMessage('Không tìm được địa chỉ. Bạn có thể chọn trực tiếp trên bản đồ.')
    } finally {
      setIsSearching(false)
    }
  }

  function handleMapClick(event: LeafletMouseEvent) {
    void chooseCoordinates(event.latlng.lat, event.latlng.lng)
  }

  return <div className="sm:col-span-2"><label className="block text-sm font-semibold text-slate-700">Địa chỉ sân</label><div className="mt-2 flex gap-2"><input required value={query} onChange={(event) => { setQuery(event.target.value); onChange({ ...location, address: event.target.value }) }} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); void handleSearch() } }} className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 font-normal outline-none focus:border-primary-500" placeholder="Nhập địa chỉ cần tìm" /><button type="button" onClick={() => void handleSearch()} disabled={isSearching} className="rounded-lg bg-primary-600 px-4 text-sm font-bold text-white hover:bg-primary-700 disabled:opacity-60">{isSearching ? 'Đang tìm' : 'Tìm'}</button></div>{suggestions.length > 0 && <div className="relative z-20"><div className="absolute inset-x-0 top-1 divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">{suggestions.map((suggestion) => <button key={`${suggestion.lat}-${suggestion.lon}`} type="button" onClick={() => { setSuggestions([]); void chooseCoordinates(Number(suggestion.lat), Number(suggestion.lon), suggestion.display_name) }} className="block w-full px-3 py-2.5 text-left text-sm text-slate-700 hover:bg-primary-50">{suggestion.display_name}</button>)}</div></div>}<div className="mt-3 h-52 overflow-hidden rounded-lg border border-slate-200"><MapContainer center={[location.latitude, location.longitude]} zoom={14} scrollWheelZoom className="h-full w-full"><TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /><MapViewport latitude={location.latitude} longitude={location.longitude} /><MapLocationEvents onSelect={handleMapClick} /><CircleMarker center={[location.latitude, location.longitude]} radius={10} pathOptions={{ color: '#047857', fillColor: '#10b981', fillOpacity: 0.9 }} /></MapContainer></div><p className="mt-1.5 text-xs text-slate-500">OpenStreetMap miễn phí. Chọn gợi ý hoặc bấm trực tiếp trên bản đồ để xác định vị trí sân.</p>{message && <p className="mt-1.5 text-xs text-amber-700">{message}</p>}</div>
}
