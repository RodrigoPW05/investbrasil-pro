import { beginnerTopics } from "@/lib/data";

export function EducationGrid({ compact = false }: { compact?: boolean }) {
  const topics = compact ? beginnerTopics.slice(0, 8) : beginnerTopics;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {topics.map((topic) => (
        <article key={topic.titulo} className="soft-card rounded-lg p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-white">{topic.titulo}</h3>
            <span className="rounded-md border border-ocean/30 bg-ocean/10 px-2 py-1 text-xs font-semibold text-ocean">
              {topic.nivel}
            </span>
          </div>
          <p className="text-base leading-7 text-slate-300">{topic.resumo}</p>
          <p className="mt-3 text-sm leading-6 text-slate-500">{topic.detalhes}</p>
        </article>
      ))}
    </div>
  );
}
