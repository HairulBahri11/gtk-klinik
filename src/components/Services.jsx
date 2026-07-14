import { Stethoscope, MessageCircle, Accessibility, Activity, Smile } from 'lucide-react'

const services = [
  {
    icon: Stethoscope,
    title: 'Konsultasi Dokter & Asesmen',
    description:
      'Pemeriksaan menyeluruh untuk mendeteksi secara presisi indikasi keterlambatan atau gangguan tumbuh kembang sejak awal.',
    benefit: 'Deteksi dini & rencana terapi akurat',
  },
  {
    icon: MessageCircle,
    title: 'Terapi Wicara (Speech Therapy)',
    description:
      'Membantu mengoptimalkan kemampuan komunikasi verbal/non-verbal, mengatasi gangguan artikulasi, serta problem makan/menelan.',
    benefit: 'Melatih artikulasi & kelancaran bicara',
  },
  {
    icon: Accessibility,
    title: 'Terapi Okupasi & Sensori Integrasi',
    description:
      'Melatih kemandirian aktivitas harian (makan, menulis) serta menyelaraskan respons anak terhadap rangsangan indra di sekitarnya.',
    benefit: 'Fokus, regulasi diri & motorik halus',
  },
  {
    icon: Activity,
    title: 'Fisioterapi Anak',
    description:
      'Fokus pada stimulasi perkembangan motorik kasar, kekuatan otot, serta keseimbangan postur tubuh anak secara optimal.',
    benefit: 'Mempercepat kemampuan jalan, duduk & merangkak',
  },
  {
    icon: Smile,
    title: 'Psikologi Anak & Terapi Perilaku',
    description:
      'Membantu anak memahami emosi, memodifikasi perilaku maladaktif, serta membangun interaksi sosial yang sehat dengan lingkungan.',
    benefit: 'Kematangan emosi & adaptasi sosial',
  },
]

const conditions = [
  'Speech Delay (Keterlambatan Bicara)',
  'Autisme (ASD)',
  'ADHD / GPPH',
  'GDD (Global Developmental Delay)',
  'Gangguan Proses Sensorik',
  'Keterlambatan Motorik',
  'Down Syndrome',
  'Cerebral Palsy',
]

export default function Services() {
  return (
    <section id="layanan" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm font-bold text-teal-600 uppercase tracking-widest">Layanan Komprehensif</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Terapi Terintegrasi Sesuai Kebutuhan Si Kecil
          </h2>
          <p className="text-slate-600">
            Kami menyediakan berbagai program terapi yang dirancang khusus untuk membantu mengatasi tantangan
            perkembangan anak.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, description, benefit }) => (
            <div
              key={title}
              className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-6 font-bold">
                <Icon />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{description}</p>
              <span className="inline-block text-xs bg-slate-100 font-medium px-2.5 py-1 rounded-md text-slate-600">
                Manfaat: {benefit}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-teal-900 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-4xl">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Kondisi Klinis yang Kami Tangani:</h3>
            <p className="text-teal-100 text-sm sm:text-base leading-relaxed mb-6">
              Tim ahli kami berpengalaman dalam menangani berbagai tantangan perkembangan seperti:
            </p>
            <div className="flex flex-wrap gap-2">
              {conditions.map((condition) => (
                <span
                  key={condition}
                  className="px-3.5 py-1.5 bg-white/10 backdrop-blur-sm rounded-xl text-sm font-medium border border-white/10"
                >
                  {condition}
                </span>
              ))}
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-teal-800 rounded-full blur-2xl opacity-50"></div>
        </div>
      </div>
    </section>
  )
}
