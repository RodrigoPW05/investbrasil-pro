import { WalletCards } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AssetSearch } from "@/components/asset-search";
import { GrowthChart } from "@/components/charts";
import { Rankings } from "@/components/rankings";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { freeFeatures } from "@/lib/data";

export default function FreePage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Área gratuita"
        title="Ferramentas essenciais para aprender, pesquisar e acompanhar ativos"
        description="Acesso aberto a educação financeira, pesquisa de ativos, rankings, gráficos, dividendos, FIIs, ETFs, cripto e simulador."
        icon={WalletCards}
      />
      <Section title="Incluído no plano gratuito">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {freeFeatures.map((feature) => (
            <div key={feature} className="rounded-lg border border-slate-800 bg-slate-950/70 p-4 text-sm font-medium text-slate-200">
              {feature}
            </div>
          ))}
        </div>
      </Section>
      <Section title="Busca, gráficos e rankings">
        <AssetSearch />
        <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
          <GrowthChart />
          <Rankings />
        </div>
      </Section>
    </AppShell>
  );
}
