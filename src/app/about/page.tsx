import type { Metadata } from "next";
import {
  BarChart3,
  MessageCircle,
  Globe,
  Users,
  Shield,
  Zap,
} from "lucide-react";
import Jumbotron from "@/components/ui/Jumbotron";
import Card from "@/components/ui/Card";
import DataCard from "@/components/ui/DataCard";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Tentang Edurover Data",
  description:
    "Pelajari bagaimana Edurover Data menyatukan data terverifikasi menjadi portal yang mudah diakses untuk bisnis, akademisi, dan peneliti.",
};

const problemSolutions = [
  {
    problem: "Data tersebar di banyak sumber yang berbeda",
    solution: "Kami menyatukan 70+ sumber resmi dalam satu portal terpusat.",
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    problem: "Validasi data yang lambat dan tak transparan",
    solution:
      "Setiap dataset dilengkapi metadata sumber, metodologi, dan catatan kualitas.",
    icon: <Shield className="h-5 w-5" />,
  },
  {
    problem: "Konten data sulit dibagikan dan dipublikasikan",
    solution:
      "Gunakan embed code untuk membagikan visualisasi interaktif dengan mudah.",
    icon: <Globe className="h-5 w-5" />,
  },
  {
    problem: "Pengguna kesulitan melakukan analisis mandiri",
    solution:
      "Fitur Data Stories dan Data Series membantu analisis naratif dan eksploratif.",
    icon: <Users className="h-5 w-5" />,
  },
];

const audienceSegments = [
  {
    title: "Untuk Peneliti & Akademisi",
    points: [
      "Akses dataset historikal terstruktur yang siap analisis.",
      "Metadata lengkap dan sumber resmi seperti BPS, BI, IMF, dan World Bank.",
      "Ekspor data ke CSV / XLS untuk pemodelan dan publikasi ilmiah.",
      "Data stories yang menjelaskan tren dan anomali secara naratif.",
    ],
  },
  {
    title: "Untuk Bisnis & Institusi",
    points: [
      "Analisis pasar cepat dengan data makro dan indikator kunci.",
      "Fitur paket berlangganan untuk akses premium dan unduhan multi-format.",
      "Layanan riset khusus dan dukungan B2B untuk laporan kustom.",
      "Dashboard yang dapat diembed dan digunakan untuk presentasi.",
    ],
  },
];

const testimonials = [
  {
    quote:
      "Edurover Data membantu tim kami mendapatkan data makro yang akurat dan terpercaya dalam hitungan menit.",
    name: "Dr. Wulan Prasetya",
    role: "Peneliti Ekonomi, Universitas Indonesia",
  },
  {
    quote:
      "Dengan visualisasi interaktif dan embed code, kami bisa menyajikan laporan riset secara profesional.",
    name: "Raka Santoso",
    role: "Direktur Riset, PT Insight Analytica",
  },
  {
    quote:
      "Akses data historikal dan narasi insight membuat presentasi kami lebih tajam dan berbobot.",
    name: "Intan Dewi",
    role: "Manajer Strategi, Startup FinTech",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-20 pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Satu Portal, Beragam Data"
          description="Edurover Data adalah portal data terverifikasi yang mendukung keputusan bisnis, riset akademis, dan jurnalisme data dengan insight, series, dan metadata sumber yang jelas."
          badge={{
            text: "Data-as-a-Service untuk Indonesia",
            variant: "success",
          }}
          breadcrumbs={[
            { label: "Home", href: ROUTES.home },
            { label: "About" },
          ]}
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">
              Tantangan data yang kami jawab
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Di era data sekarang, informasi yang tersebar, sumber yang tidak
              transparan, dan format yang tidak konsisten membuat analisis
              menjadi sulit. Edurover Data hadir untuk menyederhanakan proses
              riset dengan satu platform yang fokus pada akurasi, kemudahan
              akses, dan storytelling berbasis data.
            </p>
          </div>
          <div className="space-y-4">
            {problemSolutions.map((item) => (
              <div
                key={item.problem}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3 text-blue-600">
                  <div className="p-2 rounded-2xl bg-blue-50">{item.icon}</div>
                  <span className="text-sm font-semibold">{item.solution}</span>
                </div>
                <p className="text-sm text-slate-500">{item.problem}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {audienceSegments.map((segment) => (
            <Card key={segment.title} hoverable>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                  {segment.title}
                </h3>
                <ul className="space-y-3">
                  {segment.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DataCard
            title="Sumber Terverifikasi"
            value="70+"
            subtitle="Sumber resmi nasional dan internasional"
            icon={<Shield className="h-5 w-5" />}
          />
          <DataCard
            title="Indikator"
            value="2,300+"
            subtitle="Akses analisis makro dan mikro"
            icon={<BarChart3 className="h-5 w-5" />}
          />
          <DataCard
            title="Konten"
            value="Data Stories"
            subtitle="Narasi data yang mudah dipahami"
            icon={<MessageCircle className="h-5 w-5" />}
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Testimoni</h2>
            <p className="text-sm text-slate-500">
              Dikumpulkan dari pengguna riset, institusi, dan tim strategis.
            </p>
          </div>
          <span className="text-sm text-slate-400">
            Swipe untuk melihat semua
          </span>
        </div>

        <div className="overflow-x-auto pb-3">
          <div className="inline-flex gap-4 min-w-[900px]">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="min-w-[280px] rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-slate-600 leading-relaxed mb-4">
                  “{item.quote}”
                </p>
                <div className="text-sm">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-slate-400">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-10 text-white shadow-lg shadow-blue-500/20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div>
              <h2 className="text-3xl font-bold">Gabung sekarang</h2>
              <p className="mt-3 text-slate-100 max-w-xl">
                Tingkatkan riset data Anda dengan akses premium, ekspor
                multi-format, dan dukungan B2B khusus.
              </p>
            </div>
            <div className="space-y-3 text-sm text-slate-100">
              <p>
                <strong>Sebelum:</strong> Akses terbatas, waktu analisis lama.
              </p>
              <p>
                <strong>Sesudah:</strong> Akses cepat, data siap analisis, dan
                laporan riset yang valid.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
              >
                Hubungi Sales
              </Button>
              <Button variant="primary" size="md" className="w-full sm:w-auto">
                Lihat Paket
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
