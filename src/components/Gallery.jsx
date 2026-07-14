const photos = [
  {
    src: '/assets/ruang-terapi/ruang-ot.jpeg',
    alt: 'Ruang Terapi Sensori Integrasi',
    caption: 'Ruang Terapi Sensori Integrasi & Okupasi',
  },
  {
    src: '/assets/kegiatan-terapi/terapi-okupasi-1.jpg',
    alt: 'Sesi Terapi Okupasi',
    caption: 'Sesi Terapi Okupasi Berlangsung',
  },
  {
    src: '/assets/kegiatan-terapi/terapi-wicara-1.jpeg',
    alt: 'Sesi Terapi Wicara',
    caption: 'Sesi Terapi Wicara Berlangsung',
  },
  {
    src: '/assets/ruang-terapi/ruang-fisio.jpg',
    alt: 'Ruang Fisioterapi',
    caption: 'Ruang Fisioterapi Anak',
  },
  {
    src: '/assets/kegiatan-terapi/terapi-okupasi-2.jpg',
    alt: 'Latihan Motorik Kasar',
    caption: 'Latihan Motorik Kasar Anak',
  },
  {
    src: '/assets/ruang-terapi/ruang-tw.jpeg',
    alt: 'Ruang Terapi Wicara',
    caption: 'Ruang Terapi Wicara',
  },
]

export default function Gallery() {
  return (
    <section id="galeri" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm font-bold text-teal-600 uppercase tracking-widest">Galeri & Aktivitas</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Sekilas Kegiatan & Fasilitas Klinik
          </h2>
          <p className="text-slate-600">
            Dokumentasi ruang terapi yang ramah anak serta edukasi komunitas (*Seluruh publikasi foto pasien
            telah mendapatkan izin resmi dari orang tua*).
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map(({ src, alt, caption }) => (
            <div key={caption} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="overflow-hidden rounded-xl aspect-4/3 bg-slate-100">
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-xs font-semibold text-slate-700 mt-3 px-1">{caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
