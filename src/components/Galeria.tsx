import { useRef, useState } from 'react';
import type { ProjectItem } from '../types';
import { ArchitectureFlow } from './ArchitectureFlow';

/** Capturas reales: se deslizan con el dedo o se eligen por miniatura. Se monta con key={project.id}. */
export function Galeria({ project }: { project: ProjectItem }) {
  const riel = useRef<HTMLDivElement>(null);
  const [activa, setActiva] = useState(0);
  const capturas = project.capturas ?? [];
  if (!capturas.length) {
    return (
      <div className="caso-diagrama">
        <ArchitectureFlow steps={project.arquitectura} />
        {project.notaCapturas && <p>{project.notaCapturas}</p>}
      </div>
    );
  }

  const ir = (i: number) => {
    const r = riel.current;
    r?.scrollTo({ left: i * r.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <figure className="galeria">
      <div
        ref={riel}
        className="galeria-riel"
        onScroll={(e) => setActiva(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {capturas.map((c, i) => (
          <a key={c.src} href={c.src} target="_blank" rel="noreferrer" tabIndex={i === activa ? 0 : -1} className={c.movil ? 'alta' : ''}>
            <img src={c.src} alt={c.titulo} />
          </a>
        ))}
      </div>
      <figcaption>
        <strong aria-live="polite">{capturas[activa]?.titulo}</strong>
        <span>{project.notaCapturas}</span>
      </figcaption>
      <div className="galeria-minis">
        {capturas.map((c, i) => (
          <button key={c.src} onClick={() => ir(i)} aria-label={`Ver captura: ${c.titulo}`} aria-pressed={i === activa}>
            <img src={c.src} alt="" />
          </button>
        ))}
      </div>
    </figure>
  );
}
