import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Syarat & Ketentuan — JustDuit",
  description: "Syarat dan ketentuan penggunaan aplikasi JustDuit.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            JustDuit Legal
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Syarat dan Ketentuan Penggunaan
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Terakhir diperbarui: 6 November 2026
          </p>

          <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
            <p>
              Selamat datang di JustDuit. Dengan mengakses dan menggunakan
              website JustDuit, Anda dianggap telah membaca, memahami, dan
              menyetujui seluruh syarat dan ketentuan yang berlaku di bawah ini.
            </p>

            {/* Section 1 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                1. Penggunaan Gratis
              </h2>
              <p className="mb-3">
                JustDuit merupakan aplikasi pencatatan dan pengelolaan keuangan
                pribadi yang dapat digunakan secara gratis.
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-slate-400">
                <li>
                  Pengguna tidak dikenakan biaya berlangganan maupun biaya
                  penggunaan.
                </li>
                <li>
                  Pengguna diperbolehkan menggunakan seluruh fitur yang tersedia
                  sesuai dengan ketentuan penggunaan.
                </li>
                <li>
                  Tidak diperkenankan memanfaatkan JustDuit untuk tujuan
                  komersial tanpa persetujuan tertulis dari pemilik.
                </li>
              </ul>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                2. Kepemilikan dan Hak Penggunaan
              </h2>
              <p className="mb-3">
                Seluruh hak atas JustDuit, termasuk nama, identitas, desain,
                tampilan antarmuka, kode program, struktur sistem, dan elemen
                lainnya tetap menjadi milik pengembang.
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-slate-400">
                <li>
                  Pengguna diperbolehkan menggunakan JustDuit untuk kebutuhan
                  pribadi.
                </li>
                <li>
                  Pengguna dilarang mengklaim JustDuit sebagai hasil karya atau
                  produk miliknya sendiri.
                </li>
                <li>
                  Pengguna dilarang menghapus, mengubah, atau menyembunyikan
                  identitas dan atribusi kepemilikan JustDuit.
                </li>
                <li>
                  Penggunaan JustDuit tidak memberikan hak kepemilikan atas kode
                  sumber maupun keseluruhan produk kepada pengguna.
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                3. Larangan Komersialisasi dan Distribusi
              </h2>
              <p className="mb-3">
                Pengguna dilarang melakukan tindakan berikut tanpa izin tertulis
                dari pemilik JustDuit:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-slate-400">
                <li>
                  Menjual kembali JustDuit, baik secara keseluruhan maupun
                  sebagian.
                </li>
                <li>
                  Memperjualbelikan akses, salinan, maupun layanan JustDuit.
                </li>
                <li>
                  Mengemas ulang atau mendistribusikan JustDuit sebagai produk
                  milik sendiri.
                </li>
                <li>
                  Menggunakan JustDuit sebagai produk komersial atau layanan
                  berbayar.
                </li>
                <li>
                  Menggandakan dan mendistribusikan kode sumber untuk kepentingan
                  komersial.
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                4. Status Kode Sumber
              </h2>
              <p className="mb-3">
                JustDuit bukan merupakan proyek open source. Kode sumber,
                struktur pengembangan, dan implementasi sistem tidak tersedia
                untuk penggunaan, pengubahan, maupun pendistribusian secara
                bebas.
              </p>
              <p>
                Akses terhadap website JustDuit hanya memberikan hak untuk
                menggunakan aplikasi sesuai dengan ketentuan yang berlaku, bukan
                hak untuk memperoleh atau memanfaatkan kode sumbernya.
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                5. Tanggung Jawab Pengguna
              </h2>
              <p className="mb-3">
                Pengguna bertanggung jawab atas seluruh data keuangan yang
                dimasukkan dan dikelola melalui JustDuit.
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-slate-400">
                <li>Pastikan informasi akun dan data yang dimasukkan benar.</li>
                <li>Jaga kerahasiaan informasi login masing-masing.</li>
                <li>
                  Jangan menggunakan aplikasi untuk aktivitas yang melanggar
                  hukum.
                </li>
                <li>
                  Pengguna memahami bahwa akun atau dompet yang dibuat di
                  JustDuit merupakan catatan keuangan manual dan bukan rekening
                  keuangan yang terhubung langsung dengan bank atau penyedia
                  dompet digital.
                </li>
              </ul>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                6. Perubahan Layanan
              </h2>
              <p className="mb-3">
                Pengembang berhak melakukan perubahan, pembaruan, penambahan,
                maupun penghapusan fitur sewaktu-waktu untuk meningkatkan
                kualitas layanan.
              </p>
              <p>
                Pengembang juga berhak memperbarui syarat dan ketentuan ini tanpa
                pemberitahuan sebelumnya. Pengguna disarankan untuk memeriksa
                halaman ini secara berkala.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                7. Kontak dan Informasi
              </h2>
              <p className="mb-3">
                Apabila terdapat pertanyaan, masukan, laporan, atau permintaan
                terkait penggunaan JustDuit, silakan menghubungi pengembang
                melalui:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-slate-400">
                <li>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:adhimyusroa@gmail.com"
                    className="text-emerald-600 hover:underline"
                  >
                    adhimyusroa@gmail.com
                  </a>
                </li>
                <li>
                  <strong>Instagram:</strong>{" "}
                  <a
                    href="https://instagram.com/ess.s1x2"
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-600 hover:underline"
                  >
                    @ess.s1x2
                  </a>
                </li>
              </ul>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                8. Persetujuan
              </h2>
              <p>
                Dengan menggunakan JustDuit, Anda menyatakan telah membaca,
                memahami, dan menyetujui seluruh syarat dan ketentuan yang telah
                ditetapkan.
              </p>
            </section>
          </div>

          <div className="mt-12 border-t border-slate-100 pt-8 text-center">
            <p className="text-sm font-medium text-slate-500">
              Terima kasih telah menggunakan JustDuit.
            </p>
            <p className="mt-1 text-sm font-bold text-emerald-600">
              JustDuit — Manage Your Money, Your Way.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}