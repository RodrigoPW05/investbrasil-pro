import { Coins } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { DividendChart } from "@/components/charts";
import { Rankings } from "@/components/rankings";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";

export default function DividendsPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Dividendos"
        title="Renda passiva, histórico e próximos pagamentos"
        description="Ranking de dividend yield, histórico mensal, dividendos futuros anunciados e visão de crescimento para reinvestimento."
        icon={Coins}
      />
      <Section title="Histórico de renda passiva">
        <DividendChart />
      </Section>
      <Section title="Rankings">
        <Rankings />
      </Section>
    </AppShell>
  );
}
