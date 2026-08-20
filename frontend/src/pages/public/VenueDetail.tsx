import { useParams } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { Button } from '../../components/ui/Button'
import { getVenueById } from '../../mocks/venues'
import { CourtTimeGrid } from '../../features/booking/CourtTimeGrid'
import { timeSlots, timeSlotHours, timeSlotCourts } from '../../mocks/timeSlots'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'

export function VenueDetail() {
  const { id } = useParams()
  const venue = getVenueById(id ?? '')

  if (!venue) {
    return (
      <div>
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 py-16 text-center text-slate-500">
          Không tìm thấy sân.
        </main>
        <Footer />
      </div>
    )
  }


  return (
    <div>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-16 w-full">
        <ImageWithFallback src={venue.images[0]} fallbackSrc={venue.images[1]} alt={venue.name} className="w-full h-72 object-cover rounded-card" />
        <div className="mt-6 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{venue.name}</h1>
            <p className="text-slate-500 mt-1">{venue.address}, {venue.city}</p>
          </div>
          <Button>Đặt sân ngay</Button>
        </div>
        <p className="text-slate-700 mt-6">{venue.description}</p>
        <div className="mt-8">
  <CourtTimeGrid
    slots={timeSlots}
    courts={timeSlotCourts}
    hours={timeSlotHours}
    pricePerHour={venue.priceFrom}
    onConfirm={(selected) => {
      console.log('Slots đã chọn:', selected)
      // TODO: điều hướng sang trang Payment kèm dữ liệu đã chọn
    }}
  />
</div>
      </main>
      <Footer />
    </div>
  )
}