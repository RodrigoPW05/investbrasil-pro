import type { LucideIcon } from "lucide-react";

export function MetricCard({
  label,
  value,
  trend,
  icon: Icon
}: {
  label: string;
  value: string;
  trend?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="soft-card rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-3 text-2xl font-bold text-white">{value}</p>
        </div>
        {Icon ? (
          <div className="rounded-lg bg-ocean/12 p-3 text-ocean">
            <Icon size={22} />
          </div>
        ) : null}
      </div>
      {trend ? <p className="mt-4 text-sm font-semibold text-mint">{trend}</p> : null}
    </div>
  );
}
