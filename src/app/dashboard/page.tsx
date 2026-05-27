import { BarChart3, Coins, Globe2, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AllocationChart, DividendChart, GrowthChart } from "@/components/charts";
import { MetricCard } from "@/components/metric-card";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { AssetSearch } from "@/components/asset-search";
import { marketSignals } from "@/lib/data";

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Dashboard financeiro"
        title="Controle patrimonial, renda passiva e risco em uma tela"
        description="Painel moderno com indicadores de carteira, exposição por classe, evolução histórica, dividendos e busca de ativos."
        icon={BarChart3}
      />
      <Section title="Indicadores da carteira">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {marketSignals.map((signal, index) => (
            <MetricCard key={signal.label} label={signal.label} value={signal.value} trend={signal.trend} icon={[BarChart3, Coins, ShieldCheck, Globe2][index]} />
          ))}
        </div>
      </Section>
      <Section title="Gráficos profissionais">
        <div className="grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
          <GrowthChart />
          <AllocationChart />
        </div>
        <div className="mt-5">
          <DividendChart />
        </div>
      </Section>
      <Section title="Pesquisa de ativos">
        <AssetSearch />
      </Section>
    </AppShell>
  );
}
