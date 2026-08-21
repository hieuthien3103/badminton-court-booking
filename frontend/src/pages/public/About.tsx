import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'

export function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <section className="border-b border-slate-200 bg-gradient-to-br from-primary-50 to-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:py-20">
            <div>
            <p className="text-sm font-bold uppercase tracking-wide text-primary-700">Về ProVenue</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Kết nối người chơi với những sân thể thao tốt nhất</h1>
            <p className="mt-5 max-w-xl leading-7 text-slate-600">ProVenue giúp việc tìm sân, xem lịch trống và đặt sân trở thành trải nghiệm đơn giản, minh bạch.</p>
            </div>
            <ImageWithFallback src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1000" fallbackSrc="/images/sports-court.svg" alt="Sân cầu lông và người chơi" className="h-64 w-full rounded-3xl object-cover shadow-xl sm:h-80" />
          </div>
        </section>
        <section className="mx-auto grid max-w-5xl gap-5 px-4 py-14 md:grid-cols-3">
          {[['01', 'Tìm sân dễ dàng', 'Khám phá sân gần bạn với thông tin và mức giá rõ ràng.'], ['02', 'Đặt lịch tức thì', 'Chọn khung giờ trống và hoàn tất đặt sân trong vài phút.'], ['03', 'Chơi hết mình', 'Tập trung vào trận đấu, mọi việc còn lại để ProVenue lo.']].map(([number, title, description]) => (
            <article key={number} className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft"><span className="text-sm font-extrabold text-primary-600">{number}</span><h2 className="mt-4 font-extrabold text-slate-900">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{description}</p></article>
          ))}
        </section>
        <section className="mx-auto max-w-5xl px-4 pb-16"><div className="grid items-center gap-8 rounded-3xl bg-primary-800 p-6 text-white sm:p-10 md:grid-cols-[.9fr_1.1fr]"><ImageWithFallback src="https://images.unsplash.com/photo-1579952363873-27f3bede9f55?w=900" fallbackSrc="/images/sports-court.svg" alt="Cộng đồng thể thao trên sân" className="h-52 w-full rounded-2xl object-cover opacity-90" /><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">Cộng đồng trước tiên</p><h2 className="mt-3 text-2xl font-extrabold">Mỗi trận đấu bắt đầu từ một lựa chọn đúng.</h2><p className="mt-3 text-sm leading-6 text-primary-100">Chúng tôi giúp người chơi tìm được không gian phù hợp để luyện tập, thi đấu và kết nối.</p></div></div></section>
      </main>
      <Footer />
    </div>
  )
}
