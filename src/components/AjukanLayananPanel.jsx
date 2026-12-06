import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import { useFetch } from "../lib/api";
import { useApp } from "../context/AppState";

const LENCANA = {
  guest: { teks: "Tanpa akun", cls: "border-green-200 bg-green-50 text-green-700" },
  login: { teks: "Perlu masuk", cls: "border-blue-200 bg-blue-50 text-blue-700" },
  manual: { teks: "Datang ke sekolah", cls: "border-amber-200 bg-amber-50 text-amber-800" },
};

// Yang bisa langsung dikerjakan tampil lebih dulu.
const URUTAN = { guest: 0, login: 1, manual: 2 };

const TILE = "group flex h-full flex-col rounded-xl bg-white p-5 text-navy shadow-sm";
const FOKUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Tile({ x }) {
  const l = LENCANA[x.akses] ?? LENCANA.manual;

  const isi = (
    <>
      <span className={`w-fit rounded-full border px-2.5 py-0.5 text-xs font-bold ${l.cls}`}>{l.teks}</span>
      <h3 className="mt-3 text-lg font-bold">{x.nama}</h3>
      {x.deskripsi && <p className="mt-1 text-sm text-slate-600">{x.deskripsi}</p>}
    </>
  );

  if (x.akses === "guest" || x.akses === "login") {
    const guest = x.akses === "guest";
    return (
      <Link
        to={guest ? `/layanan/pengajuan/${x.slug}` : "/login"}
        state={guest ? undefined : { from: "/ajukan" }}
        className={`${TILE} transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${FOKUS}`}
      >
        {isi}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary">
          {guest ? "Ajukan tanpa akun" : "Masuk untuk mengajukan"}
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    );
  }

  return (
    <div className={TILE}>
      {isi}
      <details className="mt-auto pt-4 text-sm">
        <summary className="cursor-pointer font-semibold text-primary">Lihat caranya</summary>
        <p className="mt-2 whitespace-pre-line leading-6 text-amber-900">
          {x.instruksi || "Datanglah ke Tata Usaha dengan membawa dokumen asli dan identitas."}
        </p>
      </details>
    </div>
  );
}

export default function AjukanLayananPanel() {
  const { user } = useApp();
  const { data, loading, error } = useFetch("/layanan-pengajuan");
  const daftar = [...(data?.data ?? [])].sort((a, b) => (URUTAN[a.akses] ?? 3) - (URUTAN[b.akses] ?? 3));

  return (
    <section
      id="layanan-umum"
      className="relative scroll-mt-28 overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-primary p-6 text-white shadow-lg sm:p-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 right-28 h-44 w-44 rounded-full bg-white/5" />

      <span className="relative inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">Layanan utama</span>
      <h2 className="relative mt-3 text-2xl font-extrabold sm:text-3xl">Ajukan Layanan</h2>
      <p className="relative mt-2 max-w-2xl text-sm leading-6 text-blue-100">
        Pilih layanan di bawah ini. Layanan bertanda <b>Tanpa akun</b> bisa diajukan siapa saja (siswa, orang tua/wali, alumni,
        dan pihak luar) tanpa membuat akun. Setiap pengajuan diperiksa petugas TU.
      </p>

      <ul className="relative mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {["Isi formulir online", "Unggah dokumen pendukung", "Pantau status setiap tahap"].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <CheckCircleIcon className="h-5 w-5 text-blue-200" aria-hidden="true" /> {t}
          </li>
        ))}
      </ul>

      {loading && <p className="relative mt-7 text-sm text-blue-100">Memuat layanan...</p>}
      {error && (
        <p role="alert" className="relative mt-7 rounded-lg bg-white/15 px-4 py-3 text-sm">
          Daftar layanan belum bisa dimuat. Muat ulang halaman, atau ajukan lewat akun di bawah.
        </p>
      )}

      {daftar.length > 0 && (
        <div className="relative mt-7 grid gap-4 sm:grid-cols-2">
          {daftar.map((x) => (
            <Tile key={x.slug} x={x} />
          ))}
        </div>
      )}

      <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5 text-sm">
        <p className="text-blue-100">Punya akun sekolah? Ajukan layanan lainnya lewat akun Anda.</p>
        <Link
          to={user ? "/ajukan" : "/login"}
          state={user ? undefined : { from: "/ajukan" }}
          className={`inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-bold text-navy transition-colors hover:bg-blue-50 ${FOKUS}`}
        >
          {user ? "Buka formulir pengajuan" : "Masuk dengan akun"} <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}