"use client";

import { ExternalLink, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type NewsItem = {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  category: "Ações" | "Cripto" | "Macro" | "Brasil" | "Global";
  impact: "Alto" | "Médio" | "Baixo";
  summary: string;
  related: string[];
  provider: "finnhub" | "newsapi" | "mock";
};

const categories = ["Todos", "Ações", "Cripto", "Macro", "Brasil", "Global"];

export function MarketNewsList({ limit }: { limit?: number }) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [category, setCategory] = useState("Todos");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      try {
        const param = category === "Todos" ? "todos" : category.toLowerCase();
        const response = await fetch(`/api/news?category=${encodeURIComponent(param)}`, { cache: "no-store" });
        const data = await response.json();
        if (!active) return;
        setNews(data.news ?? []);
        setUpdatedAt(data.updatedAt ?? new Date().toISOString());
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    const timer = window.setInterval(load, 10 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [category]);

  const visibleNews = useMemo(() => {
    const filtered = category === "Todos" ? news : news.filter((item) => item.category === category);
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [category, limit, news]);

  return (
    <div className="rounded-lg border border-[#d8dfd4] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Notícias que mexem com mercado</h2>
          <p className="mt-2 text-[#637064]">
            Leitura rápida de eventos que podem afetar bolsa, cripto, juros, dólar e commodities.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#637064]">
          <RefreshCw className={loading ? "animate-spin text-[#1f513f]" : "text-[#7a8578]"} size={16} />
          {updatedAt ? new Date(updatedAt).toLocaleTimeString("pt-BR") : "Atualizando"}
        </div>
      </div>

      {!limit ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-lg border px-3 py-2 text-sm ${
                category === item
                  ? "border-[#1f513f] bg-[#e7f2eb] text-[#1f513f]"
                  : "border-[#d8dfd4] bg-[#fbfcf8] text-[#526052]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-5 grid gap-4">
        {visibleNews.map((item) => (
          <article key={item.id} className="rounded-lg border border-[#edf0e8] bg-[#fbfcf8] p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap gap-2">
                  <Badge label={item.category} />
                  <Badge label={`Impacto ${item.impact}`} tone={item.impact} />
                  <Badge label={item.provider === "mock" ? "Demonstração" : item.provider} />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#172033]">{item.title}</h3>
                <p className="mt-2 leading-7 text-[#637064]">{item.summary}</p>
              </div>
              {item.url !== "#" ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1f513f] px-3 py-2 text-sm font-semibold text-white"
                >
                  Ler <ExternalLink size={15} />
                </a>
              ) : null}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[#637064]">
              <span>{item.source}</span>
              <span>•</span>
              <span>{new Date(item.publishedAt).toLocaleString("pt-BR")}</span>
              <span>•</span>
              <span>Afeta: {item.related.join(", ")}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Badge({ label, tone }: { label: string; tone?: NewsItem["impact"] }) {
  const color = tone === "Alto"
    ? "border-[#f1c7c2] bg-[#fff4f2] text-[#b42318]"
    : tone === "Médio"
      ? "border-[#ead7a7] bg-[#fff8e8] text-[#8a5a00]"
      : "border-[#d8dfd4] bg-white text-[#526052]";

  return <span className={`rounded-md border px-2 py-1 text-xs ${color}`}>{label}</span>;
}
