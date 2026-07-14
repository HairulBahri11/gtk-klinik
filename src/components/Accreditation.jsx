import { ShieldCheck, Building2, HeartHandshake } from 'lucide-react'

const badges = [
  { icon: ShieldCheck, label: 'Akreditasi Kemenkes' },
  { icon: Building2, label: 'OBA Compliant Verified' },
  { icon: HeartHandshake, label: 'Ikatan Terapis Indonesia' },
]

export default function Accreditation() {
  return (
    <section id="penghargaan" className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
          Terakreditasi Resmi & Bermitra Bersama
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
          {badges.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 font-bold text-slate-700 text-lg">
              <Icon className="text-teal-500" /> {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
