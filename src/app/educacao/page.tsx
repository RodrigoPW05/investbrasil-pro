import { BookOpen } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { EducationGrid } from "@/components/education-grid";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";

export default function EducationPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Educação financeira"
        title="Biblioteca completa para decisões melhores"
        description="Conteúdos de renda fixa, renda variável, dividendos, cripto, dolarização, estratégias e riscos, em português claro."
        icon={BookOpen}
      />
      <Section title="Aulas e guias">
        <EducationGrid />
      </Section>
    </AppShell>
  );
}
