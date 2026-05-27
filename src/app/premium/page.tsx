import Link from "next/link";
import { Check, Crown, LockKeyhole } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { premiumInstitutions } from "@/lib/data";

export default function PremiumPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Área premium"
        title="Recomendações institucionais e inteligência global"
        description="Paywall visual para relatórios, alertas, recomendações e leitura de mercado inspirada em grandes casas globais."
        icon={Crown}
      />
      <Section title="Recomendações premium">
        <div className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
          <div className="glass rounded-lg p-6">
            <div className="flex items-center gap-3">
              <LockKeyhole className="text-gold" size={30} />
              <div>
                <h3 className="text-2xl font-bold text-white">Conteúdo institucional bloqueado</h3>
                <p className="mt-1 text-slate-400">Assine para acessar carteiras, alertas e relatórios completos.</p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {premiumInstitutions.map((name) => (
                <div key={name} className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
                  <p className="font-semibold text-white">{name}</p>
                  <p className="mt-2 text-sm text-slate-500">Leitura de posicionamento, teses e impacto no mercado.</p>
                </div>
              ))}
            </div>
            <Link href="/institucional" className="mt-6 inline-flex rounded-lg bg-gold px-5 py-3 font-semibold text-ink">
              Assinar Premium
            </Link>
          </div>
          <Comparison />
        </div>
      </Section>
    </AppShell>
  );
}

function Comparison() {
  const rows = [
    ["Busca de ativos", true, true],
    ["Educação financeira", true, true],
    ["Simulador de juros compostos", true, true],
    ["Radar institucional", false, true],
    ["Alertas em tempo real", false, true],
    ["Relatórios globais", false, true],
    ["IA personalizada futura", false, true]
  ] as const;

  return (
    <div className="soft-card rounded-lg p-5">
      <h3 className="text-xl font-semibold text-white">Gratuito vs Premium</h3>
      <div className="mt-4 space-y-3">
        {rows.map(([label, free, premium]) => (
          <div key={label} className="grid grid-cols-[1fr_78px_88px] items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-sm">
            <span className="text-slate-300">{label}</span>
            <span className={free ? "text-mint" : "text-slate-600"}>{free ? <Check size={18} /> : "—"}</span>
            <span className={premium ? "text-gold" : "text-slate-600"}>{premium ? <Check size={18} /> : "—"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
