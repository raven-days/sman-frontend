import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useFetch } from "../lib/api";

const LENCANA = {
  guest: { teks: "Tanpa akun", cls: "border-green-200 bg-green-50 text-green-700" },
  login: { teks: "Perlu masuk", cls: "border-blue-200 bg-blue-50 text-blue-700" },
  manual: { teks: "Datang ke sekolah", cls: "border-amber-200 bg-amber-50 text-amber-800" },
};

const kartu = "flex h-full flex-col rounded-xl border border-line bg-white p-5";

export default function LayananTamuPanel() {
  const { data, loading, error } = useFetch("/layanan-pengajuan");
  const daftar = data?.data ?? [];

  if (!loading && !error && daftar.length === 0) return null;

  return (
    <section id="layanan-umum" className="scroll-mt-28 rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-navy">Layanan untuk umum</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Siswa, orang tua/wali, alumni, dan pihak luar bisa mengajukan layanan bertanda "Tanpa akun" tanpa membuat akun.
            Pengajuan akan diperiksa petugas TU.
          </p>
        </div>
        <Link to="/ajukan" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          Lihat semua layanan <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {loading && <p className="mt-6 text-sm text-slate-500">Memuat layanan...</p>}
      {error && (
        <p role="alert" className="mt-6 text-sm text-red-600">
          Daftar layanan belum bisa dimuat. Muat ulang halaman.
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {daftar.map((x) => {
          const l = LENCANA[x.akses] ?? LENCANA.manual;
          return (
            <div key={x.slug} className={kartu}>
              <span className={`w-fit rounded-full border px-2.5 py-0.5 text-xs font-bold ${l.cls}`}>{l.teks}</span>
              <h3 className="mt-3 text-lg font-bold text-navy">{x.nama}</h3>
              <p className="mt-1 text-sm text-slate-600">{x.deskripsi}</p>

              {x.akses === "guest" && (
                <Link
                  to={`/layanan/pengajuan/${x.slug}`}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary hover:underline"
                >
                  Ajukan tanpa akun <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              {x.akses === "login" && (
                <Link
                  to="/login"
                  state={{ from: "/ajukan" }}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary hover:underline"
                >
                  Masuk untuk mengajukan <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              {x.akses === "manual" && (
                <p className="mt-auto pt-5 text-sm text-amber-900">
                  {x.instruksi || "Datanglah ke Tata Usaha dengan membawa dokumen asli dan identitas."}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}