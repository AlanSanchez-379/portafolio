import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../types';
import { varsDe } from '../data/temas';
import { ArchitectureFlow } from './ArchitectureFlow';
import { ETIQUETA } from './Escenas';
import { Galeria } from './Galeria';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  const cerrar = useRef<HTMLButtonElement>(null);
  const cuerpo = useRef<HTMLDivElement>(null);
  const arrastre = useDragControls();
  const abierto = project !== null;

  useEffect(() => {
    if (!abierto) return;
    const antes = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    cerrar.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = '';
      // El resto de la página sale de `inert` en este mismo cambio; el foco regresa después
      requestAnimationFrame(() => antes?.focus({ preventScroll: true }));
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [abierto, onClose, onPrev, onNext]);

  useEffect(() => {
    cuerpo.current?.scrollTo(0, 0);
  }, [project?.id]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="caso-fondo no-print" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.titulo}
            className="caso"
            style={varsDe(project.id)}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 210, damping: 28 }}
            drag="y"
            dragListener={false}
            dragControls={arrastre}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.9 }}
            onDragEnd={(_, d) => (d.offset.y > 140 || d.velocity.y > 700) && onClose()}
          >
            <header onPointerDown={(e) => e.pointerType !== 'mouse' && arrastre.start(e)}>
              <span className="caso-asa" aria-hidden="true" />
              <motion.div key={project.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                <p>{ETIQUETA[project.visibilidad]}, {project.periodo}. {project.rol}</p>
                <h2>{project.titulo}</h2>
                <p>{project.subtitulo}</p>
              </motion.div>
              <button ref={cerrar} className="caso-cerrar" onPointerDown={(e) => e.stopPropagation()} onClick={onClose} aria-label="Cerrar caso">
                <X size={22} />
              </button>
            </header>

            <div ref={cuerpo} className="caso-cuerpo">
              <motion.div key={project.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}>
                {project.clipUrl && <video className="caso-clip" src={project.clipUrl} controls muted playsInline preload="metadata" />}
                <Galeria project={project} />
                {project.equipo && <p className="caso-equipo">{project.equipo}</p>}

                <div className="caso-tres">
                  <section><h3>Para quién es</h3><p>{project.paraQuien}</p></section>
                  <section><h3>El problema</h3><p>{project.problema}</p></section>
                  <section><h3>Cómo se resolvió</h3><p>{project.comoSeResolvio}</p></section>
                </div>

                <section className="caso-tecnico">
                  <h3 className="caso-h">La parte técnica</h3>
                  <p>{project.comoEstaHecho}</p>
                  {!!project.capturas?.length && <ArchitectureFlow steps={project.arquitectura} />}
                  <p className="tenue">{project.stack.join(', ')}</p>
                </section>

                {project.retos && (
                  <section>
                    <h3 className="caso-h">Problemas que resolví</h3>
                    <ul className="retos">
                      {project.retos.map((r) => (
                        <motion.li key={r.problema} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                          <p>{r.problema}</p>
                          <p><strong>Solución.</strong> {r.solucion}</p>
                        </motion.li>
                      ))}
                    </ul>
                  </section>
                )}

                <div className="caso-dos">
                  <section><h3 className="caso-h">Lo que incluye</h3><ul>{project.solucionPasos.map((s) => <li key={s}>{s}</li>)}</ul></section>
                  <section><h3 className="caso-h">Comprobado</h3><ul>{project.hechosVerificados.map((s) => <li key={s}>{s}</li>)}</ul></section>
                </div>
              </motion.div>
            </div>

            <footer>
              <button className="boton" onClick={onPrev} aria-label="Caso anterior"><ArrowLeft size={18} /></button>
              <button className="boton" onClick={onNext} aria-label="Caso siguiente"><ArrowRight size={18} /></button>
              <span />
              {project.githubUrl && <a className="boton" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={18} /> Código</a>}
              {project.demoUrl && <a className="boton lleno" href={project.demoUrl} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Abrir</a>}
              {!project.githubUrl && !project.demoUrl && <p>Te lo muestro en vivo en la entrevista</p>}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
