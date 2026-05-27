"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

type Quote = {
  symbol: string;
  name: string;
  category: string;
  price: number | null;
  currency: "BRL" | "USD";
  changePercent24h: number | null;
  source: "brapi" | "coingecko" | "mock";
  updatedAt: string;
};

export function LiveQuotesStrip({
  symbols = "PETR4,VALE3,ITUB4,HGLG11,BTC,ETH,SOL",
  compact = false
}: {
  symbols?: string;
  compact?: boolean;
}) {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await fetch(`/api/quotes?symbols=${encodeURIComponent(symbols)}`, { cache: "no-store" });
        const data = await response.json();
        if (!active) return;
        setQuotes(data.quotes ?? []);
        setUpdatedAt(data.updatedAt ?? new Date().toISOString());
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    const timer = window.setInterval(load, 30000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [symbols]);

  return (
    <div className="rounded-lg border border-[#d8dfd4] bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold">Cotações ao vivo</p>
          <p className="text-sm text-[#637064]">
            {updatedAt ? `Atualizado ${new Date(updatedAt).toLocaleTimeString("pt-BR")}` : "Carregando dados"}
          </p>
        </div>
        <RefreshCw className={loading ? "animate-spin text-[#1f513f]" : "text-[#7a8578]"} size={18} />
      </div>

      <div className={compact ? "grid gap-2 sm:grid-cols-2 xl:grid-cols-4" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7"}>
        {quotes.map((quote) => (
          <Link
            key={quote.symbol}
            href={quote.category === "Cripto" ? "/crypto" : `/ativos/${quote.symbol}`}
            className="rounded-lg border border-[#edf0e8] bg-[#fbfcf8] p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-[#172033]">{quote.symbol}</p>
                <p className="line-clamp-1 text-xs text-[#637064]">{quote.name}</p>
              </div>
              <span className="rounded-md bg-[#edf3ee] px-2 py-1 text-[11px] text-[#1f513f]">{quote.source}</span>
            </div>
            <p className="mt-3 text-lg font-semibold">{quote.price === null ? "-" : formatMoney(quote.price, quote.currency)}</p>
            <p className={(quote.changePercent24h ?? 0) >= 0 ? "text-sm text-[#1f6b4a]" : "text-sm text-[#b42318]"}>
              {quote.changePercent24h === null ? "-" : formatPercent(quote.changePercent24h)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function formatMoney(value: number, currency: "BRL" | "USD") {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2
  }).format(value);
}

function formatPercent(value: number) {
  return `${value > 0 ? "+" : ""}${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}%`;
}
