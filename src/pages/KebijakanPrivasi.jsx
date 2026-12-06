import { Link } from "react-router-dom";

export default function KebijakanPrivasi() {
  return (
    <div className="mx-auto max-w-[800px] px-5 py-12 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-primary">Beranda</Link> / Kebijakan Privasi
      </nav>

      <article className="mt-5">
        <h1 className="text-3xl font-extrabold leading-tight text-navy">Kebijakan Privasi</h1>
        <p className="mt-2 text-sm text-slate-600">Layanan Tata Usaha SMA Negeri 104 Jakarta (LASempat)</p>
        <p className="mt-4 text-sm text-slate-500">
          <strong>Terakhir diperbarui:</strong> [Perlu konfirmasi sekolah]
        </p>

        <aside
          aria-label="Status dokumen"
          className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900"
        >
          DRAF — BELUM MENJADI KEBIJAKAN RESMI SEKOLAH
        </aside>

        <div className="mt-8 space-y-8 text-base leading-7 text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-navy">1. Pendahuluan</h2>
            <div className="mt-3 space-y-3">
              <p>
                LASempat merupakan layanan berbasis web yang dikembangkan untuk membantu proses pelayanan administrasi Tata Usaha SMA Negeri 104 Jakarta.
              </p>
              <p>
                Dalam menggunakan layanan ini, pengguna dapat diminta memberikan informasi pribadi yang diperlukan untuk keperluan pengajuan layanan, pengelolaan akun, komunikasi, dan tindak lanjut administrasi.
              </p>
              <p>
                Kebijakan Privasi ini menjelaskan jenis informasi yang dikumpulkan, tujuan penggunaannya, cara pengelolaannya, serta hal-hal yang perlu diketahui pengguna mengenai data pribadi mereka.
              </p>
            </div>
          </section>

          
          <section>
            <h2 className="text-xl font-bold text-navy">2. Data yang Dikumpulkan</h2>
            <p className="mt-3">
              LASempat mengumpulkan data sesuai dengan jenis akun dan layanan yang digunakan. Data tersebut meliputi:
            </p>

            <h3 className="mt-4 font-semibold text-navy">a. Data akun</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Nama, email, dan username akun.</li>
              <li>Kata sandi yang disimpan dalam bentuk hash, bukan teks asli.</li>
              <li>Peran pengguna dan informasi hak akses sesuai jenis akun.</li>
              <li>Informasi status akun serta aktivitas akun tertentu, seperti waktu login terakhir dan perubahan kata sandi.</li>
            </ul>

            <h3 className="mt-4 font-semibold text-navy">b. Data pengajuan melalui akun</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Identitas pengguna yang berasal dari akun terdaftar.</li>
              <li>Jenis layanan dan perihal pengajuan.</li>
              <li>Tanggal yang dibutuhkan dan keterangan pengajuan.</li>
              <li>Data tambahan sesuai formulir dan persyaratan layanan yang dipilih.</li>
              <li>Dokumen atau lampiran pendukung apabila diperlukan.</li>
            </ul>

            <h3 className="mt-4 font-semibold text-navy">c. Data pengajuan tamu</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Nama pemohon dan nomor WhatsApp.</li>
              <li>Hubungan pemohon dengan sekolah.</li>
              <li>NIS apabila diperlukan sesuai jenis layanan.</li>
              <li>Tanggal yang dibutuhkan dan keterangan pengajuan.</li>
              <li>Dokumen atau lampiran pendukung apabila dipersyaratkan.</li>
            </ul>

            <h3 className="mt-4 font-semibold text-navy">d. Data teknis dan catatan aktivitas</h3>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Alamat IP.</li>
              <li>Informasi browser atau user agent.</li>
              <li>Username dan identitas akun yang terkait dengan aktivitas, apabila tersedia.</li>
              <li>Jenis aktivitas, keterangan, serta objek yang terkait dengan aktivitas tersebut.</li>
            </ul>

            <p className="mt-3">
              Tidak semua data tersebut dikumpulkan dari setiap pengguna. Jenis data yang diminta bergantung pada akun, layanan, dan kebutuhan administrasi yang bersangkutan.
            </p>
          </section>


          
          <section>
            <h2 className="text-xl font-bold text-navy">3. Tujuan dan Dasar Pemrosesan Data</h2>
            <p className="mt-3">Data pribadi digunakan untuk:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Memproses dan menindaklanjuti pengajuan layanan administrasi.</li>
              <li>Memverifikasi identitas pengguna sesuai kebutuhan layanan.</li>
              <li>Menghubungi pemohon terkait informasi tambahan atau perbaikan pengajuan.</li>
              <li>Menampilkan status dan riwayat pengajuan.</li>
              <li>Mengelola akun serta hak akses pengguna.</li>
              <li>Menjaga keamanan dan membantu mencegah penyalahgunaan layanan.</li>
              <li>Mendukung evaluasi dan pengelolaan pelayanan Tata Usaha.</li>
            </ul>

            <h3 className="mt-4 font-semibold text-navy">Dasar pemrosesan</h3>
            <p className="mt-2">
              Pemrosesan data pribadi dilakukan berdasarkan dasar pemrosesan yang sah sesuai dengan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi. Dasar pemrosesan yang digunakan untuk setiap kegiatan akan ditetapkan oleh pihak sekolah sesuai tujuan, kewenangan, dan ketentuan peraturan perundang-undangan yang berlaku.
            </p>
            <p className="mt-3">
              <strong>Dasar pemrosesan final:</strong> [Perlu ditetapkan dan dikonfirmasi oleh pihak sekolah]
            </p>
          </section>


          
          <section>
            <h2 className="text-xl font-bold text-navy">4. Penyimpanan dan Perlindungan Data</h2>
            <p className="mt-3">
              LASempat menerapkan sejumlah mekanisme perlindungan untuk membantu menjaga keamanan data pribadi pengguna, antara lain:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Kata sandi akun dan PIN pengajuan tamu disimpan menggunakan mekanisme hashing.</li>
              <li>Akses terhadap fitur dan data dibatasi berdasarkan autentikasi, peran, dan kewenangan pengguna.</li>
              <li>Lampiran pengajuan disimpan pada penyimpanan privat yang tidak ditujukan untuk akses langsung oleh publik.</li>
              <li>Lampiran pengajuan tamu dienkripsi sebelum disimpan.</li>
              <li>Lampiran pengajuan melalui akun disimpan pada penyimpanan privat, tetapi tidak menggunakan mekanisme enkripsi yang sama dengan lampiran pengajuan tamu.</li>
              <li>Akses terhadap lampiran pengajuan melalui akun memerlukan autentikasi dan pemeriksaan hak akses.</li>
              <li>Sistem menerapkan pembatasan percobaan autentikasi dan mekanisme verifikasi tertentu untuk membantu mengurangi penyalahgunaan layanan.</li>
            </ul>
            <p className="mt-3">
              Meskipun langkah perlindungan telah diterapkan, tidak ada sistem elektronik yang dapat menjamin keamanan secara mutlak.
            </p>
          </section>


          
          <section>
            <h2 className="text-xl font-bold text-navy">5. Penggunaan Layanan Pihak Ketiga</h2>
            <p className="mt-3">
              Dalam menjalankan sebagian fungsinya, LASempat menggunakan atau terhubung dengan layanan pihak ketiga, antara lain:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li><strong>Cloudflare Turnstile</strong>, untuk membantu memverifikasi permintaan dan mengurangi aktivitas otomatis yang mencurigakan.</li>
              <li><strong>Google Fonts</strong>, untuk mendukung tampilan huruf pada halaman web.</li>
              <li><strong>WhatsApp dan Google Maps</strong>, melalui tautan atau fitur eksternal untuk komunikasi dan informasi lokasi sekolah.</li>
            </ul>
            <p className="mt-3">
              Layanan pihak ketiga memiliki ketentuan dan kebijakan privasi masing-masing. Penggunaan penyedia hosting dan infrastruktur aplikasi, termasuk layanan yang digunakan untuk menjalankan website dan API, juga perlu dijelaskan sesuai konfigurasi produksi yang ditetapkan.
            </p>
            <p className="mt-3">
              <strong>Daftar penyedia hosting dan pengelola infrastruktur:</strong> [Perlu dikonfirmasi sebelum publikasi]
            </p>
          </section>


          
          <section>
            <h2 className="text-xl font-bold text-navy">6. Masa Penyimpanan Data</h2>
            <div className="mt-3 space-y-3">
              <p>
                Data pengajuan, akun, riwayat, dan catatan aktivitas disimpan sesuai kebutuhan pelayanan administrasi, keamanan sistem, serta ketentuan penyimpanan data yang ditetapkan oleh pihak sekolah.
              </p>
              <p>
                Untuk lampiran pengajuan pemohon, aplikasi memiliki konfigurasi masa retensi sebagai berikut:
              </p>
              <ul className="list-disc space-y-1 pl-6">
                <li>Lampiran pengajuan dengan status Ditolak: 30 hari setelah pembaruan terakhir pengajuan.</li>
                <li>Lampiran pengajuan dengan status Selesai: 90 hari setelah pembaruan terakhir pengajuan.</li>
              </ul>
              <p>
                Setelah melewati masa tersebut, file lampiran dapat dihapus melalui mekanisme pembersihan terjadwal. Penghapusan lampiran tidak secara otomatis menghapus data pengajuan dan riwayat statusnya.
              </p>
              <p>
                Masa penyimpanan data pengajuan, akun, riwayat, log aktivitas, serta salinan cadangan perlu ditetapkan lebih lanjut oleh pihak sekolah.
              </p>
              <p>
                <strong>Ketentuan masa penyimpanan final:</strong> [Perlu konfirmasi sekolah dan verifikasi konfigurasi produksi]
              </p>
            </div>
          </section>


          
          <section>
            <h2 className="text-xl font-bold text-navy">7. Hak dan Permintaan Pengguna</h2>
            <p className="mt-3">
              Pengguna sebagai subjek data pribadi dapat mengajukan permintaan terkait data pribadinya kepada pihak sekolah sesuai dengan ketentuan peraturan perundang-undangan, antara lain:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Memperoleh informasi mengenai identitas pihak yang mengelola data, dasar pemrosesan, dan tujuan penggunaan data.</li>
              <li>Meminta akses dan salinan data pribadi yang berkaitan dengan dirinya.</li>
              <li>Meminta perbaikan atau pembaruan data pribadi yang tidak akurat.</li>
              <li>Meminta penghentian pemrosesan, penghapusan, atau pemusnahan data pribadi sesuai ketentuan yang berlaku.</li>
              <li>Menarik kembali persetujuan apabila pemrosesan didasarkan pada persetujuan.</li>
              <li>Mengajukan permintaan pembatasan pemrosesan sesuai ketentuan yang berlaku.</li>
            </ul>
            <p className="mt-3">
              Setiap permintaan akan ditinjau oleh pihak sekolah berdasarkan kewenangan, tujuan pemrosesan, kewajiban penyimpanan administrasi, dan ketentuan peraturan perundang-undangan.
            </p>
            <p className="mt-3">
              <strong>Kontak resmi untuk permintaan terkait data pribadi:</strong> [Perlu konfirmasi sekolah]
            </p>
          </section>


          <section>
            <h2 className="text-xl font-bold text-navy">8. Perubahan Kebijakan Privasi</h2>
            <div className="mt-3 space-y-3">
              <p>
                Kebijakan Privasi ini dapat diperbarui apabila terdapat perubahan pada layanan, pengelolaan data, kebutuhan administrasi, atau ketentuan yang berlaku.
              </p>
              <p>Perubahan kebijakan akan diinformasikan melalui halaman Kebijakan Privasi LASempat.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy">9. Kontak</h2>
            <p className="mt-3">
              Apabila pengguna memiliki pertanyaan mengenai Kebijakan Privasi atau pengelolaan data pribadi melalui LASempat, pengguna dapat menghubungi:
            </p>
            <p className="mt-3 font-semibold text-navy">SMA Negeri 104 Jakarta</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Alamat: [Perlu konfirmasi sekolah]</li>
              <li>Kontak resmi: [Perlu konfirmasi sekolah]</li>
            </ul>
          </section>
        </div>

        <p className="mt-8 border-t border-line pt-5 text-sm italic leading-6 text-slate-600">
          Dokumen ini merupakan draf awal dan belum berlaku sebagai kebijakan resmi sebelum ditinjau dan disetujui oleh pihak sekolah.
        </p>
      </article>
    </div>
  );
}
