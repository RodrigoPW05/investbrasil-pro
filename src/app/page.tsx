"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Landmark,
  LineChart,
  Search,
  ShieldCheck,
  WalletCards
} from "lucide-react";
import { LiveQuotesStrip } from "@/components/live-quotes-strip";
import { MarketNewsList } from "@/components/market-news-list";

type AssetResult = {
  ticker: string;
  name: string;
  type: string;
  price: number | null;
  changePercent: number | null;
  source: "brapi" | "mock";
};

const portfolioData = [
  { mes: "Jan", patrimonio: 100000, dividendos: 820 },
  { mes: "Fev", patrimonio: 104800, dividendos: 910 },
  { mes: "Mar", patrimonio: 109200, dividendos: 1120 },
  { mes: "Abr", patrimonio: 113900, dividendos: 1040 },
  { mes: "Mai", patrimonio: 121400, dividendos: 1360 },
  { mes: "Jun", patrimonio: 128900, dividendos: 1420 },
  { mes: "Jul", patrimonio: 134200, dividendos: 1510 },
  { mes: "Ago", patrimonio: 141700, dividendos: 1680 },
  { mes: "Set", patrimonio: 147300, dividendos: 1740 },
  { mes: "Out", patrimonio: 156400, dividendos: 1830 },
  { mes: "Nov", patrimonio: 164900, dividendos: 1950 },
  { mes: "Dez", patrimonio: 174600, dividendos: 2160 }
];

const quickLinks = [
  { label: "Iniciante", href: "/iniciante", icon: BookOpen },
  { label: "Dashboard", href: "/dashboard", icon: LineChart },
  { label: "Notícias", href: "/noticias", icon: Landmark },
  { label: "Simulador", href: "/simulador", icon: Calculator },
  { label: "Premium", href: "/premium", icon: Landmark }
];

const features = [
  {
    title: "Dados de mercado em uma leitura simples",
    text: "Cotações, dividendos, FIIs, ETFs, cripto e renda fixa organizados para consulta rápida."
  },
  {
    title: "Educação sem complicar",
    text: "Conceitos explicados em português claro, com profundidade crescente para cada perfil."
  },
  {
    title: "Pronto para APIs reais",
    text: "A camada de integração já separa Brapi, Banco Central, CoinGecko, Finnhub, Alpha Vantage e OpenAI."
  }
];

const allocation = [
  { classe: "Renda fixa", valor: 34 },
  { classe: "Ações BR", valor: 26 },
  { classe: "FIIs", valor: 18 },
  { classe: "Exterior", valor: 14 },
  { classe: "Cripto", valor: 8 }
];

