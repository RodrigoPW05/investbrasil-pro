"use client";

import Link from "next/link";
import { ExternalLink, RefreshCw, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { assets } from "@/lib/data";
import { decimalCurrency, percent } from "@/lib/format";

type LiveResult = {
  ticker: string;
  name: string;
  type: string;
  price: number | null;
  changePercent: number | null;
  source: "brapi" | "mock";
};

export function AssetSearch() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Todos");
  const [liveResults, setLiveResults] = useState<LiveResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  const result = useMemo(() => {
    return assets.filter((asset) => {
      const matchText = `${asset.ticker} ${asset.nome} ${asset.setor}`.toLowerCase().includes(query.toLowerCase());
      const matchType = type === "Todos" || asset.tipo === type;
      return matchText && matchType;
    });
  }, [query, type]);

  useEffect(() => {
    const search = query.trim();
    if (search.length < 3) {
      setLiveResults([]);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/assets/search?q=${encodeURIComponent(search)}`, {
          cache: "no-store",
          signal: controller.signal
        });
        const data = await response.json();
        setLiveResults(data.results ?? []);
        setUpdatedAt(data.updatedAt ?? new Date().toISOString());
      } catch {
        if (!controller.signal.aborted) {
          setLiveResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [query]);

  useEffect(() => {
    if (query.trim().length < 3) return;

    const interval = window.setInterval(async () => {
      try {
        const response = await fetch(`/api/assets/search?q=${encodeURIComponent(query.trim())}`, {
          cache: "no-store"
        });
        const data = await response.json();
        setLiveResults(data.results ?? []);
        setUpdatedAt(data.updatedAt ?? new Date().toISOString());
      } catch {
        // Mantém os últimos dados visíveis se a fonte oscilar.
      }
    }, 30000);

    return () => window.clearInterval(interval);
  }, [query]);

  const liveMode = query.trim().length >= 3 && liveResults.length > 0;
  const openAsset = (ticker: string) => {
    window.location.assign(`/ativos/${ticker}`);
  };

  return (
    <div className="soft-card rounded-lg p-4">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Busca inteligente em tempo real</p>
          <p className="text-sm text-slate-500">Exemplo: digite “dividendos petrobras” ou “PETR4”.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <RefreshCw className={loading ? "animate-spin text-ocean" : "text-slate-600"} size={14} />
          {updatedAt ? `Atualizado ${new Date(updatedAt).toLocaleTimeString("pt-BR")}` : "Pronto para consultar"}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_220px]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Digite PETR4, dividendos Petrobras, HGLG11..."
            className="focus-ring w-full rounded-lg border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 text-slate-100 placeholder:text-slate-500"
          />
        </label>
        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          className="focus-ring rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100"
        >
          {["Todos", "Ação", "FII", "ETF", "Cripto", "Renda fixa"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="py-3">Ativo</th>
              <th>Tipo</th>
              <th>Setor</th>
              <th>Preço</th>
              <th>Variação</th>
              <th>Dividend Yield</th>
              <th>Risco</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {liveMode
              ? liveResults.map((asset) => (
                  <tr key={asset.ticker} className="text-slate-300">
                    <td className="py-4">
                      <Link
                        href={`/ativos/${asset.ticker}`}
                        onClick={(event) => {
                          event.preventDefault();
                          openAsset(asset.ticker);
                        }}
                        className="group inline-flex items-center gap-2 font-semibold text-white hover:text-ocean"
                      >
                        {asset.ticker}
                        <ExternalLink className="opacity-0 transition group-hover:opacity-100" size={14} />
                      </Link>
                      <span className="ml-2 text-slate-500">{asset.name}</span>
                    </td>
                    <td>{asset.type}</td>
                    <td>{asset.source === "brapi" ? "Brapi" : "Demonstração"}</td>
                    <td>{asset.price === null ? "-" : decimalCurrency(asset.price)}</td>
                    <td className={(asset.changePercent ?? 0) >= 0 ? "text-mint" : "text-danger"}>
                      {asset.changePercent === null ? "-" : percent(asset.changePercent)}
                    </td>
                    <td>Ver página</td>
                    <td>
                      <Link
                        href={`/ativos/${asset.ticker}`}
                        onClick={(event) => {
                          event.preventDefault();
                          openAsset(asset.ticker);
                        }}
                        className="rounded-md border border-ocean/30 px-3 py-1.5 text-xs font-semibold text-ocean hover:bg-ocean/10"
                      >
                        Abrir dados
                      </Link>
                    </td>
                  </tr>
                ))
              : result.map((asset) => (
              <tr key={asset.ticker} className="text-slate-300">
                <td className="py-4">
                  <Link
                    href={`/ativos/${asset.ticker}`}
                    onClick={(event) => {
                      event.preventDefault();
                      openAsset(asset.ticker);
                    }}
                    className="font-semibold text-white hover:text-ocean"
                  >
                    {asset.ticker}
                  </Link>
                  <span className="ml-2 text-slate-500">{asset.nome}</span>
                </td>
                <td>{asset.tipo}</td>
                <td>{asset.setor}</td>
                <td>{decimalCurrency(asset.preco)}</td>
                <td className={asset.variacao >= 0 ? "text-mint" : "text-danger"}>{percent(asset.variacao)}</td>
                <td>{asset.dividendYield ? `${asset.dividendYield.toFixed(1)}%` : "-"}</td>
                <td>{asset.risco}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
