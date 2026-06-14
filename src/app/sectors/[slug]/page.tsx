import { notFound } from "next/navigation";
import { getSectorBySlug, SECTORS } from "@/lib/sectors";
import SectorPageClient from "@/components/sector/SectorPageClient";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return SECTORS.map((sector) => ({ slug: sector.slug }));
}

export default async function SectorDetailPage({ params }: Params) {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);

  if (!sector) {
    notFound();
  }

  return <SectorPageClient sector={sector} />;
}
