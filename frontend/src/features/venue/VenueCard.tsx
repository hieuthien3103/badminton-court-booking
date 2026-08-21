import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'
import { getSportById } from '../../config/sports'
import type { Venue } from '../../types'

export function VenueCard({ venue, distanceKm }: { venue: Venue; distanceKm?: number }) {
  const sport = getSportById(venue.sportIds[0])

  return (
    <Link to={`/venue/${venue.id}`}>
      <Card hoverable className="h-full group">
        <div className="relative h-48 overflow-hidden bg-slate-100">
          <ImageWithFallback src={venue.images[0]} fallbackSrc={venue.images[1]} alt={venue.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/40 to-transparent" />
          <span className="absolute left-3 top-3 inline-flex items-center rounded-md bg-white/95 px-2.5 py-1 text-xs font-bold text-amber-600 shadow-sm">
            {venue.rating.toFixed(1)} / 5 <span className="ml-1 font-medium text-slate-500">({venue.reviewCount})</span>
          </span>
        </div>
        <div className="p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="min-w-0 flex-1 font-bold text-slate-900 line-clamp-2">{venue.name}</h3>
            <span className="shrink-0"><Badge variant="success">{sport?.icon} {sport?.name ?? 'Sẵn sân'}</Badge></span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 text-sm text-slate-500">
            <p className="line-clamp-1">{venue.address}, {venue.city}</p>
            {distanceKm !== undefined && <span className="shrink-0 text-xs font-semibold text-primary-700">{distanceKm.toFixed(1)} km</span>}
          </div>
          <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
            <p className="text-xs text-slate-500">Giá từ</p>
            <p className="text-sm font-bold text-primary-700">
            Từ {venue.priceFrom.toLocaleString('vi-VN')}đ/giờ
            </p>
          </div>
        </div>
      </Card>
    </Link>
  )
}
