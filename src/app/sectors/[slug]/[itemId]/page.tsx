import { notFound } from "next/navigation";
import { getSectorItem, SECTORS } from "@/lib/sectors";
import SectorDetailContent from "@/components/sector/SectorDetailContent";

type Params = {
  params: Promise<{
    slug: string;
    itemId: string;
  }>;
};

export function generateStaticParams() {
  return SECTORS.flatMap((sector) =>
    sector.listItems.map((item) => ({ slug: sector.slug, itemId: item.id })),
  );
}

export default async function SectorListItemDetailPage({ params }: Params) {
  const { slug, itemId } = await params;
  const result = getSectorItem(slug, itemId);

  if (!result) {
    notFound();
  }

  const { sector, item } = result;

  return <SectorDetailContent sector={sector} item={item} />;
}
