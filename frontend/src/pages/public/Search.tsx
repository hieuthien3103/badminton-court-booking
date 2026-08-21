import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { VenueCard } from '../../features/venue/VenueCard'
import { venues } from '../../mocks/venues'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { sports } from '../../config/sports'
import { GoogleLocationPicker } from '../../components/ui/GoogleLocationPicker'

type Coordinates = { latitude: number; longitude: number; label: string }
type SortOption = 'nearest' | 'rating' | 'price-low' | 'price-high'

const defaultLocation: Coordinates = {
  latitude: 10.7769,
  longitude: 106.7009,
  label: 'Quận 1, Hồ Chí Minh',
}

function getDistanceKm(from: Coordinates, latitude: number, longitude: number) {
  const toRadians = (value: number) => (value * Math.PI) / 180
  const earthRadiusKm = 6371
  const deltaLatitude = toRadians(latitude - from.latitude)
  const deltaLongitude = toRadians(longitude - from.longitude)
  const a = Math.sin(deltaLatitude / 2) ** 2
    + Math.cos(toRadians(from.latitude)) * Math.cos(toRadians(latitude)) * Math.sin(deltaLongitude / 2) ** 2

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function Search() {
  const [searchParams] = useSearchParams()
  const [selectedSport, setSelectedSport] = useState(searchParams.get('sport') ?? 'all')
  const [keyword, setKeyword] = useState(searchParams.get('keyword') ?? '')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [maxDistance, setMaxDistance] = useState(25)
  const [sortBy, setSortBy] = useState<SortOption>('nearest')
  const [location, setLocation] = useState<Coordinates>(defaultLocation)
  const [isLocating, setIsLocating] = useState(false)
  const [locationError, setLocationError] = useState('')
  const [mapLocation, setMapLocation] = useState({ address: defaultLocation.label, latitude: defaultLocation.latitude, longitude: defaultLocation.longitude })
  const [selectedDate, setSelectedDate] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6

  const venuesWithDistance = useMemo(() => {
    const minimum = Number(minPrice) || 0
    const maximum = Number(maxPrice) || Number.POSITIVE_INFINITY
    const normalizedKeyword = keyword.trim().toLocaleLowerCase('vi-VN')

    return venues
      .map((venue) => ({ venue, distanceKm: getDistanceKm(location, venue.latitude, venue.longitude) }))
      .filter(({ venue, distanceKm }) => (
        (selectedSport === 'all' || venue.sportIds.includes(selectedSport))
        && venue.priceFrom >= minimum
        && venue.priceFrom <= maximum
        && (maxDistance === 25 || distanceKm <= maxDistance)
        && (!normalizedKeyword || `${venue.name} ${venue.address} ${venue.city}`.toLocaleLowerCase('vi-VN').includes(normalizedKeyword))
      ))
      .sort((first, second) => {
        if (sortBy === 'rating') return second.venue.rating - first.venue.rating
        if (sortBy === 'price-low') return first.venue.priceFrom - second.venue.priceFrom
        if (sortBy === 'price-high') return second.venue.priceFrom - first.venue.priceFrom
        return first.distanceKm - second.distanceKm
      })
  }, [keyword, location, maxDistance, maxPrice, minPrice, selectedSport, sortBy])

  useEffect(() => {
    setCurrentPage(1)
  }, [keyword, maxDistance, maxPrice, minPrice, selectedSport, sortBy, location])

  const pageCount = Math.max(1, Math.ceil(venuesWithDistance.length / pageSize))
  const visibleVenues = venuesWithDistance.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setLocationError('Trình duyệt của bạn không hỗ trợ định vị.')
      return
    }

    setIsLocating(true)
    setLocationError('')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const nextLocation = { address: 'Vị trí hiện tại của bạn', latitude: coords.latitude, longitude: coords.longitude }
        setMapLocation(nextLocation)
        setLocation({ latitude: coords.latitude, longitude: coords.longitude, label: nextLocation.address })
        setIsLocating(false)
      },
      () => {
        setLocationError('Không thể lấy vị trí. Đang hiển thị gợi ý quanh Quận 1.')
        setIsLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-primary-700">Khám phá sân</p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Tìm sân phù hợp với bạn</h1>
          <p className="mt-2 text-slate-500">Lọc theo môn, mức giá và khoảng cách để tìm sân lý tưởng.</p>
        </div>

        <form onSubmit={(event) => event.preventDefault()} className="mb-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-[1fr_190px_auto]">
          <Input aria-label="Tên sân hoặc khu vực" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Tên sân hoặc khu vực" />
          <Input aria-label="Ngày chơi" type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} />
          <Button className="h-[46px] px-7" type="submit">Tìm sân</Button>
        </form>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="order-2 lg:order-1">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-extrabold text-slate-900">Gợi ý sân gần bạn</p><p className="mt-1 text-sm text-slate-500">Tìm thấy <span className="font-bold text-slate-800">{venuesWithDistance.length} sân</span> phù hợp</p></div><span className="rounded-md bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-700">⌖ {location.label}</span></div>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
              {visibleVenues.map(({ venue, distanceKm }) => (
                <VenueCard key={venue.id} venue={venue} distanceKm={distanceKm} />
              ))}
              {venuesWithDistance.length === 0 && <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-500">Chưa tìm thấy sân phù hợp. Hãy nới rộng khoảng giá hoặc bán kính tìm kiếm.</div>}
            </div>
            {venuesWithDistance.length > 0 && <nav aria-label="Phân trang danh sách sân" className="mt-8 flex items-center justify-center gap-2"><button type="button" disabled={currentPage === 1} onClick={() => setCurrentPage((page) => page - 1)} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40">Trước</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => <button key={page} type="button" aria-current={page === currentPage ? 'page' : undefined} onClick={() => setCurrentPage(page)} className={`min-h-11 min-w-11 rounded-lg border text-sm font-bold ${page === currentPage ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300'}`}>{page}</button>)}<button type="button" disabled={currentPage === pageCount} onClick={() => setCurrentPage((page) => page + 1)} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40">Sau</button></nav>}
          </section>

          <aside className="order-1 rounded-xl border border-slate-200 bg-white p-5 shadow-soft lg:order-2 lg:sticky lg:top-24">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div><p className="font-extrabold text-slate-900">Bộ lọc</p><p className="mt-1 text-xs text-slate-500">Tinh chỉnh kết quả tìm kiếm</p></div>
              <button type="button" onClick={() => { setMinPrice(''); setMaxPrice(''); setMaxDistance(25); setSortBy('nearest') }} className="text-xs font-bold text-primary-700 hover:text-primary-800">Đặt lại</button>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="sort" className="mb-1.5 block text-sm font-semibold text-slate-700">Sắp xếp theo</label>
                <select id="sort" value={sortBy} onChange={(event) => setSortBy(event.target.value as SortOption)} className="h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-400">
                  <option value="nearest">Gần bạn nhất</option>
                  <option value="rating">Đánh giá cao nhất</option>
                  <option value="price-low">Giá thấp đến cao</option>
                  <option value="price-high">Giá cao đến thấp</option>
                </select>
              </div>
              <div className="border-t border-slate-100 pt-5">
                <p className="mb-3 text-sm font-semibold text-slate-700">Môn thể thao</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setSelectedSport('all')} className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${selectedSport === 'all' ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-primary-300'}`}>Tất cả</button>
                  {sports.map((sport) => (
                    <button type="button" key={sport.id} onClick={() => setSelectedSport(sport.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${selectedSport === sport.id ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-primary-300'}`}>{sport.icon} {sport.name}</button>
                  ))}
                </div>
              </div>
              <div className="border-t border-slate-100 pt-5">
                <label htmlFor="min-price" className="mb-2 block text-sm font-semibold text-slate-700">Khoảng giá (đ/giờ)</label>
                <div className="grid grid-cols-2 gap-2">
                  <Input id="min-price" aria-label="Giá tối thiểu" type="number" min="0" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="Từ" />
                  <Input aria-label="Giá tối đa" type="number" min="0" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="Đến" />
                </div>
              </div>
              <div className="border-t border-slate-100 pt-5">
                <div className="mb-2 flex justify-between gap-2 text-sm font-semibold text-slate-700"><label htmlFor="distance">Khoảng cách</label><span className="text-primary-700">{maxDistance === 25 ? 'Không giới hạn' : `≤ ${maxDistance} km`}</span></div>
                <input id="distance" aria-label="Khoảng cách tối đa" className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-primary-600" type="range" min="1" max="25" value={maxDistance} onChange={(event) => setMaxDistance(Number(event.target.value))} />
              </div>
              <div className="border-t border-slate-100 pt-5">
                <Button type="button" variant="outline" onClick={useCurrentLocation} disabled={isLocating} className="h-[46px] w-full">{isLocating ? 'Đang xác định...' : '⌖ Dùng vị trí hiện tại'}</Button>
                <p className={`mt-2 text-xs leading-5 ${locationError ? 'text-amber-600' : 'text-slate-500'}`}>{locationError || `Đang gợi ý sân gần ${location.label}.`}</p>
              </div>
              <div className="border-t border-slate-100 pt-5">
                <details className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-700">Vị trí tìm sân <span className="text-xs font-bold text-primary-700 group-open:hidden">Mở bản đồ</span><span className="hidden text-xs font-bold text-primary-700 group-open:inline">Thu gọn</span></summary>
                  <p className="mt-2 text-xs leading-5 text-slate-500">Ô phía trên tìm theo tên sân hoặc khu vực. Bản đồ dùng để thay đổi vị trí và bán kính tìm sân.</p>
                  <div className="mt-3"><GoogleLocationPicker value={mapLocation} onChange={(nextLocation) => {
                    setMapLocation(nextLocation)
                    setLocation({ latitude: nextLocation.latitude, longitude: nextLocation.longitude, label: nextLocation.address || 'Vị trí đã chọn' })
                  }} /></div>
                </details>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}
