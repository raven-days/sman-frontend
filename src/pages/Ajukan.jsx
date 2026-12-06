import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckIcon } from "@heroicons/react/24/solid";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { JENIS_FORM } from "../data/content";
import { useApp, EMPTY_DRAFT } from "../context/AppState";
import { api, useFetch } from "../lib/api";
import { useUnsavedChanges } from "../lib/useUnsaved";
import FormGuru, { validateGuru, barisData, dataSiap, tambahData } from "../components/FormGuru";
import { validate as validateRequest } from "../components/RequestForm";

const STEPS = ["Pilih Layanan", "Isi Formulir", "Konfirmasi"];

const LENCANA = {
  guest: { teks: "Tanpa akun", cls: "border-green-200 bg-green-50 text-green-700" },
  akun: { teks: "Perlu masuk", cls: "border-blue-200 bg-blue-50 text-blue-700" },
  manual: { teks: "Datang ke sekolah", cls: "border-amber-200 bg-amber-50 text-amber-800" },
};

function Lencana({ jenis }) {
  const l = LENCANA[jenis];
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-bold ${l.cls}`}>{l.teks}</span>;
}

function KatalogLayanan({ user, daftarJenis, onPilihJenis }) {
  const { data, loading, error } = useFetch("/layanan-pengajuan");
  const semua = data?.data ?? [];
  const tanpaAkun = semua.filter((x) => x.akses === "guest");
  const manual = semua.filter((x) => x.akses === "manual");

  return (
    <div className="space-y-8">
      {/* 1. TANPA AKUN: hanya untuk pengunjung yang belum masuk */}
      {!user && (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-navy">Ajukan tanpa akun</h2>
            <Lencana jenis="guest" />
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Untuk siswa, orang tua/wali, alumni, dan pihak luar. Cukup isi formulir, tidak perlu mendaftar.
          </p>
          {loading && <p className="mt-4 text-sm text-slate-500">Memuat layanan...</p>}
          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              Daftar layanan tanpa akun belum bisa dimuat. Muat ulang halaman.
            </p>
          )}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {tanpaAkun.map((x) => (
              <Link
                key={x.slug}
                to={`/layanan/pengajuan/${x.slug}`}
                className="flex flex-col rounded-xl border border-line bg-white p-4 transition-colors hover:border-primary hover:bg-blue-50/40"
              >
                <span className="font-semibold text-navy">{x.nama}</span>
                <span className="mt-1 text-sm text-slate-600">{x.deskripsi}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Ajukan tanpa akun <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 2. KHUSUS AKUN */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-bold text-navy">
            {user ? "Layanan untuk akun Anda" : "Khusus akun sekolah"}
          </h2>
          {!user && <Lencana jenis="akun" />}
        </div>

        <p className="mt-1 text-sm text-slate-600">
          {user
            ? "Pilih jenis layanan yang ingin Anda ajukan."
            : "Untuk siswa dan guru yang sudah memiliki akun dari Tata Usaha."}
        </p>

        {user ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {daftarJenis.map((j) => (
              <button
                key={j}
                type="button"
                onClick={() => onPilihJenis(j)}
                className="flex flex-col rounded-xl border border-line bg-white p-4 text-left transition-colors hover:border-primary hover:bg-blue-50/40"
              >
                <span className="font-semibold text-navy">{j}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Isi formulir <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-line bg-surface p-4">
            <p className="text-sm text-slate-700">
              Surat Keterangan, Surat Tugas, dan layanan lain untuk siswa dan guru yang sudah punya akun.
            </p>
            <Link
              to="/login"
              state={{ from: "/ajukan" }}
              className="mt-3 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Masuk untuk mengajukan
            </Link>
          </div>
        )}
      </div>

      {/* 3. DATANG KE SEKOLAH */}
      {manual.length > 0 && (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-navy">Datang langsung ke sekolah</h2>
            <Lencana jenis="manual" />
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Layanan ini perlu pemeriksaan langsung. Klik untuk melihat apa yang harus dibawa.
          </p>
          <div className="mt-4 space-y-3">
            {manual.map((x) => (
              <details key={x.slug} className="group rounded-xl border border-line bg-white p-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy">
                  {x.nama}
                  <span className="text-sm font-semibold text-primary group-open:hidden">Lihat petunjuk</span>
                </summary>
                <p className="mt-3 text-sm text-slate-700">
                  {x.instruksi || "Datanglah ke Tata Usaha dengan membawa dokumen asli dan identitas."}
                </p>
              </details>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Ajukan() {
  const { user, draft, setDraft } = useApp();
  const navigate = useNavigate();
  const peran = user?.role === "guru" ? "guru" : "siswa";
  const daftarJenis = JENIS_FORM[peran];
  const [step, setStep] = useState(draft.perihal ? 2 : 0);
  const [errors, setErrors] = useState({});
  const [agree, setAgree] = useState(false);
  const [agreeErr, setAgreeErr] = useState("");
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState("");

  // Draf hanya ada di memori: peringatkan bila halaman ditutup/dimuat ulang saat draf terisi
  useUnsavedChanges(!!(draft.jenis || draft.perihal || draft.keterangan || draft.lampiran.length), { block: false });
  const change = (partial) => setDraft({ ...draft, ...partial });

  // Klik kartu layanan akun = langsung ke formulir (tanpa tombol Lanjut)
  const pilihJenis = (j) => {
    change({ jenis: j, data: {} });
    setErrors({});
    setStep(1);
  };

  const next = () => {
    const e = validateGuru(draft, peran);
    Object.assign(e, validateRequest({ lampiran: draft.lampiran }, { attachmentsOnly: true }));
    setErrors(e);
    if (Object.keys(e).length === 0) setStep(2);
  };

  const submit = async () => {
    if (!user) return navigate("/login", { state: { from: "/ajukan" } });
    if (user.role === "tu") return setSendErr("Akun petugas TU tidak dapat mengajukan layanan.");
    const attachmentErrors = validateRequest({ lampiran: draft.lampiran }, { attachmentsOnly: true });
    if (Object.keys(attachmentErrors).length) {
      setErrors((previous) => ({ ...previous, ...attachmentErrors }));
      setStep(1);
      return;
    }
    if (!agree) return setAgreeErr("Centang pernyataan di atas sebelum mengirim.");
    setSending(true);
    setSendErr("");
    const fd = new FormData();
    fd.append("jenis", draft.jenis);
    tambahData(fd, dataSiap(draft.jenis, draft.data));
    draft.lampiran.forEach((l) => fd.append("lampiran[]", l.file));
    try {
      const res = await api("/pengajuan", { method: "POST", body: fd });
      setDraft(EMPTY_DRAFT);
      navigate(`/pengajuan/${res.id}`, { state: { baru: true } });
    } catch (err) {
      setSendErr(err.errors ? Object.values(err.errors)[0][0] : err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-[760px] px-5 py-12 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link to="/" className="hover:text-primary">Beranda</Link> /{" "}
        <Link to="/layanan/administrasi-persuratan" className="hover:text-primary">Administrasi & Persuratan</Link> / Ajukan
      </nav>
      <h1 className="mt-3 text-3xl font-extrabold text-navy">Ajukan Layanan</h1>
      {step === 0 && (
        <p className="mt-1 text-sm text-slate-600">
          Pilih layanan yang Anda butuhkan.{!user && " Layanan bertanda hijau bisa diajukan tanpa akun."}
        </p>
      )}

      {step > 0 && !user && (
        <p className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          Anda belum masuk. Formulir ini bisa dilihat dan diisi, tetapi Anda perlu{" "}
          <Link to="/login" state={{ from: "/ajukan" }} className="font-semibold underline">masuk</Link> saat akan mengirim.
        </p>
      )}

      <ol className="mt-8 flex items-center gap-2 text-sm">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                i < step ? "bg-green-600 text-white" : i === step ? "bg-primary text-white" : "bg-surface text-slate-600"
              }`}
            >
              {i < step ? <CheckIcon className="h-4 w-4" /> : i + 1}
            </span>
            <span className={`hidden font-semibold sm:inline ${i === step ? "text-navy" : "text-slate-600"}`}>{s}</span>
            {i < STEPS.length - 1 && <span className="h-px flex-1 bg-line" />}
          </li>
        ))}
      </ol>

      <section className="mt-8 rounded-xl border border-line bg-white p-6">
        {step === 0 && <KatalogLayanan user={user} daftarJenis={daftarJenis} onPilihJenis={pilihJenis} />}

        {step === 1 && (
          <>
            <p className="mb-5 flex items-center justify-between rounded-lg bg-surface px-4 py-2.5 text-sm">
              <span>Jenis layanan: <b className="text-navy">{draft.jenis}</b></span>
              <button type="button" onClick={() => setStep(0)} className="font-semibold text-primary">Ubah</button>
            </p>
            <FormGuru values={draft} onChange={change} errors={errors} role={peran} />
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-lg font-bold text-navy">Periksa kembali data Anda</h2>
            <dl className="mt-4 divide-y divide-line text-sm">
              {[
                ["Jenis layanan", draft.jenis],
                ...barisData(draft.jenis, dataSiap(draft.jenis, draft.data), peran),
                ["Lampiran", draft.lampiran.length ? draft.lampiran.map((l) => l.nama).join(", ") : "Tidak ada"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3 sm:grid-cols-3">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="font-semibold text-navy sm:col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
            <label className="mt-5 flex items-start gap-3 text-sm text-slate-700">
              <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setAgreeErr(""); }} className="mt-0.5 h-4 w-4" />
              Saya menyatakan data yang diisi sudah benar.
            </label>
            {agreeErr && <p role="alert" className="mt-1 text-xs font-medium text-red-600">{agreeErr}</p>}
            <p className="mt-4 rounded-lg bg-surface px-4 py-3 text-xs text-slate-600">
              Jika petugas menemukan isian yang belum sesuai, pengajuan akan ditunda beserta catatan yang menjelaskan bagian yang perlu diperbaiki. Anda dapat memperbaikinya lalu mengirim ulang.
            </p>
          </>
        )}
      </section>

      {sendErr && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{sendErr}</p>}
      <div className="mt-6 flex justify-between">
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="rounded-lg border border-line bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-blue-50">
            Kembali
          </button>
        ) : (
          <Link to="/" className="rounded-lg border border-line bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-blue-50">Batal</Link>
        )}
        {step === 1 && (
          <button type="button" onClick={next} className="rounded-lg bg-primary px-7 py-3 text-sm font-semibold text-white hover:bg-primary-dark">Lanjut</button>
        )}
        {step === 2 && (
          <button type="button" onClick={submit} disabled={sending} className="rounded-lg bg-primary px-7 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-70">
            {sending ? "Mengirim..." : user ? "Kirim Pengajuan" : "Masuk untuk Mengirim"}
          </button>
        )}
      </div>
    </div>
  );
}