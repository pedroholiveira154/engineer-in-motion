import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Links profissionais e currículo. */
export function Contact() {
  const { links } = profile;
  const items = [
    { label: "E-mail", value: links.email, href: `mailto:${links.email}`, Icon: Mail },
    { label: "LinkedIn", value: "Perfil profissional", href: links.linkedin, Icon: Linkedin },
    { label: "GitHub", value: "Repositórios", href: links.github, Icon: Github },
    { label: "Currículo", value: "Baixar PDF", href: links.resume, Icon: FileText },
  ];
  return (
    <section id="contato" className="border-t border-border bg-blueprint">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading index="06" label="Contato" title="Vamos conversar" />
        <Reveal>
          <p className="max-w-xl text-muted-foreground">
            Aberto a estágios e oportunidades em automação, engenharia e tecnologia.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ label, value, href, Icon }, i) => (
            <Reveal key={label} delay={i * 60}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex h-full items-center gap-4 rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/50 active:scale-[0.98]"
              >
                <Icon className="size-5 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-foreground">{label}</span>
                  <span className="block truncate text-xs text-muted-foreground group-hover:text-primary">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}
