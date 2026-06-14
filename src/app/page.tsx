import Link from "next/link";
import {
  BarChart3,
  Database,
  Shield,
  Zap,
  ArrowRight,
  TrendingUp,
  Users,
  Globe,
  LineChart,
  PieChart,
  Layers,
  AlertCircle,
  CheckCircle2,
  Search,
  Download,
  Code2,
  MessageCircle,
} from "lucide-react";
import Jumbotron from "@/components/ui/Jumbotron";
import DataCard from "@/components/ui/DataCard";
import Card from "@/components/ui/Card";
import MacroTicker from "@/components/ui/MacroTicker";
import { ROUTES } from "@/constants/routes";
import { MacroIndicator } from "@/types/data";

// ─── Sample macro-economic indicators ─────────────────────────────────────────
const macroIndicators: MacroIndicator[] = [
  {
    id: "usd-idr",
    label: "USD/IDR",
    value: "16.245",
    unit: "IDR",
    direction: "neutral",
  },
  {
    id: "gdp-growth",
    label: "GDP Growth",
    value: "+5,11",
    unit: "%",
    direction: "up",
  },
  {
    id: "inflation",
    label: "Inflasi YoY",
    value: "+2,84",
    unit: "%",
    direction: "down",
  },
  {
    id: "trade-balance",
    label: "Neraca Dagang",
    value: "+$3,2B",
    direction: "up",
  },
  { id: "exports", label: "Ekspor", value: "+8,2", unit: "%", direction: "up" },
  {
    id: "poverty",
    label: "Kemiskinan",
    value: "9,03",
    unit: "%",
    direction: "down",
  },
  { id: "gini", label: "Gini Ratio", value: "0,388", direction: "neutral" },
];

// ─── Features bento grid ───────────────────────────────────────────────────────
const features = [
  {
    icon: <Search className="h-6 w-6" />,
    title: "Search & Explore",
    description:
      "Temukan indikator dan cerita data dengan cepat menggunakan pencarian cerdas dan filter sektoral.",
  },
  {
    icon: <Download className="h-6 w-6" />,
    title: "Download Multi-Format",
    description:
      "Ekspor visualisasi dan data mentah ke XLS, PDF, atau gambar untuk laporan dan presentasi.",
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "Embed Charts",
    description:
      "Salin kode embed untuk menampilkan grafik interaktif di publikasi, blog, atau situs internal.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Metadata Transparan",
    description:
      "Setiap dataset dilengkapi sumber resmi dan metodologi sehingga riset Anda lebih dapat dipercaya.",
  },
  {
    icon: <PieChart className="h-6 w-6" />,
    title: "Data Stories",
    description:
      "Narasi berisi insight, anomali, dan tren ringkas yang memudahkan pengambilan keputusan.",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Custom Research",
    description:
      "Layanan B2B untuk laporan data khusus, riset korporat, dan kompilasi data sponsor.",
  },
];

// ─── Use-case cards ────────────────────────────────────────────────────────────
const useCases = [
  {
    title: "Corporate & Marketing",
    description:
      "Competitor benchmarking, campaign analytics, and market trend forecasting.",
    href: ROUTES.corporateMarketing,
    icon: <TrendingUp className="h-8 w-8" />,
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Investors & Finance",
    description:
      "Macro trend correlation, alternative data signals, and portfolio analytics.",
    href: ROUTES.investorsFinance,
    icon: <BarChart3 className="h-8 w-8" />,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Digital & Retail",
    description:
      "Consumer behavior patterns, AOV analytics, and regional demand forecasting.",
    href: ROUTES.digitalRetail,
    icon: <Globe className="h-8 w-8" />,
    color: "from-violet-500 to-purple-600",
  },
];

// ─── Problem → Solution pairs ──────────────────────────────────────────────────
const problemSolutions = [
  {
    problem: "Data tersebar di banyak sumber yang berbeda",
    solution: "Kami kuratkan 70+ sumber resmi menjadi satu portal terpadu",
    icon: <Database className="h-5 w-5" />,
  },
  {
    problem: "Pembaruan data tidak konsisten dan sering terlambat",
    solution:
      "Pipeline otomatis memastikan data diperbarui setiap hari secara real-time",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    problem: "Format data tidak standar dan sulit diproses",
    solution:
      "Semua data tersedia dalam format CSV, JSON, dan API yang siap pakai",
    icon: <Layers className="h-5 w-5" />,
  },
  {
    problem: "Tidak ada jaminan akurasi dan metodologi yang transparan",
    solution:
      "Setiap dataset dilengkapi dokumentasi sumber, metodologi, dan catatan kualitas",
    icon: <Shield className="h-5 w-5" />,
  },
];

