import Modal from './Modal'

export default function PrivacyModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Kebijakan Privasi"
      subtitle="Sesuai Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)"
    >
      <p>
        Klinik GTK Jombang ("Klinik") menghargai dan berkomitmen melindungi privasi data pribadi pasien, orang
        tua/wali, dan pengunjung website ini.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">1. Data yang Kami Kumpulkan</h4>
      <p>
        Nama orang tua/wali dan anak, nomor WhatsApp/telepon, alamat email, serta informasi keluhan atau kondisi
        tumbuh kembang anak yang disampaikan melalui formulir kontak, WhatsApp, atau saat pendaftaran di klinik.
        Foto/video dokumentasi kegiatan hanya digunakan dengan izin tertulis dari orang tua/wali.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">2. Tujuan Penggunaan Data</h4>
      <p>
        Data digunakan untuk keperluan penjadwalan, komunikasi konsultasi/terapi, pencatatan rekam medis, serta
        peningkatan mutu layanan. Kami tidak menjual atau menyewakan data pribadi Anda kepada pihak ketiga untuk
        kepentingan komersial.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">3. Penyimpanan & Keamanan Data</h4>
      <p>
        Data pasien disimpan secara rahasia sesuai standar kerahasiaan rekam medis dan hanya dapat diakses oleh
        tenaga medis/terapis yang berwenang menangani pasien terkait.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">4. Hak Subjek Data</h4>
      <p>
        Sesuai UU PDP 2022, Anda berhak mengakses, memperbarui, atau meminta penghapusan data pribadi Anda (selama
        tidak bertentangan dengan kewajiban penyimpanan rekam medis oleh regulasi kesehatan) dengan menghubungi
        kami melalui kontak resmi di bawah ini.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">5. Kontak Terkait Privasi</h4>
      <p>
        Pertanyaan atau permintaan terkait data pribadi dapat disampaikan ke{' '}
        <span className="font-semibold text-slate-800">info@klinikgtk.com</span> atau WhatsApp{' '}
        <span className="font-semibold text-slate-800">+62 811-3106-787</span>.
      </p>
    </Modal>
  )
}
