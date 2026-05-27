import { Building, Crown, FileText, LockKeyhole, RadioTower } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { premiumInstitutions } from "@/lib/data";

export default function InstitutionalPage() {
  return (
    <AppShell>
      <PageHero
        eyebrow="Institucional premium"
        title="Área corporativa para relatórios, recomendações e alertas"
        description="Estrutura pronta para assinaturas, times de research, carteiras recomendadas, relatórios privados e IA de suporte ao investidor."
        icon={Building}
      />
      <Section title="Módulos premium">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Research privado", text: "Relatórios, teses, preço-alvo e cenários.", icon: FileText },
            { title: "Alertas institucionais", text: "Notícias, macro, fluxo, dividendos e risco.", icon: RadioTower },
            { title: "Paywall e assinatura", text: "Separação clara entre gratuito e premium.", icon: LockKeyhole }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="soft-card rounded-lg p-5">
                <Icon className="text-gold" size={28} />
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
              </div>
            );
          })}
        </div>
      </Section>
      <Section title="Casas acompanhadas">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {premiumInstitutions.map((name) => (
            <div key={name} className="soft-card rounded-lg p-5">
              <Crown className="text-gold" size={24} />
              <p className="mt-4 text-lg font-semibold text-white">{name}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">Espaço para recomendações, relatórios, exposição setorial e mudanças de carteira.</p>
            </div>
          ))}
        </div>
      </Section>
    </AppShell>
  );
}
