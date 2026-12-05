
import { Link } from "react-router-dom";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-[600px] flex-col items-center justify-center px-5 py-16 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-primary">
        <ExclamationTriangleIcon className="h-10 w-10" />
      </span>

      <h1 className="mt-6 text-6xl font-extrabold text-navy">
        404
      </h1>

      <h2 className="mt-3 text-xl font-bold text-navy">
        Halaman Tidak Ditemukan
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Maaf, halaman yang kamu cari tidak tersedia atau alamat yang
        dimasukkan salah.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
