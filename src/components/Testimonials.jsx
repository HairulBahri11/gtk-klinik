import { ArrowUpRight } from 'lucide-react'

const avatarPalette = [
  { bg: 'bg-teal-100', text: 'text-teal-700' },
  { bg: 'bg-amber-100', text: 'text-amber-700' },
  { bg: 'bg-rose-100', text: 'text-rose-700' },
  { bg: 'bg-sky-100', text: 'text-sky-700' },
  { bg: 'bg-purple-100', text: 'text-purple-700' },
  { bg: 'bg-emerald-100', text: 'text-emerald-700' },
]

const testimonials = [
  {
    name: 'Nur Faridhah',
    quote: 'Tempat terapi anak yang bagus, terapisnya ramah dan sabar sekali, terpercaya.',
  },
  {
    name: 'Ririn Uktarini',
    quote:
      'Alhamdulillah sudah beberapa tahun kerja sama dengan PAUDIT CERIA, Gambiran, Mojoagung, sangat support tumbuh kembang anak. Terimakasih atas kerjasamanya 🥰',
  },
  {
    name: 'Fery Andrika',
    quote: 'Pelayanan the best.',
  },
  {
    name: 'Andi Canva',
    quote: 'Cukup baik pelayanannya, antri gak lama, mbak-mbaknya ramah.',
  },
  {
    name: 'Muhammad Yusuf',
    quote:
      'Tempatnya nyaman, petugasnya ramah, dokternya juga ramah, dijelaskan dengan detail kondisi anak saya.',
  },
  {
    name: 'Farel Dwi Febriansyah',
    quote: 'Terapisnya cukup ramah dan sabar.',
  },
  {
    name: 'Debi Agus',
    quote:
      'Untuk sekelas pemeriksaan pada anak atau balita, tempat ini adalah salah satu tempat yang cukup perlu dikunjungi untuk memeriksakan anak-anak kita, tempatnya nyaman.',
  },
  {
    name: 'Vadeela Yulianto',
    quote: 'Terapisnya baik-baik, mbak petugasnya ramah. Terimakasih Graha Tumbuh Kembang.',
  },
  {
    name: 'Mas Huri',
    quote: 'Responnya cepat, pelayanannya bagus.',
  },
  {
    name: 'Zhafran Kamil',
    quote: 'Pelayanan bagus, fisioterapisnya juga ramah dan edukatif sekali 👍',
  },
  {
    name: 'Lutfi Ardi Firmansyah',
    quote:
      'Klinik anak paling recommended di Jombang, dari petugas, dokter dan terapisnya ramah-ramah, terima kasih Graha Tumbuh Kembang sudah banyak membantu. 🙏🔥',
  },
]

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm font-bold text-teal-600 uppercase tracking-widest">Testimoni</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Kisah Sukses dari Orang Tua Hebat
          </h2>
          <p className="text-slate-600">Ulasan asli dari orang tua & pasien Graha Tumbuh Kembang di Google.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, quote }, index) => {
            const { bg, text } = avatarPalette[index % avatarPalette.length]
            return (
              <div key={name} className="p-6 rounded-3xl bg-slate-50 border border-slate-200/60 relative">
                <span className="text-6xl text-teal-200 absolute right-6 top-2 font-serif select-none">&ldquo;</span>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 relative z-10">{quote}</p>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${bg} ${text}`}
                  >
                    {name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{name}</h4>
                    <p className="text-[11px] text-slate-400">Ulasan Google</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://maps.google.com/?q=Jl.+Sam+Ratulangi+No.31+Jombang"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-bold text-teal-600 hover:underline"
          >
            Lihat semua ulasan di Google <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
