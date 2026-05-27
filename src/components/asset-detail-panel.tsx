"use client";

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
import { AlertCircle, Bot, CalendarDays, RefreshCw } from "lucide-react";
import type { NormalizedAssetDetails } from "@/services/market-api";
import { currency, decimalCurrency, percent } from "@/lib/format";

export function AssetDetailPanel({ asset }: { asset: NormalizedAssetDetails }) {
  const openDividends = asset.dividends.filter((item) => item.status === "Em aberto");
  const paidDividends = asset.dividends.filter((item) => item.status !== "Em aberto");

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric label="Preço atual" value={asset.price === null ? "-" : decimalCurrency(asset.price)} />
        <Metric label="Variação" value={asset.changePercent === null ? "-" : percent(asset.changePercent)} positive={(asset.changePercent ?? 0) >= 0} />
        <Metric label="Dividend Yield" value={asset.dividendYield === null ? "-" : `${asset.dividendYield.toFixed(2)}%`} />
        <Metric label="Volume" value={asset.volume === null ? "-" : asset.volume.toLocaleString("pt-BR")} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_.85fr]">
        <div className="soft-card rounded-lg p-5">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Histórico de preços</h2>
              <p className="text-sm text-slate-500">Série histórica mensal retornada pela fonte de dados.</p>
            </div>
            <SourceBadge source={asset.source} updatedAt={asset.updatedAt} />
          </div>
          <div className="h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={asset.prices}>
                <defs>
                  <linearGradient id="asset-price" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#1f513f" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#1f513f" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e5e9df" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="#7a8578" tick={{ fontSize: 12 }} />
                <YAxis stroke="#7a8578" tickFormatter={(value) => `R$ ${Number(value).toFixed(0)}`} />
                <Tooltip
                  contentStyle={{ background: "#ffffff", border: "1px solid #d8dfd4", borderRadius: 8, color: "#172033" }}
                  formatter={(value) => decimalCurrency(Number(value))}
                />
                <Area type="monotone" dataKey="close" name="Fechamento" stroke="#1f513f" fill="url(#asset-price)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="soft-card rounded-lg p-5">
          <h2 className="text-xl font-semibold text-white">Resumo fundamentalista</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Row label="Empresa" value={asset.name} />
            <Row label="Setor" value={asset.sector ?? "Não informado"} />
            <Row label="Indústria" value={asset.industry ?? "Não informada"} />
            <Row label="Valor de mercado" value={asset.marketCap === null ? "Não informado" : currency(asset.marketCap)} />
            <Row label="Máxima do dia" value={asset.dayHigh === null ? "-" : decimalCurrency(asset.dayHigh)} />
            <Row label="Mínima do dia" value={asset.dayLow === null ? "-" : decimalCurrency(asset.dayLow)} />
            <Row label="Máxima 52 semanas" value={asset.fiftyTwoWeekHigh === null ? "-" : decimalCurrency(asset.fiftyTwoWeekHigh)} />
            <Row label="Mínima 52 semanas" value={asset.fiftyTwoWeekLow === null ? "-" : decimalCurrency(asset.fiftyTwoWeekLow)} />
          </dl>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[.9fr_1.1fr]">
        <div className="soft-card rounded-lg p-5">
          <h2 className="text-xl font-semibold text-white">Dividendos em aberto</h2>
          <p className="mt-2 text-sm text-slate-500">Eventos anunciados com pagamento futuro, quando a fonte disponibilizar.</p>
          <div className="mt-4 space-y-3">
            {(openDividends.length ? openDividends : asset.dividends.slice(0, 3)).map((item, index) => (
              <DividendRow key={`${item.paymentDate}-${item.amount}-${index}`} dividend={item} />
            ))}
          </div>
        </div>
        <div className="soft-card rounded-lg p-5">
          <h2 className="text-xl font-semibold text-white">Histórico de dividendos</h2>
          <div className="mt-4 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paidDividends.slice(0, 18).reverse()}>
                <CartesianGrid stroke="#e5e9df" strokeDasharray="3 3" />
                <XAxis dataKey="paymentDate" stroke="#7a8578" tick={{ fontSize: 12 }} />
                <YAxis stroke="#7a8578" />
                <Tooltip
                  contentStyle={{ background: "#ffffff", border: "1px solid #d8dfd4", borderRadius: 8, color: "#172033" }}
                  formatter={(value) => decimalCurrency(Number(value))}
                />
                <Bar dataKey="amount" name="Valor por ação/cota" fill="#1f513f" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="soft-card rounded-lg p-5">
        <div className="flex items-start gap-3">
          <Bot className="mt-1 shrink-0 text-ocean" size={24} />
          <div>
            <h2 className="text-xl font-semibold text-white">Assistente para pesquisa do ativo</h2>
            <p className="mt-2 leading-7 text-slate-400">
              Quando a IA for ativada com a OpenAI API, esta área poderá responder perguntas como “vale a pena pelos dividendos?”,
              “qual foi o histórico de pagamentos?” e “quais riscos aparecem nos dados?”. Por enquanto, a página já consolida
              preço, histórico, dividendos pagos e dividendos em aberto.
            </p>
          </div>
        </div>
      </div>

      {asset.source === "mock" ? (
        <div className="rounded-lg border border-amber-400/30 bg-amber-400/10 p-5 text-amber-100">
          <div className="flex gap-3">
            <AlertCircle className="mt-1 shrink-0" />
            <p className="leading-7">
              A fonte real não respondeu ou não há token configurado. A tela está usando dados de demonstração para manter a navegação funcionando.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Metric({ label, value, positive }: { label: string; value: string; positive?: boolean }) {
  return (
    <div className="soft-card rounded-lg p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${positive === undefined ? "text-white" : positive ? "text-mint" : "text-danger"}`}>{value}</p>
    </div>
  );
}

function SourceBadge({ source, updatedAt }: { source: string; updatedAt: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs text-slate-400">
      <RefreshCw size={14} />
      {source === "brapi" ? "Brapi" : "Mock"} • {new Date(updatedAt).toLocaleString("pt-BR")}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-right font-medium text-slate-200">{value}</dd>
    </div>
  );
}

function DividendRow({ dividend }: { dividend: NormalizedAssetDetails["dividends"][number] }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-white">{dividend.label}</p>
          <p className="mt-1 text-sm text-slate-500">{dividend.type}</p>
        </div>
        <span className={dividend.status === "Em aberto" ? "text-gold" : "text-mint"}>{dividend.status}</span>
      </div>
      <div className="mt-3 grid gap-2 text-sm text-slate-400 sm:grid-cols-3">
        <span className="flex items-center gap-2"><CalendarDays size={14} /> Com: {dividend.lastDatePrior ?? "-"}</span>
        <span>Pagamento: {dividend.paymentDate ?? "-"}</span>
        <span className="font-semibold text-white">{decimalCurrency(dividend.amount)}</span>
      </div>
    </div>
  );
}
