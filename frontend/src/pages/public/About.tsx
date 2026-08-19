import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'

export function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <section className="border-b border-slate-200 bg-gradient-to-br from-primary-50 to-white">
          <div className="max-w-7xl mx-auto px-4 py-16 text-center md:py-20">
            <p className="text-sm font-bold uppercase tracking-wide text-primary-700">Về ProVenue</p>
            <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900">Kết nối người chơi với những sân thể thao tốt nhất</h1>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-600">ProVenue giúp việc tìm sân, xem lịch trống và đặt sân trở thành trải nghiệm đơn giản, minh bạch.</p>
          </div>
        </section>
        <section className="max-w-5xl mx-auto grid gap-5 px-4 py-14 md:grid-cols-3">
          {[['01', 'Tìm sân dễ dàng', 'Khám phá sân gần bạn với thông tin và mức giá rõ ràng.'], ['02', 'Đặt lịch tức thì', 'Chọn khung giờ trống và hoàn tất đặt sân trong vài phút.'], ['03', 'Chơi hết mình', 'Tập trung vào trận đấu, mọi việc còn lại để ProVenue lo.']].map(([number, title, description]) => (
            <article key={number} className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft"><span className="text-sm font-extrabold text-primary-600">{number}</span><h2 className="mt-4 font-extrabold text-slate-900">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{description}</p></article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  )
}
