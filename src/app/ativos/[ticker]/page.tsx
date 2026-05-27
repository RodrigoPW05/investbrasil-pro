import { notFound } from "next/navigation";
import { Building2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AssetDetailPanel } from "@/components/asset-detail-panel";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { fetchAssetDetails } from "@/services/market-api";

export default async function AssetPage({ params }: { params: { ticker: string } }) {
  const ticker = params.ticker?.toUpperCase();
  if (!ticker) notFound();

  const asset = await fetchAssetDetails(ticker);

  return (
    <AppShell>
      <PageHero
        eyebrow="Dados reais do ativo"
        title={`${asset.ticker} - ${asset.name}`}
        description="Preço, variação, histórico de preços, dividendos pagos, dividendos em aberto e indicadores consolidados em uma página dedicada."
        icon={Building2}
      />
      <Section title="Painel do ativo">
        <AssetDetailPanel asset={asset} />
      </Section>
    </AppShell>
  );
}
