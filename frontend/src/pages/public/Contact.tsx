import { useState, type FormEvent } from 'react'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { ImageWithFallback } from '../../components/ui/ImageWithFallback'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-9 grid items-end gap-6 md:grid-cols-[1fr_280px]"><div><p className="text-sm font-bold uppercase tracking-wide text-primary-700">Hỗ trợ nhanh chóng</p><h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Chúng tôi có thể giúp gì cho bạn?</h1><p className="mt-3 max-w-xl text-slate-500">Gửi câu hỏi, đội ngũ ProVenue sẽ phản hồi trong thời gian sớm nhất.</p></div><ImageWithFallback src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=700" fallbackSrc="/images/sports-court.svg" alt="Người chơi thể thao trên sân" className="hidden h-36 w-full rounded-2xl object-cover md:block" /></div>
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft-md md:grid-cols-[0.8fr_1.2fr]">
          <section className="bg-primary-700 p-8 text-white"><h2 className="text-xl font-extrabold">Thông tin liên hệ</h2><p className="mt-3 text-sm leading-6 text-primary-100">Chúng tôi luôn sẵn sàng đồng hành cùng mỗi trận đấu của bạn.</p><div className="mt-10 space-y-5 text-sm"><p><span className="block text-primary-200">Email</span>support@provenue.vn</p><p><span className="block text-primary-200">Hotline</span>1900 2026</p><p><span className="block text-primary-200">Thời gian hỗ trợ</span>08:00 – 22:00 mỗi ngày</p></div></section>
          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8"><Input label="Họ tên" id="name" required placeholder="Nguyễn Văn A" /><Input label="Email" id="email" type="email" required placeholder="you@example.com" /><Input label="Nội dung" id="message" required placeholder="Bạn cần chúng tôi hỗ trợ điều gì?" /><Button type="submit" className="w-full">Gửi liên hệ</Button>{submitted && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">Cảm ơn bạn. Đội ngũ ProVenue sẽ liên hệ sớm nhất.</p>}</form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
