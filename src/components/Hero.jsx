import { Award, MessageSquare } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-teal-50/40 via-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
              Mitra Terpercaya Tumbuh Kembang Anak
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-none mb-6">
              Optimalkan Potensi Si Kecil Sejak{" "}
              <span className="text-teal-500">Dini</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Klinik spesialis yang menghadirkan layanan pemeriksaan,
              asesmen, dan terapi komprehensif oleh tim ahli profesional.
              Klinik GTK dikelola oleh <strong>PT Cahaya Tunas Medika</strong>,
              demi mendukung masa depan cerah buah hati Anda.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#layanan"
                className="inline-flex items-center justify-center bg-teal-500 hover:bg-teal-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-teal-500/20 hover:shadow-teal-500/30 transition-all text-center"
              >
                Lihat Layanan Terapi
              </a>
              <a
                href="https://wa.me/628113106787"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold px-8 py-4 rounded-2xl shadow-sm hover:bg-slate-50 transition-all text-center"
              >
                <MessageSquare className="w-5 h-5 text-emerald-500" />
                Konsultasi via WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-4/3 sm:aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-2xl relative group border-4 border-white">
                <img
                  src="/assets/gedung-depan.jpeg"
                  alt="Gedung Klinik GTK Tampak Depan"
                  className="w-full h-full object-cover object-[50%_35%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                  <Award />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">
                    Akreditasi
                  </p>
                  <p className="text-sm font-bold text-slate-950">
                    Fasilitas Resmi OBA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