const defaultResults: AssetResult[] = [
  { ticker: "PETR4", name: "Petrobras PN", type: "Ação", price: 43.44, changePercent: 0.09, source: "mock" },
  { ticker: "VALE3", name: "Vale ON", type: "Ação", price: 62.18, changePercent: -0.72, source: "mock" },
  { ticker: "HGLG11", name: "CSHG Logística", type: "FII", price: 162.45, changePercent: 0.34, source: "mock" }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AssetResult[]>(defaultResults);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const term = query.trim();
    if (term.length < 3) {
      setResults(defaultResults);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/assets/search?q=${encodeURIComponent(term)}`, {
          cache: "no-store",
          signal: controller.signal
        });
        const data = await response.json();
        setResults(data.results?.length ? data.results : defaultResults);
      } catch {
        if (!controller.signal.aborted) setResults(defaultResults);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 300);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  const monthlyIncome = useMemo(
    () => portfolioData.reduce((total, item) => total + item.dividendos, 0),
    []
  );

  return (
    <main className="min-h-screen bg-[#f6f7f3] text-[#172033]">
      <header className="border-b border-[#dde3d9] bg-[#fbfcf8]/95">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#1f513f] text-sm font-bold text-white">IB</div>
            <div>
              <p className="font-semibold tracking-tight">InvestBrasil Pro</p>
              <p className="text-sm text-[#637064]">Investimentos, dados e educação</p>
            </div>
          </Link>
          <nav className="flex flex-wrap gap-2">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#d8dfd4] bg-white px-3 py-2 text-sm text-[#334033]"
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-14">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-[#d8dfd4] bg-white px-3 py-1 text-sm text-[#526052]">
            Plataforma brasileira para acompanhar investimentos com clareza.
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[#172033] sm:text-5xl">
            Invista com dados reais, linguagem simples e visão de longo prazo.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#526052]">
            O InvestBrasil Pro reúne cotações, dividendos, FIIs, renda fixa, cripto,
            macroeconomia e educação financeira em uma interface direta, sem excesso de ruído.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/ativos/PETR4"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1f513f] px-5 py-3 font-semibold text-white"
            >
              Ver Petrobras <ArrowRight size={18} />
            </Link>
            <Link
              href="/simulador"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#cad4c7] bg-white px-5 py-3 font-semibold text-[#1f513f]"
            >
              Simular patrimônio
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-[#d8dfd4] bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm text-[#637064]">Carteira monitorada</p>
              <p className="mt-1 text-3xl font-semibold">R$ 174.600</p>
            </div>
            <span className="w-fit rounded-lg bg-[#e7f2eb] px-3 py-2 text-sm font-semibold text-[#1f6b4a]">+18,4% no ano</span>
          </div>
          <div className="mt-5 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioData}>
                <defs>
                  <linearGradient id="home-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#1f513f" stopOpacity={0.26} />
                    <stop offset="95%" stopColor="#1f513f" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e5e9df" strokeDasharray="3 3" />
                <XAxis dataKey="mes" stroke="#7a8578" />
                <YAxis stroke="#7a8578" tickFormatter={(value) => `${Number(value) / 1000}k`} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Area type="monotone" dataKey="patrimonio" stroke="#1f513f" fill="url(#home-area)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10">
        <LiveQuotesStrip compact />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10">
        <div className="grid gap-4 md:grid-cols-3">
          <Metric label="Renda passiva no ano" value={formatCurrency(monthlyIncome)} icon={WalletCards} />
          <Metric label="Yield médio estimado" value="8,9%" icon={LineChart} />
          <Metric label="Perfil de risco" value="Moderado" icon={ShieldCheck} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12">
        <MarketNewsList limit={3} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-12 lg:grid-cols-[1fr_.85fr]">
        <div className="rounded-lg border border-[#d8dfd4] bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Pesquisar ativos</h2>
              <p className="mt-2 text-[#637064]">
                Busque por ticker ou por termos como “dividendos Petrobras”.
              </p>
            </div>
            <p className="text-sm text-[#637064]">{loading ? "Consultando dados..." : "Atualização via API interna"}</p>
          </div>
          <label className="relative mt-5 block">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8578]" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Digite PETR4, dividendos Petrobras, VALE3..."
              className="w-full rounded-lg border border-[#cad4c7] bg-[#fbfcf8] py-3 pl-10 pr-4 text-[#172033] outline-none focus:border-[#1f513f]"
            />
          </label>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#e5e9df] text-[#637064]">
                <tr>
                  <th className="py-3 font-medium">Ativo</th>
                  <th className="font-medium">Tipo</th>
                  <th className="font-medium">Preço</th>
                  <th className="font-medium">Variação</th>
                  <th className="font-medium">Fonte</th>
                  <th className="font-medium">Detalhes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf0e8]">
                {results.map((asset) => (
                  <tr key={asset.ticker}>
                    <td className="py-4">
                      <p className="font-semibold">{asset.ticker}</p>
                      <p className="text-[#637064]">{asset.name}</p>
                    </td>
                    <td>{asset.type}</td>
                    <td>{asset.price === null ? "-" : formatMoney(asset.price)}</td>
                    <td className={(asset.changePercent ?? 0) >= 0 ? "text-[#1f6b4a]" : "text-[#b42318]"}>
                      {asset.changePercent === null ? "-" : formatPercent(asset.changePercent)}
                    </td>
                    <td>{asset.source === "brapi" ? "Brapi" : "Demonstração"}</td>
                    <td>
                      <Link href={`/ativos/${asset.ticker}`} className="rounded-lg bg-[#edf3ee] px-3 py-2 font-semibold text-[#1f513f]">
                        Abrir
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border border-[#d8dfd4] bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight">Distribuição da carteira</h2>
          <p className="mt-2 text-[#637064]">Uma visão simples para evitar concentração excessiva.</p>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={allocation}>
                <CartesianGrid stroke="#e5e9df" strokeDasharray="3 3" />
                <XAxis dataKey="classe" stroke="#7a8578" />
                <YAxis stroke="#7a8578" />
                <Tooltip formatter={(value) => `${value}%`} />
                <Bar dataKey="valor" fill="#1f513f" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="border-y border-[#dde3d9] bg-[#fbfcf8]">
        <div className="mx-auto max-w-7xl px-5 py-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">O que a plataforma entrega</h2>
            <p className="mt-3 leading-7 text-[#637064]">
              A proposta é deixar o investidor menos dependente de abas soltas e mais próximo dos dados que importam.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {features.map((item) => (
              <article key={item.title} className="rounded-lg border border-[#d8dfd4] bg-white p-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-[#637064]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-5 py-8 text-sm text-[#637064]">
        InvestBrasil Pro usa dados de mercado para fins informativos. A decisão de investimento continua sendo individual.
      </footer>
    </main>
  );
}

function Metric({
  label,
  value,
  icon: Icon
}: {
  label: string;
  value: string;
  icon: typeof WalletCards;
}) {
  return (
    <div className="rounded-lg border border-[#d8dfd4] bg-white p-5 shadow-sm">
      <Icon className="text-[#1f513f]" size={22} />
      <p className="mt-4 text-sm text-[#637064]">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2
  }).format(value);
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  }).format(value);
}

function formatPercent(value: number) {
  return `${value > 0 ? "+" : ""}${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}%`;
}
