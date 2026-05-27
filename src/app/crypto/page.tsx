import { Bitcoin, ShieldAlert, TrendingUp, Zap } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { MiniMarketChart } from "@/components/charts";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { cryptoIndicators } from "@/lib/data";

export default function CryptoPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Criptomoedas"
        title="Bitcoin, Ethereum, Solana, stablecoins, ETFs e staking"
        description="Área profissional para entender tese, risco, volatilidade, renda passiva em cripto, ETFs, regulamentação e valorização histórica."
        icon={Bitcoin}
      />
      <Section title="Indicadores cripto">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cryptoIndicators.map((item) => (
            <article key={item.ativo} className="soft-card rounded-lg p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{item.ativo}</h3>
                <span className="rounded-md border border-slate-700 px-2 py-1 text-xs text-slate-300">{item.risco}</span>
              </div>
              <p className="mt-3 text-lg font-semibold text-mint">{item.valorizacao}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.tese}</p>
              <MiniMarketChart dataKey="ibovespa" />
            </article>
          ))}
        </div>
      </Section>
      <Section title="Riscos e regulamentação">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Volatilidade", text: "Cripto pode variar muito em poucos dias. Use posição compatível com seu perfil.", icon: TrendingUp },
            { title: "Custódia", text: "Avalie exchange, carteira, chaves, autenticação e risco operacional.", icon: ShieldAlert },
            { title: "Staking", text: "Pode gerar renda passiva, mas envolve bloqueio, slashing, preço e tributação.", icon: Zap }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="soft-card rounded-lg p-5">
                <Icon className="text-ocean" size={26} />
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
              </div>
            );
          })}
        </div>
      </Section>
    </AppShell>
  );
}
