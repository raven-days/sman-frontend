import { useEffect, useState } from "react";
import { EyeIcon } from "@heroicons/react/24/outline";
import { api } from "../lib/api";

const KUNCI = "lasempat-kunjungan";
const hariIni = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
const angka = (n) => Number(n).toLocaleString("id-ID");

export default function PengunjungCounter() {
  const [d, setD] = useState(null);

  useEffect(() => {
    let batal = false;
    (async () => {
      try {
        let sudah = false;
        try { sudah = localStorage.getItem(KUNCI) === hariIni(); } catch { /* abaikan */ }
        if (!sudah) {
          try { localStorage.setItem(KUNCI, hariIni()); } catch { /* abaikan */ }
          await api("/kunjungan", { method: "POST", body: {} });
        }
        const r = await api("/kunjungan");
        if (!batal) setD(r);
      } catch { /* kalau gagal, penghitung disembunyikan */ }
    })();
    return () => { batal = true; };
  }, []);

  if (!d) return null;

  return (
    <section aria-label="Jumlah pengunjung" className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-5 text-sm text-slate-600 sm:px-8">
        <span className="inline-flex items-center gap-2 font-semibold text-navy">
          <EyeIcon className="h-5 w-5 text-primary" aria-hidden="true" />
          Pengunjung
        </span>
        <span>Total: <strong className="text-navy">{angka(d.total)}</strong></span>
        <span>Hari ini: <strong className="text-navy">{angka(d.hari_ini)}</strong></span>
      </div>
    </section>
  );
}