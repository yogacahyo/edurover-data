"use client";

import { useState } from "react";
import Chip from "@/components/ui/Chip";
import SectionHeading from "@/components/ui/SectionHeading";
import type { SectorPageRecord, SectorListItem } from "@/lib/sectors";

interface SectorDetailContentProps {
  sector: SectorPageRecord;
  item: SectorListItem;
}

const chartOptions = ["Line chart", "Table"];

export default function SectorDetailContent({
  sector,
  item,
}: SectorDetailContentProps) {
  const [activeView, setActiveView] = useState<"chart" | "table">("chart");

  const detailMetrics = [
    { label: "Updated", detail: item.updated },
    { label: "Topic", detail: item.topic },
    { label: "Trend", detail: item.trend === "up" ? "Naik" : "Turun" },
  ];

  const tableRows = [
    { period: 'Jun 2026', value: 'US$228,2', volume: '84K', change: '+2,4%' },
    { period: 'Mei 2026', value: 'US$222,7', volume: '79K', change: '+1,8%' },
    { period: 'Apr 2026', value: 'US$218,8', volume: '82K', change: '+0,9%' },
    { period: 'Mar 2026', value: 'US$216,8', volume: '76K', change: '-0,5%' },
    { period: 'Feb 2026', value: 'US$217,9', volume: '71K', change: '+1,2%' },
    { period: 'Jan 2026', value: 'US$215,3', volume: '68K', change: '+0,7%' },
    { period: 'Des 2025', value: 'US$213,8', volume: '74K', change: '-1,1%' },
    { period: 'Nov 2025', value: 'US$216,2', volume: '80K', change: '+2,0%' },
    { period: 'Okt 2025', value: 'US$211,9', volume: '77K', change: '+1,5%' },
    { period: 'Sep 2025', value: 'US$208,8', volume: '73K', change: '-0,3%' },
    { period: 'Agu 2025', value: 'US$209,4', volume: '69K', change: '+0,6%' },
    { period: 'Jul 2025', value: 'US$208,2', volume: '66K', change: '+1,0%' },
  ];

  const highlightBlocks = sector.topics.slice(0, 3).map((topic) => ({
    title: topic,
    detail: `Gambaran singkat untuk ${topic} dalam sektor ${sector.label}.`,
  }));

  const relatedItems = sector.popularItems.map((itemCard) => ({
    title: itemCard.label,
    category: itemCard.subtitle,
    excerpt: `Analisis singkat terkait ${itemCard.label}.`,
    source: sector.label,
    date: "14/06/2026",
  }));

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 pb-24 pt-8 sm:px-6 lg:px-8 lg:space-y-10">
      {/* ── Hero Card ── */}
      <div className="rounded-2xl border border-slate-200 bg-slate-950/95 p-6 shadow-xl shadow-slate-950/10 sm:rounded-[2rem] sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.75fr_1fr] lg:items-center lg:gap-8">
          {/* Left: Title & Summary */}
          <div className="space-y-4 sm:space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-300 sm:text-sm">
              {sector.label}
            </p>
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
              {item.title}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              {item.summary}
            </p>
          </div>

          {/* Right: Metric Badges */}
          <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
            {detailMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-slate-900/90 p-4 ring-1 ring-slate-700/70 sm:rounded-[1.75rem] sm:p-5 lg:rounded-[1.75rem] lg:bg-slate-950/80 lg:p-6"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 sm:text-xs sm:tracking-[0.35em]">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white sm:mt-3 sm:text-base lg:text-lg">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Market Pulse + Key Insights ── */}
      <div className="grid gap-6 lg:grid-cols-[1.8fr_1.2fr] lg:gap-8">
        {/* Market Pulse */}
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6 lg:space-y-8 lg:p-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                Market pulse
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-950 sm:mt-3 sm:text-2xl lg:text-3xl">
                {item.topic}
              </h2>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2 rounded-full bg-slate-100 p-1.5">
              {chartOptions.map((option) => {
                const active =
                  activeView === (option === "Table" ? "table" : "chart");
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setActiveView(option === "Table" ? "table" : "chart")
                    }
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-slate-950 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dark data panel */}
          <div className="rounded-xl bg-slate-950 p-5 text-white shadow-2xl shadow-slate-900/30 sm:rounded-[2rem] sm:p-6 lg:p-8">
            {activeView === 'chart' ? (
              <>
                <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr] sm:gap-6">
                  {/* Trend info */}
                  <div className="space-y-3 sm:space-y-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400 sm:text-sm sm:tracking-[0.35em]">
                      Trend
                    </p>
                    <p className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                      {item.value} {item.trend === 'up' ? 'Positif' : 'Negatif'}
                    </p>
                    <p className="max-w-xl text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                      Sinyal pasar dari topik ini memperlihatkan pergerakan saat ini dan tren jangka menengah.
                    </p>
                  </div>

                  {/* Metric cards */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-4">
                    {['Volume', 'Growth', 'Momentum'].map((metric) => (
                      <div key={metric} className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-slate-800/90 sm:rounded-3xl sm:p-5">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 sm:text-xs sm:tracking-[0.35em]">
                          {metric}
                        </p>
                        <p className="mt-2 text-lg font-semibold text-white sm:mt-3 sm:text-xl lg:text-2xl">
                          {metric === 'Volume' ? '84K' : metric === 'Growth' ? item.value : 'High'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chart preview */}
                <div className="mt-6 rounded-xl border border-slate-800/80 bg-slate-900/90 p-4 sm:mt-8 sm:rounded-[1.75rem] sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Chart preview</p>
                      <p className="mt-1 text-xs text-slate-400 sm:mt-2 sm:text-sm">Performa 12 bulan terakhir</p>
                    </div>
                    <span className="self-start rounded-full bg-slate-800 px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-slate-300 sm:px-4 sm:py-2 sm:text-xs">
                      12 bulan terakhir
                    </span>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-4 sm:mt-6 sm:rounded-[1.5rem] sm:p-6">
                    <div className="h-40 w-full overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950/90 p-3 sm:h-52 sm:rounded-[1.5rem] sm:p-4 lg:h-[18rem]">
                      <svg className="h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="none" fill="none">
                        <path
                          d="M0 180 Q50 160 100 120 T200 80 T300 100 T400 40"
                          stroke="url(#chartGrad)"
                          strokeWidth="2.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                        <path
                          d="M0 180 Q50 160 100 120 T200 80 T300 100 T400 40 V200 H0Z"
                          fill="url(#chartFill)"
                          opacity="0.15"
                        />
                        <circle cx="100" cy="120" r="4" fill="#38bdf8" />
                        <circle cx="200" cy="80" r="4" fill="#34d399" />
                        <circle cx="300" cy="100" r="4" fill="#38bdf8" />
                        <circle cx="400" cy="40" r="4" fill="#a78bfa" />
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="400" y2="0">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="50%" stopColor="#34d399" />
                            <stop offset="100%" stopColor="#a78bfa" />
                          </linearGradient>
                          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="200">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="100%" stopColor="transparent" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* ── Table View ── */
              <div className="space-y-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Data tabel</p>
                    <p className="mt-1 text-xs text-slate-400 sm:mt-2 sm:text-sm">Performa 12 bulan terakhir — {item.topic}</p>
                  </div>
                  <span className="self-start rounded-full bg-slate-800 px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-slate-300 sm:px-4 sm:py-2 sm:text-xs">
                    12 bulan terakhir
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-800/80 bg-slate-900/60">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-800">
                        <th className="whitespace-nowrap px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400 sm:px-5 sm:py-3.5 sm:text-xs">
                          Periode
                        </th>
                        <th className="whitespace-nowrap px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400 sm:px-5 sm:py-3.5 sm:text-xs">
                          Nilai
                        </th>
                        <th className="whitespace-nowrap px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400 sm:px-5 sm:py-3.5 sm:text-xs">
                          Volume
                        </th>
                        <th className="whitespace-nowrap px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400 sm:px-5 sm:py-3.5 sm:text-xs">
                          Perubahan
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {tableRows.map((row) => (
                        <tr key={row.period} className="transition hover:bg-slate-800/40">
                          <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-200 sm:px-5 sm:py-3.5">
                            {row.period}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right text-slate-300 sm:px-5 sm:py-3.5">
                            {row.value}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right text-slate-300 sm:px-5 sm:py-3.5">
                            {row.volume}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right sm:px-5 sm:py-3.5">
                            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              row.change.startsWith('+')
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : row.change.startsWith('-')
                                  ? 'bg-rose-500/10 text-rose-400'
                                  : 'bg-slate-500/10 text-slate-400'
                            }`}>
                              {row.change.startsWith('+') ? '↑' : row.change.startsWith('-') ? '↓' : '→'}
                              {row.change}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Summary row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Rata-rata', val: 'US$224,8' },
                    { label: 'Tertinggi', val: 'US$235,1' },
                    { label: 'Terendah', val: 'US$210,4' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-slate-900/80 p-3 text-center ring-1 ring-slate-800/90 sm:rounded-2xl sm:p-4">
                      <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500 sm:text-xs">{stat.label}</p>
                      <p className="mt-1.5 text-base font-semibold text-white sm:mt-2 sm:text-lg">{stat.val}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Analysis paragraphs — always visible */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:rounded-[1.75rem] sm:p-6 lg:p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Analisis</p>
            <h4 className="mt-2 text-lg font-semibold text-slate-950 sm:text-xl">
              Tinjauan Performa {item.topic}
            </h4>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] sm:leading-7">
              <p>
                Berdasarkan data 12 bulan terakhir, {item.topic.toLowerCase()} dalam sektor {sector.label} menunjukkan tren {item.trend === 'up' ? 'positif' : 'negatif'} dengan perubahan sebesar <span className="font-semibold text-slate-900">{item.value}</span>. Pergerakan ini dipengaruhi oleh dinamika pasar domestik dan global yang terus berfluktuasi sepanjang periode observasi. Volume transaksi rata-rata berada pada level moderat, mengindikasikan aktivitas pasar yang cukup stabil meski terdapat variasi antarbulan.
              </p>
              <p>
                Dari sisi fundamental, beberapa faktor utama yang mendorong pergerakan ini antara lain perubahan kebijakan perdagangan, fluktuasi nilai tukar, serta penyesuaian permintaan dari pasar utama di kawasan Asia. Secara kuartalan, kuartal pertama 2026 mencatat pemulihan yang signifikan dibandingkan periode sebelumnya, ditopang oleh musim permintaan tinggi dan stabilisasi rantai pasok pasca-gangguan global.
              </p>
              <p>
                Proyeksi ke depan mengisyaratkan bahwa {item.topic.toLowerCase()} berpotensi {item.trend === 'up' ? 'melanjutkan penguatan' : 'mengalami koreksi lebih lanjut'} dalam jangka menengah, dengan catatan bahwa sentimen pasar global dan kebijakan domestik akan menjadi variabel penentu. Pelaku pasar disarankan untuk memperhatikan indikator-indikator makroekonomi dan data produksi terbaru sebagai acuan pengambilan keputusan.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-4">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-700 sm:text-xs">
                {sector.label}
              </span>
              <span className="text-xs text-slate-500">{item.updated}</span>
            </div>
          </div>
        </div>

        {/* Key Insights Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6 lg:p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Key insights
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-950 sm:mt-3 sm:text-xl">
              Ringkasan utama
            </h3>
            <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
              {highlightBlocks.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-2xl bg-slate-50 p-4 sm:rounded-3xl sm:p-5"
                >
                  <p className="font-semibold text-slate-900">
                    {highlight.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600 sm:mt-2">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6 lg:p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Popular tags
            </p>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
              {sector.topics.map((tag) => (
                <Chip key={tag} label={tag} variant="outline" />
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* ── Related Items Grid ── */}
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {relatedItems.map((itemCard) => (
          <article
            key={itemCard.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              {itemCard.category}
            </p>
            <h3 className="mt-3 text-base font-semibold text-slate-950 sm:mt-4 sm:text-lg">
              {itemCard.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 sm:mt-3">
              {itemCard.excerpt}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500 sm:mt-6">
              <span>{itemCard.source}</span>
              <span>•</span>
              <span>{itemCard.date}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
