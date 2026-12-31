import { Lock, Network } from 'lucide-react';
import type { ProjectItem } from '../types';

/** Portada de la tarjeta: clip real > captura real > diagrama (nunca pantallas inventadas). */
export function ProjectPreview({ project }: { project: ProjectItem }) {
  const portada = project.capturas?.find((c) => !c.movil);
  const movil = project.capturas?.find((c) => c.movil);

  if (project.clipUrl) {
    return (
      <video
        src={project.clipUrl}
        autoPlay
        loop
        muted
        playsInline
        aria-label={`Video de ${project.titulo}`}
        className="aspect-[16/10] w-full rounded-xl bg-slate-950 object-cover"
      />
    );
  }

  if (portada) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
        <img
          src={portada.src}
          alt={portada.titulo}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
        />
        {movil && (
          <img
            src={movil.src}
            alt={movil.titulo}
            loading="lazy"
            className="absolute -bottom-6 right-4 w-[19%] rounded-xl border-4 border-slate-900 shadow-2xl"
          />
        )}
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-center gap-3 rounded-xl border border-slate-800 bg-[#0b1120] p-5 text-slate-200">
      <p className="flex items-center gap-2 text-xs font-semibold text-slate-300">
        <Network className="h-4 w-4 text-cyan-400" /> Arquitectura del sistema
      </p>
      <ol className="space-y-1.5">
        {project.arquitectura.map((a, i) => (
          <li
            key={a.label}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs"
          >
            <span>
              <span className="mr-2 font-mono text-cyan-400">{i + 1}</span>
              {a.label}
            </span>
            <span className="text-right text-[11px] text-slate-400">{a.sublabel}</span>
          </li>
        ))}
      </ol>
      {project.notaCapturas && (
        <p className="flex items-center gap-1.5 text-[11px] text-amber-300">
          <Lock className="h-3 w-3 shrink-0" /> {project.notaCapturas}
        </p>
      )}
    </div>
  );
}
