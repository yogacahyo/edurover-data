import Link from "next/link";
import Jumbotron from "@/components/ui/Jumbotron";
import Card from "@/components/ui/Card";
import { SECTORS } from "@/lib/sectors";

export default function SectorsPage() {
  return (
    <div className="pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mb-8">
        <Jumbotron
          title="Sectors"
          description="Eksplorasi data sektoral dengan visualisasi, topik trending, dan konten yang dikurasi untuk setiap kategori."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Category" }]}
          badge={{
            text: `${SECTORS.length} sektor tersedia`,
            variant: "default",
          }}
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => (
            <Link
              key={sector.slug}
              href={`/sectors/${sector.slug}`}
              className="group block overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="px-6 py-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                  {sector.label}
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-slate-900">
                  {sector.label}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {sector.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {sector.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-slate-200 bg-slate-50 px-6 py-4">
                <span className="text-sm font-medium text-slate-700">
                  Lihat data
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
