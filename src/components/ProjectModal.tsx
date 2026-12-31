import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Lock,
  Target,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types';
import { Galeria } from './Galeria';
import { ArchitectureFlow } from './ArchitectureFlow';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.titulo}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-6 backdrop-blur-sm no-print"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-medium text-blue-700 dark:text-blue-300 border border-blue-500/20">
                    {project.categoria}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {project.periodo} · {project.rol}
                  </span>
                  {project.visibilidad !== 'publico' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 font-medium text-amber-700 dark:text-amber-300 border border-amber-500/20">
                      <Lock className="h-3 w-3" />
                      {{ publico: 'Repo público', privado: 'Repo privado', interno: 'Trabajo interno', cliente: 'Proyecto de cliente', prototipo: 'Prototipo · datos simulados' }[project.visibilidad]}
                    </span>
                  )}
                </div>
                <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {project.titulo}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">{project.subtitulo}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar caso de estudio"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-5 py-5 space-y-6">
              <Galeria key={project.id} project={project} />

              {project.equipo && (
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Mi participación:</strong>{' '}
                  {project.equipo}
                </p>
              )}

              {/* 3 core blocks */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-400">
                    <Users className="h-3.5 w-3.5" /> Para quién es
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.paraQuien}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                    <Target className="h-3.5 w-3.5" /> Qué se resolvió
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.problema}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                    <Wrench className="h-3.5 w-3.5" /> Cómo se resolvió
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.comoSeResolvio}
                  </p>
                </div>
              </div>

              {project.retos && (
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
                    Problemas que resolví
                  </h3>
                  <div className="space-y-3">
                    {project.retos.map((r) => (
                      <div
                        key={r.problema}
                        className="grid gap-2 rounded-xl border border-slate-200 p-4 text-sm leading-relaxed md:grid-cols-2 md:gap-5 dark:border-slate-800"
                      >
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="block text-rose-700 dark:text-rose-400">Problema</strong>
                          {r.problema}
                        </p>
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="block text-emerald-700 dark:text-emerald-400">Solución</strong>
                          {r.solucion}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Architecture */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
                  Flujo y arquitectura del sistema
                </h3>
                <ArchitectureFlow steps={project.arquitectura} />
              </div>

              {/* Solution steps + verified facts */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                    Implementación clave
                  </h3>
                  <ul className="space-y-2">
                    {project.solucionPasos.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                    Evidencia técnica verificada
                  </h3>
                  <ul className="space-y-2">
                    {project.hechosVerificados.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modules + stack */}
              <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center gap-2">
                <button
                  onClick={onPrev}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Anterior
                </button>
                <button
                  onClick={onNext}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Siguiente <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                  >
                    <Github className="h-3.5 w-3.5" /> Ver código en GitHub
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                    <Lock className="h-3.5 w-3.5" /> Demo técnica disponible en entrevista
                  </span>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Abrir demo en vivo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
