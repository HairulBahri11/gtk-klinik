import { Target, Compass, CheckCircle2 } from "lucide-react";

const highlights = [
  "Tim multidisiplin ahli & bersertifikasi",
  "Pendekatan terapi personal yang disesuaikan dengan kebutuhan anak",
  "Ruang terapi yang luas, steril, aman, dan ramah anak",
];

export default function About() {
  return (
    <section id="tentang" className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="text-sm font-bold text-teal-600 uppercase tracking-widest">
              Tentang Kami
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Dedikasi Penuh untuk Senyuman dan Tumbuh Kembang Optimal
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Berawal dari kepedulian mendalam terhadap masa depan anak-anak,
              Klinik GTK — yang dikelola oleh {""}
              <strong>PT Cahaya Tunas Medika</strong> — hadir sebagai pusat
              intervensi dini yang terintegrasi di Jombang. Kami memahami bahwa
              setiap anak itu unik dan memiliki ritme perkembangannya tersendiri
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4 text-teal-500" /> Visi Kami
                </h3>
                <p className="text-sm text-slate-600">
                  Menjadi pusat tumbuh kembang anak terkemuka yang humanis,
                  terpercaya, dan berstandar global.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-teal-500" /> Misi Kami
                </h3>
                <p className="text-sm text-slate-600">
                  Menyediakan layanan asesmen akurat dan terapi intensif
                  berbasis bukti ilmiah dengan pendekatan penuh kasih sayang.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-semibold text-slate-900 mb-3">
                Keunggulan Utama Kami:
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0" />{" "}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-slate-100 rounded-3xl aspect-4/3 overflow-hidden border border-slate-200 shadow-inner">
            <img
              src="/assets/suasana-lobby.jpeg"
              alt="Suasana Lobby Klinik GTK Saat Pelayanan"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
