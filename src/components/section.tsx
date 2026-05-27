export function Section({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 max-w-3xl">
          {eyebrow ? <p className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-[#1f513f]">{eyebrow}</p> : null}
          <h2 className="text-2xl font-semibold tracking-tight text-[#172033] sm:text-3xl">{title}</h2>
          {description ? <p className="mt-3 text-base leading-7 text-[#637064]">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
