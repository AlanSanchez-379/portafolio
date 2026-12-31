import { useState } from 'react';
import type { ProjectItem } from '../types';
import { ProjectPreview } from './ProjectPreview';

/** Capturas reales del sistema, con miniaturas. Se monta con key={project.id}. */
export function Galeria({ project }: { project: ProjectItem }) {
  const [activa, setActiva] = useState(0);
  const capturas = project.capturas ?? [];
  if (!capturas.length) return <ProjectPreview project={project} />;
  const actual = capturas[activa];

  return (
    <figure>
      <div className="flex items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <a href={actual.src} target="_blank" rel="noreferrer" title="Abrir en tamaño completo">
          <img
            src={actual.src}
            alt={actual.titulo}
            className={actual.movil ? 'max-h-[60vh] w-auto' : 'w-full'}
          />
        </a>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-medium text-slate-800 dark:text-slate-200">{actual.titulo}</span>
        <span>{project.notaCapturas}</span>
      </figcaption>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {capturas.map((c, i) => (
          <button
            key={c.src}
            onClick={() => setActiva(i)}
            aria-label={`Ver captura: ${c.titulo}`}
            aria-pressed={i === activa}
            className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition ${
              i === activa ? 'border-blue-500' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={c.src} alt="" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>
    </figure>
  );
}
