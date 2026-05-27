import { dividendRanking, fiiRanking } from "@/lib/data";
import { decimalCurrency } from "@/lib/format";

export function Rankings() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <RankingCard title="Ranking de dividendos" items={dividendRanking} />
      <RankingCard title="Ranking de FIIs" items={fiiRanking} />
    </div>
  );
}

function RankingCard({ title, items }: { title: string; items: typeof dividendRanking }) {
  return (
    <div className="soft-card rounded-lg p-5">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map((asset, index) => (
          <div key={asset.ticker} className="flex items-center justify-between gap-4 rounded-lg border border-slate-800 bg-slate-950/60 p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-ocean/12 text-sm font-bold text-ocean">{index + 1}</span>
              <div>
                <p className="font-semibold text-white">{asset.ticker}</p>
                <p className="text-sm text-slate-500">{asset.nome}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-mint">{asset.dividendYield.toFixed(1)}%</p>
              <p className="text-sm text-slate-500">{decimalCurrency(asset.preco)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
