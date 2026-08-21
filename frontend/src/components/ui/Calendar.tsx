interface CalendarProps {
  selectedDate: Date
  onSelectDate: (date: Date) => void
}

export function Calendar({ selectedDate, onSelectDate }: CalendarProps) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i)
    return d
  })

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {days.map((d) => {
        const isSelected = d.toDateString() === selectedDate.toDateString()
        return (
          <button
            key={d.toISOString()}
            type="button"
            onClick={() => onSelectDate(d)}
            aria-pressed={isSelected}
            className={`flex flex-col items-center justify-center min-w-16 py-3 rounded-control border transition-colors ${
              isSelected
                ? 'bg-primary-600 text-white border-primary-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-primary-300'
            }`}
          >
            <span className="text-xs">{d.toLocaleDateString('vi-VN', { weekday: 'short' })}</span>
            <span className="text-lg font-semibold">{d.getDate()}</span>
          </button>
        )
      })}
    </div>
  )
}