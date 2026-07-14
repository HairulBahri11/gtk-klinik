import Modal from './Modal'

export default function TermsModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Syarat & Ketentuan Layanan"
      subtitle="Berlaku bagi seluruh pengguna website dan layanan Klinik GTK Jombang"
    >
      <h4 className="font-bold text-slate-900 pt-2">1. Penggunaan Website</h4>
      <p>
        Website ini disediakan sebagai media informasi layanan klinik. Informasi kondisi, layanan, dan tarif
        bersifat umum dan dapat berubah sewaktu-waktu; kepastian akhir mengikuti hasil konsultasi langsung dengan
        dokter/terapis di klinik.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">2. Reservasi & Jadwal</h4>
      <p>
        Reservasi dilakukan melalui WhatsApp admin. Klinik berhak menjadwalkan ulang sesi apabila terjadi kondisi
        di luar kendali (dokter/terapis berhalangan, kondisi darurat, dsb) dan akan menginformasikan perubahan
        tersebut kepada pasien sesegera mungkin.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">3. Pembatalan Sesi</h4>
      <p>
        Pasien dimohon mengonfirmasi pembatalan atau perubahan jadwal selambat-lambatnya H-1 melalui WhatsApp
        admin agar slot dapat dialihkan ke pasien lain.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">4. Dokumentasi & Publikasi Foto</h4>
      <p>
        Foto/video kegiatan anak hanya dipublikasikan di media sosial atau website klinik setelah mendapatkan
        izin tertulis dari orang tua/wali pasien, dan dapat dicabut izinnya sewaktu-waktu atas permintaan orang
        tua/wali.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">5. Hak Cipta Konten</h4>
      <p>
        Seluruh teks, logo, dan gambar pada website ini adalah milik Klinik GTK Jombang dan tidak boleh digunakan
        ulang tanpa izin tertulis.
      </p>

      <h4 className="font-bold text-slate-900 pt-2">6. Perubahan Ketentuan</h4>
      <p>Klinik berhak memperbarui syarat & ketentuan ini sewaktu-waktu. Perubahan akan diinformasikan melalui halaman ini.</p>
    </Modal>
  )
}
