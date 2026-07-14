import { useState } from 'react'
import { Maximize2 } from 'lucide-react'

const programs = [
  {
    title: 'Cek Milestone Anak',
    description: 'Deteksi dini tumbuh kembang untuk bayi & anak usia 0–5 tahun.',
    images: ['/assets/program-gtk/cek-milestone-anak.jpg'],
  },
  {
    title: 'Baby Spa & Massage',
    description: 'Pijat bayi & cek milestone lengkap untuk usia 3 bulan – 3 tahun.',
    images: ['/assets/program-gtk/baby-spa-milestone.jpeg'],
  },
  {
    title: 'Tes Kesiapan Sekolah',
    description: 'Evaluasi kesiapan anak usia 4–7 tahun sebelum masuk TK/SD.',
    images: ['/assets/program-gtk/tes-kesiapan-sekolah.jpg'],
  },
  {
    title: 'Layanan Khitan (Sunat) Anak',
    description: '5 metode khitan tersedia: konvensional, laser/cauter, smart klamp, stapler & sealer.',
    images: [
      '/assets/program-gtk/khitan-gtk-1.jpeg',
      '/assets/program-gtk/khitan-gtk-2.jpeg',
      '/assets/program-gtk/khitan-gtk-3.jpeg',
    ],
  },
]

function ProgramCard({ title, description, images }) {
  const [active, setActive] = useState(0)

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col">
      <a
        href={images[active]}
        target="_blank"
        rel="noreferrer"
        className="group relative aspect-square bg-slate-50 block"
      >
        <img src={images[active]} alt={title} className="w-full h-full object-contain p-2" />
        <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="w-4 h-4" />
        </span>
      </a>

      {images.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 py-2 bg-slate-50 border-t border-slate-100">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Lihat gambar ${i + 1}`}
              className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                i === active ? 'bg-teal-500 w-4' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>
      )}

      <div className="p-5">
        <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

export default function Programs() {
  return (
    <section id="program" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm font-bold text-teal-600 uppercase tracking-widest">Program Unggulan</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Program Layanan di Graha Tumbuh Kembang
          </h2>
          <p className="text-slate-600">
            Selain terapi tumbuh kembang, kami juga menghadirkan program pendukung berikut. Klik gambar untuk
            melihat detail lengkap.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program) => (
            <ProgramCard key={program.title} {...program} />
          ))}
        </div>
      </div>
    </section>
  )
}
