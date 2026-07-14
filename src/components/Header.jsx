import { Phone } from "lucide-react";

const navLinks = [
  { href: "#tentang", label: "Tentang Kami" },
  { href: "#layanan", label: "Layanan & Kondisi" },
  // { href: '#program', label: 'Program' },
  { href: "#tim", label: "Tim Dokter" },
  { href: "#galeri", label: "Galeri" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontak", label: "Kontak" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#beranda" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl overflow-hidden shadow-md shadow-teal-500/20 group-hover:scale-105 transition-all border border-slate-100">
            <img
              src="/assets/logo-gtk.jpeg"
              alt="Logo Graha Tumbuh Kembang"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-bold text-lg text-slate-900 block leading-tight tracking-tight">
              Klinik GTK
            </span>
            <span className="text-xs text-slate-500 block">
              Graha Tumbuh Kembang
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6 font-medium text-sm text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-teal-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-4">
          <div className="text-right text-xs text-slate-500 hidden lg:block">
            <span className="block font-medium text-slate-700">
              Jam Operasional:
            </span>
            <span>Senin - Sabtu (08:00 - 16:00)</span>
          </div>
          <a
            href="https://wa.me/628113106787"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all transform hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4" />
            Hubungi Kami
          </a>
        </div>
      </div>
    </header>
  );
}
