import { Link } from "react-router-dom";
import { SERVICES } from "../data/content";

export default function LayananLainnya({ slug }) {
  return (
    <div className="mt-10 border-t border-line pt-6">
      <p className="text-sm font-semibold text-navy">Layanan lainnya</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {SERVICES.filter((x) => x.slug !== slug).map((x) => (
          <Link
            key={x.slug}
            to={`/layanan/${x.slug}`}
            className="rounded-full border border-line px-4 py-1.5 text-sm text-navy hover:bg-blue-50"
          >
            {x.title}
          </Link>
        ))}
      </div>
    </div>
  );
}