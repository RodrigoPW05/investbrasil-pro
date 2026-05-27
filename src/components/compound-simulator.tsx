"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { currency } from "@/lib/format";

export function CompoundSimulator() {
  const [initial, setInitial] = useState(10000);
  const [monthly, setMonthly] = useState(800);
  const [annualRate, setAnnualRate] = useState(10);
  const [inflation, setInflation] = useState(4);
  const [years, setYears] = useState(20);

  const projection = useMemo(() => {
    const monthlyRate = Math.pow(1 + annualRate / 100, 1 / 12) - 1;
    const inflationRate = Math.pow(1 + inflation / 100, 1 / 12) - 1;
    let total = initial;
    let invested = initial;
    const points = [{ ano: 0, patrimonio: total, real: total, aportado: invested }];

    for (let month = 1; month <= years * 12; month += 1) {
      total = total * (1 + monthlyRate) + monthly;
      invested += monthly;
      if (month % 12 === 0) {
        points.push({
          ano: month / 12,
          patrimonio: Math.round(total),
          real: Math.round(total / Math.pow(1 + inflationRate, month)),
          aportado: invested
        });
      }
    }

    return {
      points,
      total,
      invested,
      earnings: total - invested,
      realTotal: points[points.length - 1]?.real ?? total
    };
  }, [annualRate, inflation, initial, monthly, years]);

  return (
    <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
      <div className="soft-card rounded-lg p-5">
        <div className="space-y-5">
          <NumberField label="Valor inicial" value={initial} onChange={setInitial} prefix="R$" />
          <NumberField label="Aporte mensal" value={monthly} onChange={setMonthly} prefix="R$" />
          <NumberField label="Rentabilidade anual" value={annualRate} onChange={setAnnualRate} suffix="%" />
          <NumberField label="Inflação média anual" value={inflation} onChange={setInflation} suffix="%" />
          <NumberField label="Tempo em anos" value={years} onChange={setYears} suffix="anos" />
        </div>
      </div>
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-3">
          <ResultCard label="Patrimônio projetado" value={currency(projection.total)} />
          <ResultCard label="Rendimento acumulado" value={currency(projection.earnings)} />
          <ResultCard label="Valor real estimado" value={currency(projection.realTotal)} />
        </div>
        <div className="soft-card h-[380px] rounded-lg p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projection.points}>
              <defs>
                <linearGradient id="patrimonio" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#1f513f" stopOpacity={0.24} />
                  <stop offset="95%" stopColor="#1f513f" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e5e9df" strokeDasharray="3 3" />
              <XAxis dataKey="ano" stroke="#7a8578" tickFormatter={(value) => `${value}a`} />
              <YAxis stroke="#7a8578" tickFormatter={(value) => `${Number(value) / 1000}k`} />
              <Tooltip
                contentStyle={{ background: "#ffffff", border: "1px solid #d8dfd4", borderRadius: 8, color: "#172033" }}
                formatter={(value) => currency(Number(value))}
              />
              <Area type="monotone" dataKey="patrimonio" name="Patrimônio" stroke="#1f513f" fill="url(#patrimonio)" strokeWidth={3} />
              <Area type="monotone" dataKey="aportado" name="Total aportado" stroke="#c2902f" fill="transparent" strokeWidth={2} />
              <Area type="monotone" dataKey="real" name="Valor real" stroke="#5f8f6a" fill="transparent" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[#526052]">{label}</span>
      <div className="flex items-center rounded-lg border border-[#cad4c7] bg-[#fbfcf8] px-3">
        {prefix ? <span className="text-[#637064]">{prefix}</span> : null}
        <input
          type="number"
          value={value}
          min={0}
          onChange={(event) => onChange(Number(event.target.value))}
          className="focus-ring w-full border-0 bg-transparent px-3 py-3 text-[#172033] outline-none"
        />
        {suffix ? <span className="whitespace-nowrap text-[#637064]">{suffix}</span> : null}
      </div>
    </label>
  );
}

function ResultCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="soft-card rounded-lg p-5">
      <p className="text-sm text-[#637064]">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-[#172033]">{value}</p>
    </div>
  );
}
