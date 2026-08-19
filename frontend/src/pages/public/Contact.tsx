import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-14 w-full">
        <div className="mb-9 text-center"><p className="text-sm font-bold uppercase tracking-wide text-primary-700">Hỗ trợ nhanh chóng</p><h1 className="mt-2 text-3xl font-extrabold text-slate-900">Chúng tôi có thể giúp gì cho bạn?</h1><p className="mt-3 text-slate-500">Gửi câu hỏi, đội ngũ ProVenue sẽ phản hồi trong thời gian sớm nhất.</p></div>
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft-md md:grid-cols-[0.8fr_1.2fr]">
          <section className="bg-primary-700 p-8 text-white"><h2 className="text-xl font-extrabold">Thông tin liên hệ</h2><p className="mt-3 text-sm leading-6 text-primary-100">Chúng tôi luôn sẵn sàng đồng hành cùng mỗi trận đấu của bạn.</p><div className="mt-10 space-y-5 text-sm"><p><span className="block text-primary-200">Email</span>support@provenue.vn</p><p><span className="block text-primary-200">Hotline</span>1900 2026</p><p><span className="block text-primary-200">Thời gian hỗ trợ</span>08:00 – 22:00 mỗi ngày</p></div></section>
          <form className="space-y-5 p-8"><Input label="Họ tên" id="name" placeholder="Nguyễn Văn A" /><Input label="Email" id="email" type="email" placeholder="you@example.com" /><Input label="Nội dung" id="message" placeholder="Bạn cần chúng tôi hỗ trợ điều gì?" /><Button className="w-full">Gửi liên hệ →</Button></form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
