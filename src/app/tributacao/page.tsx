import { ReceiptText } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { TaxTable } from "@/components/tax-table";

export default function TaxPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Tributação brasileira"
        title="Impostos sobre ações, FIIs, ETFs, cripto, renda fixa e exterior"
        description="Área educativa com alíquotas, DARF, isenções, IRRF, declaração manual, day trade, swing trade, dividendos e exemplos simples."
        icon={ReceiptText}
      />
      <Section title="Regras, alertas e exemplos">
        <TaxTable />
      </Section>
    </AppShell>
  );
}