export default function HomePage() {
  return (
    <div className="pb-20">
      {/* ── Macro Economic Ticker ───────────────────────────────────────────── */}
      <MacroTicker items={macroIndicators} />

      <div className="space-y-20 pt-8">
        {/* ── Hero ────────────────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Jumbotron
            title="Ubah Data Menjadi Keputusan"
            description="Akses data terverifikasi, insight naratif, dan visualisasi interaktif untuk riset akademis, strategi bisnis, dan jurnalisme data."
            badge={{
              text: "Terpercaya oleh 2.500+ organisasi",
              variant: "success",
            }}
          />
        </section>

        {/* ── Problem → Solution ──────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Masalah yang Kami Selesaikan
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Data Indonesia berkualitas tinggi — tanpa kerumitan pengumpulan
              manual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {problemSolutions.map((item, i) => (
              <div
                key={i}
                className="group relative rounded-2xl border border-slate-200 bg-white overflow-hidden
                           shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                {/* Problem row */}
                <div className="flex items-start gap-3 px-6 pt-5 pb-3">
                  <span className="mt-0.5 flex-shrink-0 text-red-500">
                    <AlertCircle className="h-5 w-5" />
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.problem}
                  </p>
                </div>

                {/* Divider with arrow */}
                <div className="mx-6 border-t border-dashed border-slate-200" />

                {/* Solution row */}
                <div className="flex items-start gap-3 px-6 pt-3 pb-5">
                  <span className="mt-0.5 flex-shrink-0 text-emerald-600">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {item.solution}
                  </p>
                </div>

                {/* Accent left border */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl
                             bg-gradient-to-b from-blue-500 to-indigo-600 opacity-0
                             group-hover:opacity-100 transition-opacity duration-200"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ── Stats ───────────────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <DataCard
              title="Data Points"
              value="2.4B+"
              subtitle="Processed monthly"
              trend={{ value: 18, direction: "up" }}
              icon={<Database className="h-5 w-5" />}
            />
            <DataCard
              title="Clients"
              value="2,500+"
              subtitle="Across 45 countries"
              trend={{ value: 24, direction: "up" }}
              icon={<Users className="h-5 w-5" />}
            />
            <DataCard
              title="Uptime"
              value="99.99%"
              subtitle="Last 12 months"
              trend={{ value: 0.01, direction: "up" }}
              icon={<Zap className="h-5 w-5" />}
            />
            <DataCard
              title="Data Sources"
              value="200+"
              subtitle="Integrated platforms"
              trend={{ value: 12, direction: "up" }}
              icon={<Globe className="h-5 w-5" />}
            />
          </div>
        </section>

        {/* ── Features Bento Grid ─────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Fitur Utama untuk Jurnalisme Data
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Semua fitur yang dibutuhkan untuk mencari, memverifikasi, dan
              membagikan data dengan cepat.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card
                key={i}
                hoverable
                className={i === 0 ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <div className="p-2 w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* ── Data Products ───────────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Data Products
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Kombinasi antara data historikal terstruktur dan cerita yang
              memudahkan analisis.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card hoverable>
              <div className="p-3 rounded-2xl bg-blue-50 inline-flex text-blue-700 mb-4">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Data Stories
              </h3>
              <p className="text-sm text-slate-500 mb-5 leading-relaxed">
                Artikel naratif yang menggabungkan insight data dan visualisasi
                untuk menjelaskan tren yang relevan.
              </p>
              <Link
                href={ROUTES.dataInsight}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Explore Stories
              </Link>
            </Card>
            <Card hoverable>
              <div className="p-3 rounded-2xl bg-blue-50 inline-flex text-blue-700 mb-4">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Data Series
              </h3>
              <p className="text-sm text-slate-500 mb-5 leading-relaxed">
                Dataset historikal terstruktur siap pakai dengan metadata,
                frekuensi pembaruan, dan format ekspor.
              </p>
              <Link
                href={ROUTES.dataSeries}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Browse Series
              </Link>
            </Card>
            <Card hoverable>
              <div className="p-3 rounded-2xl bg-blue-50 inline-flex text-blue-700 mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Metadata Transparan
              </h3>
              <p className="text-sm text-slate-500 mb-5 leading-relaxed">
                Setiap dataset memuat sumber resmi, catatan metodologi, dan
                frekuensi pembaruan untuk mendukung validitas riset.
              </p>
              <Link
                href={ROUTES.methodology}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Learn More
              </Link>
            </Card>
          </div>
        </section>

        {/* ── Use Cases ───────────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Built for Every Industry
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Tailored solutions for corporate strategy, financial analysis, and
              digital commerce.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {useCases.map((uc) => (
              <Link key={uc.href} href={uc.href} className="group">
                <div
                  className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-8 h-full
                                transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-slate-300"
                >
                  <div
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${uc.color} text-white mb-5`}
                  >
                    {uc.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {uc.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">
                    {uc.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:gap-2.5 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 px-8 py-16 text-center">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Data?
              </h2>
              <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
                Start your free trial today and see results within minutes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href={ROUTES.pricing}
                  className="px-8 py-3.5 text-sm font-medium bg-white text-blue-700 rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
                >
                  View Pricing
                </Link>
                <Link
                  href={ROUTES.contact}
                  className="px-8 py-3.5 text-sm font-medium text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
