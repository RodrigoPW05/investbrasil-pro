import { BellRing, CandlestickChart, Landmark, RadioTower, ShieldAlert, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { macroCards } from "@/lib/data";

const advanced = [
  { titulo: "Radar institucional", descricao: "Leitura de fluxo, posicionamento setorial, valuation e movimentos de grandes casas.", icon: Landmark },
  { titulo: "Fluxo institucional", descricao: "Monitoramento de compra e venda por estrangeiros, fundos locais e tesourarias.", icon: TrendingUp },
  { titulo: "Recomendações globais", descricao: "Cenários para Brasil, EUA, Europa, China, commodities, moedas e renda fixa global.", icon: CandlestickChart },
  { titulo: "Alertas em tempo real", descricao: "Preço, dividendos, fatos relevantes, CPI, payroll, FOMC, Copom e regulação cripto.", icon: BellRing },
  { titulo: "Regulamentação cripto", descricao: "SEC, MiCA, FATF, stablecoins, ETFs, custódia e prevenção a lavagem de dinheiro.", icon: ShieldAlert },
  { titulo: "Notícias institucionais", descricao: "Resumo de eventos relevantes com impacto potencial em risco e alocação.", icon: RadioTower }
];

export default function AdvancedPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Modo avançado"
        title="Inteligência de mercado para investidores experientes"
        description="Área premium com radar institucional, macroeconomia, bancos centrais, fluxo, regulação cripto, recomendações globais e alertas em tempo real."
        icon={CandlestickChart}
      />
      <Section title="Ferramentas institucionais">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {advanced.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.titulo} className="soft-card rounded-lg p-5">
                <Icon className="text-ocean" size={28} />
                <h3 className="mt-4 text-lg font-semibold text-white">{item.titulo}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.descricao}</p>
              </article>
            );
          })}
        </div>
      </Section>
      <Section title="Bancos centrais e regulação">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {macroCards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.nome} className="soft-card rounded-lg p-5">
                <Icon className="text-gold" size={26} />
                <p className="mt-4 text-lg font-semibold text-white">{card.nome}</p>
                <p className="mt-2 font-medium text-ocean">{card.valor}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{card.detalhe}</p>
              </article>
            );
          })}
        </div>
      </Section>
    </AppShell>
  );
}
