import { GraduationCap } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { EducationGrid } from "@/components/education-grid";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";

export default function BeginnerPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Modo iniciante"
        title="Investimentos explicados com calma, clareza e sem jargão"
        description="Conteúdo didático para quem está começando, para pessoas mais velhas e para qualquer investidor que queira revisar conceitos essenciais."
        icon={GraduationCap}
      />
      <Section
        title="Conceitos fundamentais"
        description="Explicações simples, organizadas e profissionais sobre renda fixa, renda variável, ações, FIIs, ETFs, Tesouro Direto, IPCA, CDI, CDB, LCI, LCA, dólar, staking, cripto, trades, dividendos e renda passiva."
      >
        <EducationGrid />
      </Section>
    </AppShell>
  );
}
