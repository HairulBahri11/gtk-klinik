import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Berapa usia minimal anak untuk dapat memulai terapi?',
    answer:
      'Kami melayani deteksi dini dan intervensi mulai dari usia bayi 6 bulan hingga anak usia sekolah (maksimal 12 tahun), disesuaikan dengan kebutuhan klinis masing-masing anak.',
    defaultOpen: true,
  },
  {
    question: 'Apakah harus membuat janji temu terlebih dahulu?',
    answer:
      'Ya, demi kenyamanan dan efisiensi waktu pendaftaran, Anda diwajibkan melakukan reservasi jadwal H-1 melalui WhatsApp admin kami sebelum datang ke lokasi.',
  },
  {
    question: 'Berapa durasi untuk satu kali sesi terapi?',
    answer:
      'Setiap sesi terapi (baik wicara, okupasi, maupun fisioterapi) umumnya berdurasi 45 hingga 60 menit, yang mencakup intervensi langsung dan pelaporan berkala ke orang tua.',
  },
  {
    question: 'Berapa kisaran biaya/tarif layanan?',
    answer:
      'Biaya konsultasi dan setiap sesi terapi bervariasi tergantung jenis layanan dan rekomendasi dokter. Silakan hubungi admin kami via WhatsApp untuk informasi tarif terkini secara detail.',
  },
  {
    question: 'Bagaimana alur pendaftaran pasien baru?',
    answer:
      'Hubungi admin via WhatsApp untuk reservasi jadwal, lalu datang ke klinik membawa identitas anak/orang tua. Pasien baru akan menjalani konsultasi & asesmen awal bersama dokter sebelum rencana terapi disusun.',
  },
  {
    question: 'Apakah menerima BPJS Kesehatan atau asuransi?',
    answer:
      'Saat ini layanan kami bersifat berbayar mandiri (umum). Untuk informasi kerja sama asuransi atau perusahaan tertentu, silakan tanyakan langsung kepada admin kami.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="text-sm font-bold text-teal-600 uppercase tracking-widest">Pertanyaan Umum</div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Ada Pertanyaan? Simak Informasi Berikut</h2>
        </div>

        <div className="space-y-4">
          {faqs.map(({ question, answer, defaultOpen }) => (
            <details
              key={question}
              className="group bg-white rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden"
              open={defaultOpen}
            >
              <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                <h3 className="text-base font-bold text-slate-900">{question}</h3>
                <span className="ml-1.5 flex-shrink-0 rounded-full bg-slate-100 p-1.5 text-slate-900 group-open:rotate-180 transition-transform">
                  <ChevronDown className="w-4 h-4" />
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 border-t border-slate-100 pt-4">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
