import { useState, useMemo } from 'react'
import type { TimeSlot, SlotStatus } from '../../types'
import { Button } from '../../components/ui/Button'

interface CourtTimeGridProps {
  slots: TimeSlot[]
  courts: { id: string; name: string }[]
  hours: string[]
  pricePerHour: number
  onConfirm: (selected: { courtId: string; courtName: string; time: string }[]) => void
}

const statusStyle: Record<SlotStatus, string> = {
  available: 'bg-white border-slate-200 hover:border-primary-400 hover:bg-primary-50 cursor-pointer',
  booked: 'bg-red-100 border-red-200 text-red-400 cursor-not-allowed',
  locked: 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed',
  event: 'bg-amber-100 border-amber-300 text-amber-600 cursor-not-allowed',
}

const legend: { status: SlotStatus; label: string }[] = [
  { status: 'available', label: 'Trống' },
  { status: 'booked', label: 'Đã đặt' },
  { status: 'locked', label: 'Khoá' },
  { status: 'event', label: 'Sự kiện' },
]

export function CourtTimeGrid({ slots, courts, hours, pricePerHour, onConfirm }: CourtTimeGridProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [activePeriod, setActivePeriod] = useState(0)

  const key = (courtId: string, time: string) => `${courtId}|${time}`
  const periodSize = 12
  const periods = Array.from({ length: Math.ceil(hours.length / periodSize) }, (_, index) => {
    const start = index * periodSize
    const end = Math.min(start + periodSize, hours.length)
    return { label: `${hours[start]} – ${end === hours.length ? '24:00' : hours[end]}`, start, end }
  })
  const visibleHours = hours.slice(activePeriod * periodSize, (activePeriod + 1) * periodSize)

  const slotMap = useMemo(() => {
    const map = new Map<string, TimeSlot>()
    slots.forEach((s) => map.set(key(s.courtId, s.time), s))
    return map
  }, [slots])

  function toggleSlot(slot: TimeSlot) {
    if (slot.status !== 'available') return
    const k = key(slot.courtId, slot.time)
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(k)) {
        next.delete(k)
      } else {
        next.add(k)
      }
      return next
    })
  }

  const selectedCount = selected.size
  const total = (selectedCount * pricePerHour) / 2
  const isBookingDurationValid = useMemo(() => {
    if (selectedCount < 2) return false

    const selectedIndexesByCourt = new Map<string, number[]>()
    selected.forEach((selectedKey) => {
      const [courtId, time] = selectedKey.split('|')
      const timeIndex = hours.indexOf(time)
      if (timeIndex === -1) return
      const indexes = selectedIndexesByCourt.get(courtId) ?? []
      indexes.push(timeIndex)
      selectedIndexesByCourt.set(courtId, indexes)
    })

    return Array.from(selectedIndexesByCourt.values()).every((indexes) => {
      indexes.sort((first, second) => first - second)
      let consecutiveSlots = 1
      for (let index = 1; index < indexes.length; index += 1) {
        if (indexes[index] === indexes[index - 1] + 1) {
          consecutiveSlots += 1
        } else {
          if (consecutiveSlots < 2) return false
          consecutiveSlots = 1
        }
      }
      return consecutiveSlots >= 2
    })
  }, [hours, selected, selectedCount])

  function handleConfirm() {
    if (!isBookingDurationValid) return
    const list = Array.from(selected).map((k) => {
      const [courtId, time] = k.split('|')
      const courtName = courts.find((c) => c.id === courtId)?.name ?? ''
      return { courtId, courtName, time }
    })
    onConfirm(list)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft-md sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-slate-900">Đặt lịch theo sân — trực quan</h3>
          <p className="mt-1 text-xs text-slate-500">Khung giờ từ 00:00 đến 24:00, mỗi ô tương ứng 30 phút.</p>
        </div>
        <div className="flex gap-4 text-xs text-slate-500">
          {legend.map((l) => (
            <div key={l.status} className="flex items-center gap-1.5">
              <span className={`h-3 w-3 rounded-sm border ${statusStyle[l.status]}`} aria-hidden="true" />
              {l.label}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {periods.map((period, index) => (
          <button
            key={period.label}
            type="button"
            onClick={() => setActivePeriod(index)}
            className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-bold transition ${activePeriod === index ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-primary-300'}`}
          >
            {period.label}
          </button>
        ))}
      </div>

      <div className="min-w-0 overflow-x-auto">
        <table className="border-collapse w-full text-sm">
          <thead>
            <tr>
              <th className="sticky left-0 bg-white text-left text-slate-500 font-medium px-3 py-2 min-w-[90px]">
                Sân \ Giờ
              </th>
              {visibleHours.map((h) => (
                <th key={h} className="text-slate-500 font-medium px-2 py-2 text-center min-w-[64px]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {courts.map((court) => (
              <tr key={court.id}>
                <td className="sticky left-0 bg-white font-medium text-slate-700 px-3 py-1.5">
                  {court.name}
                </td>
                {visibleHours.map((h) => {
                  const slot = slotMap.get(key(court.id, h))
                  if (!slot) return <td key={h} />
                  const isSelected = selected.has(key(court.id, h))
                  return (
                    <td key={h} className="p-1">
                      <button
                        onClick={() => toggleSlot(slot)}
                        disabled={slot.status !== 'available'}
                        aria-label={`${court.name}, ${h}, ${slot.status === 'available' ? 'còn trống' : slot.status === 'booked' ? 'đã đặt' : slot.status === 'locked' ? 'đã khóa' : 'sự kiện'}`}
                        aria-pressed={isSelected}
                        className={`h-10 w-full rounded-md border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-1
                          ${isSelected ? 'bg-primary-600 border-primary-600 text-white' : statusStyle[slot.status]}
                        `}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedCount > 0 && (
        <div className="sticky bottom-2 z-10 mt-5 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white/95 pt-4 backdrop-blur sm:static sm:border-0 sm:border-t sm:pt-4">
          <div>
            <p className="text-sm text-slate-500">Đã chọn {selectedCount} khung giờ</p>
            <p className="text-lg font-semibold text-primary-700">
              Tạm tính: {total.toLocaleString('vi-VN')}đ
            </p>
            {!isBookingDurationValid && <p className="mt-1 text-xs font-medium text-amber-700">Mỗi lượt đặt cần tối thiểu 2 khung liên tiếp (1 giờ) trên cùng một sân.</p>}
          </div>
          <Button onClick={handleConfirm} disabled={!isBookingDurationValid}>Tiếp tục thanh toán →</Button>
        </div>
      )}
    </div>
  )
}
