import { AlertTriangle } from "lucide-react";
import { taxRules } from "@/lib/data";

export function TaxTable() {
  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-amber-400/30 bg-amber-400/10 p-5 text-amber-100">
        <div className="flex gap-3">
          <AlertTriangle className="mt-1 shrink-0" size={22} />
          <p className="leading-7">
            Conteúdo educativo. Regras tributárias podem mudar e situações individuais podem exigir contador. Guarde notas de corretagem,
            comprovantes, DARFs e extratos.
          </p>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {taxRules.map((rule) => (
          <article key={rule.categoria} className="soft-card rounded-lg p-5">
            <h3 className="text-xl font-semibold text-white">{rule.categoria}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Alíquota" value={rule.aliquota} />
              <Row label="Isenção" value={rule.isencao} />
              <Row label="Responsável" value={rule.responsabilidade} />
              <Row label="Atenção" value={rule.alerta} />
            </dl>
          </article>
        ))}
      </div>
      <div className="soft-card rounded-lg p-5">
        <h3 className="text-xl font-semibold text-white">Como gerar DARF em um exemplo simples</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          {[
            "Some todas as vendas e lucros do mês por categoria.",
            "Compense prejuízos anteriores quando permitido.",
            "Calcule o imposto pela alíquota correta.",
            "Emita e pague a DARF até o prazo aplicável."
          ].map((step, index) => (
            <div key={step} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
              <p className="text-sm font-bold text-ocean">Passo {index + 1}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-semibold text-slate-400">{label}</dt>
      <dd className="mt-1 leading-6 text-slate-200">{value}</dd>
    </div>
  );
}
