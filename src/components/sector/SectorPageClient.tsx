"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clock3,
  Search,
  TrendingUp,
} from "lucide-react";
import Jumbotron from "@/components/ui/Jumbotron";
import Searchbar from "@/components/ui/Searchbar";
import FilterBadge from "@/components/ui/FilterBadge";
import Card from "@/components/ui/Card";
import SectorCard from "@/components/sector/SectorCard";
import type { SectorPageRecord } from "@/lib/sectors";
import { cn } from "@/lib/cn";

type SectorPageClientProps = {
  sector: SectorPageRecord;
};

export default function SectorPageClient({ sector }: SectorPageClientProps) {
  const [search, setSearch] = useState("");
  const [filterTopic, setFilterTopic] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    return sector.listItems.filter((item) => {
      const matchesSearch =
        !search ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.summary.toLowerCase().includes(search.toLowerCase());
      const matchesTopic = !filterTopic || item.topic === filterTopic;
      return matchesSearch && matchesTopic;
    });
  }, [filterTopic, search, sector.listItems]);

  const badgeItems = filterTopic
    ? [{ key: "topic", label: "Topik", value: filterTopic }]
    : [];

  return (
    <div className="pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mb-8">
        <Jumbotron
          title={sector.label}
          description={sector.description}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Category", href: "/sectors" },
            { label: sector.label },
          ]}
          badge={{
            text: `${sector.listItems.length} data tersedia`,
            variant: "default",
          }}
        />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.9fr_1fr]">
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="font-semibold">Sort by</span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm transition hover:border-slate-300"
                >
                  Semua..
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 min-w-0">
                <Searchbar
                  value={search}
                  onChange={setSearch}
                  onClear={() => setSearch("")}
                  placeholder={`Cari data ${sector.label.toLowerCase()}...`}
                />
              </div>
            </div>

            {badgeItems.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {badgeItems.map((badge) => (
                  <FilterBadge
                    key={badge.key}
                    label={badge.label}
                    value={badge.value}
                    onRemove={() => setFilterTopic(null)}
                  />
                ))}
              </div>
            )}

            <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              <div>
                <p className="font-medium text-slate-900">Menampilkan</p>
                <p>
                  {filteredItems.length} dari {sector.listItems.length} data
                </p>
              </div>
              <div className="hidden sm:block text-slate-500">
                Klik judul untuk membuka ringkasan
              </div>
            </div>

            <div className="space-y-4">
              {filteredItems.map((item) => (
                <SectorCard
                  key={item.id}
                  item={item}
                  href={`/sectors/${sector.slug}/${item.id}`}
                />
              ))}

              {filteredItems.length === 0 && (
                <Card>
                  <div className="py-16 text-center text-slate-500">
                    <TrendingUp className="mx-auto mb-4 h-10 w-10 text-slate-300" />
                    <p className="text-base font-medium text-slate-700">
                      Tidak ada data yang cocok
                    </p>
                    <p className="mt-2 text-sm">
                      Coba ubah kata kunci pencarian atau pilih topik trending
                      lain.
                    </p>
                  </div>
                </Card>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Topik Trending
              </h3>
              <div className="flex flex-wrap gap-2">
                {sector.topics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() =>
                      setFilterTopic(topic === filterTopic ? null : topic)
                    }
                    className={cn(
                      "rounded-full px-4 py-2 text-sm transition",
                      filterTopic === topic
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200",
                    )}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Data Populer
                  </h3>
                  <p className="text-sm text-slate-500">
                    Bacaan paling banyak di sektor ini.
                  </p>
                </div>
                <Link
                  href="#"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Lihat Semua
                </Link>
              </div>
              <div className="space-y-3">
                {sector.popularItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <span className="min-w-[30px] text-sm font-semibold text-amber-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-medium text-slate-900">{item.label}</p>
                      <p className="text-sm text-slate-500">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
