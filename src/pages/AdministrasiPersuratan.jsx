import { Link } from "react-router-dom";
import { SERVICES, ALUR_STATUS, LABEL_ALUR } from "../data/content";
import ServiceIcon from "../components/ServiceIcon";
import CekStatusPanel from "../components/CekStatusPanel";
import DokumenPanel from "../components/DokumenPanel";
import AjukanLayananPanel from "../components/AjukanLayananPanel";

const SLUG = "administrasi-persuratan";

export default function AdministrasiPersuratan() {
  return (
    <div className="mx-auto max-w-[900px] px-5 py-12 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-primary">Beranda</Link> /{" "}
        <Link to="/layanan" className="hover:text-primary">Layanan</Link> / Administrasi & Persuratan
      </nav>

      <div className="mt-4 flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary">
          <ServiceIcon slug={SLUG} className="h-7 w-7" />
        </span>
        <div>
          <h1 className="text-3xl font-extrabold text-navy">Administrasi & Persuratan</h1>
          <p className="mt-1 text-sm text-slate-600">Ajukan surat, pantau prosesnya, dan lihat dokumen resmi sekolah.</p>
        </div>
      </div>

      {/* Satu pintu untuk mengajukan: pilih layanan, langsung ke formulirnya */}
      <div className="mt-8">
        <AjukanLayananPanel />
      </div>

      <div className="mt-6 space-y-6">
        <CekStatusPanel />

        {/* Alur proses */}
        <section className="rounded-xl border border-line bg-white p-6 sm:p-7">
          <h2 className="text-xl font-bold text-navy">Alur proses pengajuan</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {ALUR_STATUS.map((s, i) => (
              <li key={s} className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
                <span className="text-sm font-semibold leading-snug text-navy">{LABEL_ALUR[s]}</span>
              </li>
            ))}
          </ol>
        </section>

        <DokumenPanel />
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <p className="text-sm font-semibold text-navy">Layanan lainnya</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SERVICES.filter((x) => x.slug !== SLUG).map((x) => (
            <Link key={x.slug} to={`/layanan/${x.slug}`} className="rounded-full border border-line px-4 py-1.5 text-sm text-navy hover:bg-blue-50">
              {x.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}