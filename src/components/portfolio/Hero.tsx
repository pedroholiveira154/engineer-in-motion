import { useRef, type PointerEvent } from "react";
import { ArrowDown, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";

/** Blocos do diagrama: representam a cadeia que o portfólio conecta. */
const blocks = [
  { code: "HW", label: "Hardware", depth: 18 },
  { code: "SW", label: "Software", depth: 30 },
  { code: "DT", label: "Dados", depth: 22 },
  { code: "PR", label: "Processo", depth: 12 },
];

/**
 * Seção inicial. O diagrama de blocos desloca cada camada em profundidades
 * diferentes conforme o cursor (parallax discreto), sem animação contínua.
 */
export function Hero() {
  const diagramRef = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || !diagramRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    diagramRef.current.style.setProperty("--px", `${(e.clientX - r.left) / r.width - 0.5}`);
    diagramRef.current.style.setProperty("--py", `${(e.clientY - r.top) / r.height - 0.5}`);
  };

  return (
    <section
      id="inicio"
      onPointerMove={onMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-blueprint pt-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,var(--background)_75%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-6 py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="font-mono text-xs tracking-[0.25em] text-primary uppercase">{profile.role}</p>
          <h1 className="mt-5 font-display text-4xl leading-tight font-semibold text-foreground md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/90 md:text-xl">
            Conecto <span className="text-gold font-medium">Tecnologia da Informação</span>,{" "}
            <span className="text-gold font-medium">Engenharia</span> e{" "}
            <span className="text-gold font-medium">Automação</span> para desenvolver soluções inteligentes e eficientes.
          </p>
          <p className="mt-4 max-w-xl text-muted-foreground">{profile.objective}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110 active:scale-[0.97]"
            >
              Ver projetos <ArrowDown className="size-4" />
            </a>
            <a
              href="#contato"
              className="inline-flex items-center rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary/60 hover:text-primary active:scale-[0.97]"
            >
              Contato
            </a>
            {/* Botão de currículo só aparece quando o PDF estiver configurado */}
            {profile.links.resume && (
            <a
              href={profile.links.resume}
              download
              className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium text-muted-foreground transition hover:text-foreground active:scale-[0.97]"
            >
              <FileText className="size-4" /> Currículo
            </a>
            )}
          </div>
        </div>

        <div ref={diagramRef} aria-hidden="true" className="relative mx-auto w-full max-w-sm">
          <div className="absolute top-6 bottom-6 left-1/2 w-px -translate-x-1/2 bg-linear-to-b from-transparent via-primary/50 to-transparent" />
          <div className="relative flex flex-col gap-5">
            {blocks.map((b, i) => (
              <div
                key={b.code}
                className="flex items-center gap-4 rounded-lg border border-border bg-card/80 p-4 shadow-card backdrop-blur-sm transition-transform duration-300 ease-out motion-reduce:transform-none"
                style={{
                  transform: `translate(calc(var(--px, 0) * ${b.depth}px), calc(var(--py, 0) * ${b.depth}px))`,
                  marginLeft: i % 2 ? "2.5rem" : 0,
                  marginRight: i % 2 ? 0 : "2.5rem",
                }}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-md border border-primary/40 font-mono text-xs text-primary">
                  {b.code}
                </span>
                <span className="font-display text-sm text-foreground">{b.label}</span>
                <span className="ml-auto font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
