import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "@/data/portfolio";

/**
 * Detalhes do projeto usando o <dialog> nativo: foco, tecla Esc e
 * acessibilidade já vêm do navegador, sem biblioteca extra.
 */
export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (project && !dlg.open) dlg.showModal();
    if (!project && dlg.open) dlg.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // Clique no fundo (fora do conteúdo) fecha o diálogo
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[90vh] w-[min(720px,92vw)] overflow-y-auto rounded-xl border border-border bg-card p-0 text-card-foreground"
    >
      {project && (
        <div className="p-7 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-[0.15em] text-primary uppercase">{project.tag}</p>
              <h3 id="project-dialog-title" className="mt-2 font-display text-2xl font-semibold">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="shrink-0 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-5" />
            </button>
          </div>
          <dl className="mt-8 grid gap-6 md:grid-cols-2">
            <Block title="Problema">{project.problem}</Block>
            <Block title="Objetivo">{project.goal}</Block>
          </dl>
          <List title="Minha contribuição" items={project.contribution} />
          <List title="Resultados" items={project.results} />
          <h4 className="mt-8 font-mono text-xs tracking-[0.2em] text-primary uppercase">Tecnologias</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
}

function Block({ title, children }: { title: string; children: string }) {
  return (
    <div>
      <dt className="font-mono text-xs tracking-[0.2em] text-primary uppercase">{title}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</dd>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h4 className="mt-8 font-mono text-xs tracking-[0.2em] text-primary uppercase">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm text-foreground/90">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> {i}
          </li>
        ))}
      </ul>
    </>
  );
}
