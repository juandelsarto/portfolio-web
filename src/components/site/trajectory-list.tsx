"use client";

import { useId, useState } from "react";

import { cn } from "@/lib/utils";

export interface Job {
  years: string;
  company: string;
  role: string;
  summary: string;
  /** Hitos del puesto: qué se hizo y en qué tipo de producto, uno por ítem. */
  milestones: string[];
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "size-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
        open && "rotate-180",
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

function JobRow({
  job,
  defaultOpen,
  milestonesLabel,
}: {
  job: Job;
  defaultOpen: boolean;
  milestonesLabel: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const detailId = useId();
  const summaryId = useId();

  return (
    <li className="draw-top-line border-t border-border">
      {/* El heading y el botón llevan solo empresa y rol (así se lee la lista
          de headings); años y resumen van aparte y el resumen describe al
          botón. El ::after del botón cubre la fila: toda la fila despliega. */}
      <div className="relative grid grid-cols-[1fr_auto] items-start gap-x-8 gap-y-2 py-5 md:grid-cols-[10rem_1fr_auto]">
        <p className="col-span-2 font-mono text-xs text-muted-foreground md:col-span-1 md:pt-1.5">
          {job.years}
        </p>
        <div className="flex flex-col gap-1">
          <h3>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={detailId}
              aria-describedby={summaryId}
              onClick={() => setOpen((v) => !v)}
              className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-left after:absolute after:inset-0 after:rounded-sm focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
            >
              {/* Empresa en Afacad Flux y rol en el acento, para distinguirlos. */}
              <span className="font-display text-lg font-semibold">
                {job.company}
              </span>
              <span className="text-body-sm font-medium text-brand">
                {job.role}
              </span>
            </button>
          </h3>
          <p
            id={summaryId}
            className="text-body-sm leading-normal text-muted-foreground"
          >
            {job.summary}
          </p>
        </div>
        <span className="pt-1.5">
          <Chevron open={open} />
        </span>
      </div>
      {/* Despliegue animado: la fila crece de 0fr a 1fr (CSS). Cerrado queda inerte,
          fuera del foco y del lector de pantalla. */}
      <div
        id={detailId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none",
          open
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-3 pb-6 md:pl-48">
            <p className="font-mono text-label font-medium tracking-wide text-muted-foreground uppercase">
              {milestonesLabel}
            </p>
            <ul className="flex max-w-[51rem] flex-col gap-2.5">
              {job.milestones.map((m) => (
                <li
                  key={m}
                  className="relative pl-6 text-body-sm leading-relaxed text-foreground-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 text-brand"
                  >
                    —
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}

/**
 * Trayectoria: un puesto por fila con años, empresa, rol y resumen; los hitos
 * se despliegan con un botón (aria-expanded) y una transición CSS. El primero
 * empieza abierto, como en Figma.
 */
export function TrajectoryList({
  jobs,
  milestonesLabel,
}: {
  jobs: Job[];
  milestonesLabel: string;
}) {
  return (
    <ol className="border-b border-border">
      {jobs.map((job, i) => (
        <JobRow
          key={`${job.company}-${job.years}`}
          job={job}
          defaultOpen={i === 0}
          milestonesLabel={milestonesLabel}
        />
      ))}
    </ol>
  );
}
