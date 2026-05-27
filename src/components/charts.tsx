"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { portfolioHistory, professionalCharts } from "@/lib/data";
import { currency } from "@/lib/format";

const colors = ["#1f513f", "#5f8f6a", "#c2902f", "#7c6f95", "#b56558"];
const grid = "#e5e9df";
const axis = "#7a8578";
const tooltip = { background: "#ffffff", border: "1px solid #d8dfd4", borderRadius: 8, color: "#172033" };

export function GrowthChart() {
  return (
    <div className="soft-card h-[360px] rounded-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={portfolioHistory}>
          <defs>
            <linearGradient id="carteira" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#1f513f" stopOpacity={0.24} />
              <stop offset="95%" stopColor="#1f513f" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={grid} strokeDasharray="3 3" />
          <XAxis dataKey="mes" stroke={axis} />
          <YAxis stroke={axis} tickFormatter={(value) => `${Number(value) / 1000}k`} />
          <Tooltip
            contentStyle={tooltip}
            formatter={(value) => currency(Number(value))}
          />
          <Area type="monotone" dataKey="carteira" name="Carteira" stroke="#1f513f" fill="url(#carteira)" strokeWidth={3} />
          <Line type="monotone" dataKey="ibovespa" name="Ibovespa" stroke="#c2902f" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DividendChart() {
  return (
    <div className="soft-card h-[320px] rounded-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={portfolioHistory}>
          <CartesianGrid stroke={grid} strokeDasharray="3 3" />
          <XAxis dataKey="mes" stroke={axis} />
          <YAxis stroke={axis} />
          <Tooltip
            contentStyle={tooltip}
            formatter={(value) => currency(Number(value))}
          />
          <Bar dataKey="dividendos" name="Dividendos" fill="#1f513f" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AllocationChart() {
  return (
    <div className="soft-card h-[320px] rounded-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={professionalCharts} dataKey="value" nameKey="label" innerRadius={64} outerRadius={108} paddingAngle={4}>
            {professionalCharts.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltip} />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-2 text-sm text-[#637064] sm:grid-cols-3">
        {professionalCharts.map((item, index) => (
          <span key={item.label} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[index] }} />
            {item.label} {item.value}%
          </span>
        ))}
      </div>
    </div>
  );
}

export function MiniMarketChart({ dataKey = "carteira" }: { dataKey?: "carteira" | "ibovespa" }) {
  return (
    <div className="h-28">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={portfolioHistory}>
          <Line type="monotone" dataKey={dataKey} stroke={dataKey === "carteira" ? "#1f513f" : "#c2902f"} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
