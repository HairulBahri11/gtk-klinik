import { useState } from 'react'
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react'
import { InstagramIcon, TikTokIcon } from './icons'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `Halo Klinik GTK, saya ${form.name} (${form.phone}). ${form.message}`
    window.open(`https://wa.me/628113106787?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <section id="kontak" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-2">Hubungi Kami</div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Kunjungi Lokasi Klinik Kami</h2>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Alamat Lengkap:</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                    Jl. Sam Ratulangi No. 31, Kel. Kepanjen, Kec. Jombang, Kabupaten Jombang, Jawa Timur 61411
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">WhatsApp / Telepon:</h4>
                  <p className="text-sm text-slate-600 mt-0.5">+62 811-3106-787</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Email Resmi:</h4>
                  <p className="text-sm text-slate-600 mt-0.5">info@klinikgtk.com</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
              <a
                href="https://instagram.com/grahatumbuhkembang.jbg"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-700 hover:text-pink-600 transition-colors"
              >
                <InstagramIcon className="w-5 h-5 text-pink-600" />
                <span className="text-xs font-medium">Instagram — @grahatumbuhkembang.jbg</span>
              </a>
              <a
                href="https://tiktok.com/@klinikgtkjombang"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-700 hover:text-slate-900 transition-colors"
              >
                <TikTokIcon className="w-5 h-5 text-slate-900" />
                <span className="text-xs font-medium">TikTok — @KlinikGTKJombang</span>
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <iframe
                src="https://maps.google.com/maps?q=Jl.%20Sam%20Ratulangi%20No.31%2C%20Jombang&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-56 sm:h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Klinik GTK Jombang"
              ></iframe>
              <a
                href="https://maps.google.com/?q=Jl.+Sam+Ratulangi+No.31+Jombang"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1 bg-white text-xs font-bold text-teal-600 hover:underline py-3 border-t border-slate-100"
              >
                Buka di Google Maps <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 rounded-3xl border border-slate-200/80 p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Kirim Pesan Langsung</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nama Orang Tua</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Contoh: Bunda Ani"
                    required
                    className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-xl px-4 py-3 text-sm transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nomor WA Aktif</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="0812345..."
                    required
                    className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-xl px-4 py-3 text-sm transition-all outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Pesan atau Keluhan Anak</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tuliskan kendala tumbuh kembang yang ingin dikonsultasikan..."
                  required
                  className="w-full bg-white border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-xl px-4 py-3 text-sm transition-all outline-none resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3.5 rounded-xl shadow-md transition-colors text-sm cursor-pointer"
              >
                Kirim Formulir Konsultasi
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
