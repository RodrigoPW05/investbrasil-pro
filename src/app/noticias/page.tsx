import { Newspaper } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { LiveQuotesStrip } from "@/components/live-quotes-strip";
import { MarketNewsList } from "@/components/market-news-list";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";

export default function NewsPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Notícias de mercado"
        title="Eventos recentes que podem afetar seus investimentos"
        description="Uma área para acompanhar notícias de bolsa, cripto, juros, inflação, dólar, bancos centrais e empresas, com leitura de impacto por ativo."
        icon={Newspaper}
      />

      <Section title="Cotações acompanhadas" description="Preços atualizados automaticamente pela API interna.">
        <LiveQuotesStrip />
      </Section>

      <Section title="Feed de notícias">
        <MarketNewsList />
      </Section>
    </AppShell>
  );
}
