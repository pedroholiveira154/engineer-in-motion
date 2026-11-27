import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Formação técnica, cursos e certificações. */
export function Education() {
  return (
    <section id="formacao" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="05" label="Formação" title="Formação e certificações" />
      <div className="grid gap-5 md:grid-cols-3">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={i * 80}>
            <article className="h-full rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
              <GraduationCap className="size-5 text-primary" />
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">{e.title}</h3>
              <p className="mt-1 text-sm text-foreground/80">{e.org}</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{e.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
