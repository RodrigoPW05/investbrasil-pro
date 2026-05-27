import { Calculator } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CompoundSimulator } from "@/components/compound-simulator";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";

export default function SimulatorPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Simulador"
        title="Calculadora de juros compostos com inflação"
        description="Informe valor inicial, aporte mensal, rentabilidade anual, inflação média e prazo. O resultado atualiza automaticamente."
        icon={Calculator}
      />
      <Section title="Projeção de patrimônio">
        <CompoundSimulator />
      </Section>
    </AppShell>
  );
}
