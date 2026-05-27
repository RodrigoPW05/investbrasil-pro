import { Building2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AssetSearch } from "@/components/asset-search";
import { Rankings } from "@/components/rankings";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";

export default function FiisPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Fundos imobiliários"
        title="FIIs para renda mensal, diversificação e análise de risco"
        description="Tela preparada para todos os FIIs, dividendos, vacância, segmentos, liquidez, histórico e ranking por rendimento."
        icon={Building2}
      />
      <Section title="Pesquisar FIIs">
        <AssetSearch />
      </Section>
      <Section title="Ranking de FIIs">
        <Rankings />
      </Section>
    </AppShell>
  );
}
