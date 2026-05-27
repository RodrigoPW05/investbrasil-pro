import { Globe2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { macroCards } from "@/lib/data";

export default function MacroPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Macroeconomia global"
        title="Juros, bancos centrais, moedas, inflação e regulação"
        description="Acompanhe Federal Reserve, Banco Central Europeu, Banco Central do Brasil, SEC, MiCA e FATF em uma leitura objetiva."
        icon={Globe2}
      />
      <Section title="Painel macro">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {macroCards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.nome} className="soft-card rounded-lg p-5">
                <Icon className="text-ocean" size={28} />
                <p className="mt-4 text-lg font-semibold text-white">{card.nome}</p>
                <p className="mt-2 font-medium text-gold">{card.valor}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{card.detalhe}</p>
              </article>
            );
          })}
        </div>
      </Section>
    </AppShell>
  );
}
