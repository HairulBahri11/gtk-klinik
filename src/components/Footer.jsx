export default function Footer({ onOpenPrivacy, onOpenTerms }) {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-700">
              <img src="/assets/logo-gtk.jpeg" alt="Logo Graha Tumbuh Kembang" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-white tracking-tight">Klinik GTK Jombang</span>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-medium">
            <button type="button" onClick={onOpenPrivacy} className="hover:text-white transition-colors cursor-pointer">
              Kebijakan Privasi (UU PDP 2022)
            </button>
            <button type="button" onClick={onOpenTerms} className="hover:text-white transition-colors cursor-pointer">
              Syarat & Ketentuan Layanan
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-500">
          <p>&copy; 2026 PT Cahaya Tunas Medika — Graha Tumbuh Kembang (Klinik GTK)</p>
          <p>Kepatuhan Regulasi Medis & Perlindungan Data Pasien Berdasarkan Hukum Indonesia.</p>
        </div>
      </div>
    </footer>
  )
}
