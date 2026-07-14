import { Stethoscope, Brain, Salad, Smile } from 'lucide-react'

const team = [
  {
    icon: Stethoscope,
    avatarClass: 'bg-teal-50 text-teal-500',
    badge: 'Dokter Spesialis Anak',
    badgeClass: 'bg-teal-100 text-teal-800',
    name: 'dr. RA. Retno Wulandari, Sp.A',
    field: 'Poli Spesialis Anak & Konsultasi Gizi',
    schedules: [
      { label: 'Jadwal Praktik', time: 'Senin - Jumat, pukul 17.00' },
      { label: 'Konsultasi Gizi (Alur Rujukan)', time: 'Senin, Selasa, Kamis, pukul 18.00 - 20.00' },
    ],
  },
  {
    icon: Brain,
    avatarClass: 'bg-purple-50 text-purple-500',
    badge: 'Dokter Spesialis Kedokteran Jiwa',
    badgeClass: 'bg-purple-100 text-purple-800',
    name: 'dr. Antina Nevy, Sp.KJ',
    field: 'Poli Psikiatri',
    schedules: [{ label: 'Jadwal Praktik', time: 'Kamis, pukul 16.00 - selesai' }],
  },
  {
    icon: Salad,
    avatarClass: 'bg-amber-50 text-amber-600',
    badge: 'Ahli Gizi & Konselor Laktasi',
    badgeClass: 'bg-amber-100 text-amber-800',
    name: 'Sri Wahyuni, S.Gz., M.Gz.',
    field: 'Poli Laktasi & Gizi',
    schedules: [{ label: 'Jadwal Praktik', time: 'Sabtu, pukul 08.30 - selesai' }],
  },
  {
    icon: Smile,
    avatarClass: 'bg-rose-50 text-rose-500',
    badge: 'Psikolog',
    badgeClass: 'bg-rose-100 text-rose-800',
    name: 'CH. Widjayanti, S.Psi., M.Psi.',
    field: 'Poli Psikolog',
    schedules: [{ label: 'Jadwal Praktik', time: 'Senin, pukul 15.30 - selesai' }],
  },
]

export default function Team() {
  return (
    <section id="tim" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm font-bold text-teal-600 uppercase tracking-widest">Tim Profesional</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Ditangani Langsung oleh Praktisi Berpengalaman
          </h2>
          <p className="text-slate-600">
            Sinergi dokter spesialis anak, psikiater, psikolog, dan ahli gizi demi hasil intervensi yang optimal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {team.map(({ icon: Icon, avatarClass, badge, badgeClass, name, field, schedules }) => (
            <div
              key={name}
              className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm flex flex-col sm:flex-row"
            >
              <div className={`w-full sm:w-36 aspect-4/3 sm:aspect-auto flex items-center justify-center flex-shrink-0 ${avatarClass}`}>
                <Icon className="w-14 h-14" strokeWidth={1.5} />
              </div>
              <div className="p-6 flex-1">
                <span
                  className={`inline-block text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded mb-2 ${badgeClass}`}
                >
                  {badge}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{name}</h3>
                <p className="text-xs text-slate-500 mb-4">{field}</p>
                <div className="space-y-2 text-xs text-slate-600 border-t border-slate-200/60 pt-3">
                  {schedules.map(({ label, time }) => (
                    <p key={label}>
                      <strong>{label}:</strong> {time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
