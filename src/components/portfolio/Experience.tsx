import { experiences } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Linha do tempo de experiências profissionais, acadêmicas e extracurriculares. */
export function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="03" label="Experiência" title="Trajetória" />
      <ol className="relative border-l border-border">
        {experiences.map((exp, i) => (
          <li key={exp.title} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border border-primary bg-background" />
            <Reveal delay={i * 60}>
              <div className="group rounded-lg p-1 transition-colors">
                <p className="font-mono text-xs text-muted-foreground">{exp.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  {exp.title} <span className="font-normal text-muted-foreground">· {exp.org}</span>
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{exp.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exp.points.map((pt) => (
                    <li key={pt} className="rounded border border-border px-2.5 py-1 text-xs text-foreground/80">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
