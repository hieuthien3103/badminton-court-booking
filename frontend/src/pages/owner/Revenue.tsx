import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import type { Venue } from '../../types'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link to={`/venue/${venue.id}`}>
      <Card hoverable>
        <div className="h-44 overflow-hidden">
          <ImageWithFallback src={venue.images[0]} fallbackSrc={venue.images[1]} alt={venue.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-slate-900 line-clamp-1">{venue.name}</h3>
            <Badge variant="primary">⭐ {venue.rating}</Badge>
          </div>
          <p className="text-sm text-slate-500 mt-1 line-clamp-1">{venue.address}, {venue.city}</p>
          <p className="text-sm font-semibold text-primary-700 mt-2">
            Từ {venue.priceFrom.toLocaleString('vi-VN')}đ/giờ
          </p>
        </div>
      </Card>
    </Link>
  )
}