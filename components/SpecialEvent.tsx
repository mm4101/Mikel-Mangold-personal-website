import { specialEvent } from "../content";

export function SpecialEvent() {
  if (!specialEvent.show) return null;

  return (
    <section id="event" className="py-10">
      <div className="rounded-2xl border border-accent/40 bg-accent/5 p-6 md:p-8">
        <p className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-accent">
          <span className="h-2 w-2 rounded-full bg-accent" />
          {specialEvent.badge}
        </p>
        <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
          {specialEvent.title}
        </h2>
        <p className="mt-2 text-ink/60">{specialEvent.date}</p>
        <p className="mt-4 text-ink/75 leading-relaxed">{specialEvent.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={specialEvent.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-accent text-paper rounded-full font-medium hover:opacity-90 transition"
          >
            {specialEvent.ctaLabel}
          </a>
          <a
            href={specialEvent.siteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-4 hover:opacity-80 transition"
          >
            {specialEvent.siteLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
