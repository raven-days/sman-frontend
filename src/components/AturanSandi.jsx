import { CheckCircleIcon, MinusCircleIcon } from "@heroicons/react/24/solid";
import { ATURAN_SANDI } from "../lib/sandi";

export default function AturanSandi({ sandi }) {
  return (
    <div className="mt-2 rounded-lg border border-line bg-slate-50 px-4 py-3">
      <p className="text-xs font-semibold text-navy">Kata sandi harus memenuhi:</p>
      <ul className="mt-1.5 grid gap-1 sm:grid-cols-2">
        {ATURAN_SANDI.map((a) => {
          const ok = a.cek(sandi);
          return (
            <li key={a.id} className={`flex items-center gap-1.5 text-xs ${ok ? "text-green-700" : "text-slate-500"}`}>
              {ok ? <CheckCircleIcon className="h-4 w-4" aria-hidden="true" /> : <MinusCircleIcon className="h-4 w-4" aria-hidden="true" />}
              {a.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}