import { Link } from "react-router-dom";
import { TIM } from "../data/tim";

function Daftar({ judul, isi }) {
  if (!isi?.length) return null;
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-navy">{judul}</h2>
      <ul className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
        {isi.map((nama) => (
          <li key={nama} className="border-b border-line py-3.5 font-semibold text-navy">
            {nama}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function TimPengembang() {
  return (
    <div className="mx-auto max-w-[760px] px-5 py-14 sm:px-8">
      <Link to="/" className="text-sm font-semibold text-primary hover:underline">
        Beranda
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold text-navy">{TIM.nama}</h1>
      <p className="mt-3 leading-7 text-slate-600">{TIM.pengantar}</p>

      <Daftar judul="Pengembang" isi={TIM.anggota} />
      <Daftar judul="Pembimbing" isi={TIM.pembimbing} />

      {TIM.terimaKasih?.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Ucapan terima kasih</h2>
          <ul className="mt-3 space-y-1 text-slate-700">
            {TIM.terimaKasih.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      {TIM.teknologi && (
        <p className="mt-10 border-t border-line pt-5 text-sm text-slate-500">Dibangun dengan {TIM.teknologi}.</p>
      )}
    </div>
  );
}