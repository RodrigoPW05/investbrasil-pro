import type { LucideIcon } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  icon: Icon
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}) {
  return (
    <section className="market-grid border-b border-[#dde3d9] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#1f513f]">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#172033] sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#637064]">{description}</p>
        </div>
        {Icon ? (
          <div className="grid h-24 w-24 place-items-center rounded-lg border border-[#c6d8ca] bg-[#e7f2eb] text-[#1f513f]">
            <Icon size={42} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
