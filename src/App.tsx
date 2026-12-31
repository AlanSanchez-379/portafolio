import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FileDown,
  FolderGit2,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Moon,
  Sun,
  Target,
  Users,
  Wrench,
} from 'lucide-react';
import { EXPERIENCIA, PERFIL, STACK_GRUPOS } from './data/perfil';
import { PROYECTOS, REPOS_ARCHIVO } from './data/proyectos';
import type { GitHubRepoLive, ProjectCategory, ProjectItem } from './types';
import { ProjectPreview } from './components/ProjectPreview';
import { ProjectModal } from './components/ProjectModal';
import { PrintCV } from './components/PrintCV';

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Sistemas B2B',
  'PWAs y E-commerce',
  'Dashboards y BI',
  'Finanzas y .NET',
];

function formatShortDate(iso?: string): string | null {
  if (!iso) return null;
  try {
    return new Intl.DateTimeFormat('es-MX', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return null;
  }
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [category, setCategory] = useState<ProjectCategory>('Todos');
  const [selectedId, setSelectedId] = useState<string | null>(
    () => new URLSearchParams(window.location.search).get('caso')
  );
  const [showArchive, setShowArchive] = useState(false);
  const [liveRepos, setLiveRepos] = useState<Record<string, GitHubRepoLive>>({});
  const [liveRepoCount, setLiveRepoCount] = useState<number>(15);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [dark]);

  // Cada caso tiene su propia liga (?caso=liftcore) para mandarla en una postulación
  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedId) url.searchParams.set('caso', selectedId);
    else url.searchParams.delete('caso');
    window.history.replaceState(null, '', url);
  }, [selectedId]);

  // Graceful live GitHub hydration (falls back to static metadata if offline/rate-limited)
  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${PERFIL.githubUser}/repos?per_page=100&sort=updated`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRepoLive[] | null) => {
        if (!active || !Array.isArray(data)) return;
        const map: Record<string, GitHubRepoLive> = {};
        for (const repo of data) map[repo.name] = repo;
        setLiveRepos(map);
        setLiveRepoCount(data.length);
      })
      .catch(() => {
        // Silent fallback to curated static data
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (category === 'Todos') return PROYECTOS;
    return PROYECTOS.filter((p) => p.categoria === category);
  }, [category]);

  const selectedIndex = useMemo(
    () => (selectedId ? filteredProjects.findIndex((p) => p.id === selectedId) : -1),
    [filteredProjects, selectedId]
  );

  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex < 0) return;
    const prev = (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[prev].id);
  };

  const handleNext = () => {
    if (selectedIndex < 0) return;
    const next = (selectedIndex + 1) % filteredProjects.length;
    setSelectedId(filteredProjects[next].id);
  };

  const handlePrintCV = () => {
    window.print();
  };

  return (
    <>
      {/* Dedicated ATS-friendly Printable CV */}
      <PrintCV />

      {/* Interactive Web CV & Visual Portfolio */}
      <div className="no-print min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#090d16] dark:text-slate-100">
        {/* Sticky Navigation */}
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090d16]/85">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <a href="#inicio" className="flex items-center gap-2.5 group">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-bold text-white shadow-sm">
                AS
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                  {PERFIL.nombreCorto}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">CV · Sistemas</p>
              </div>
            </a>

            <nav className="hidden items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400 md:flex">
              <a href="#proyectos" className="transition hover:text-slate-900 dark:hover:text-white">
                Sistemas
              </a>
              <a href="#experiencia" className="transition hover:text-slate-900 dark:hover:text-white">
                Experiencia
              </a>
              <a href="#stack" className="transition hover:text-slate-900 dark:hover:text-white">
                Stack
              </a>
              <a href="#repositorios" className="transition hover:text-slate-900 dark:hover:text-white">
                GitHub
              </a>
              <a href="#contacto" className="transition hover:text-slate-900 dark:hover:text-white">
                Contacto
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setDark((d) => !d)}
                aria-label="Cambiar tema claro u oscuro"
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={handlePrintCV}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-500 cursor-pointer"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Descargar CV (PDF)</span>
                <span className="sm:hidden">CV</span>
              </button>
            </div>
          </div>
        </header>

        {/* Hero / Encabezado CV */}
        <section id="inicio" className="relative overflow-hidden bg-grid-pattern border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15" />
          <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/10" />

          <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  {PERFIL.disponibilidad}
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                  {PERFIL.nombreCompleto}
                </h1>
                <p className="mt-2.5 text-base sm:text-xl font-medium text-blue-600 dark:text-cyan-400">
                  {PERFIL.rol}
                </p>

                <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {PERFIL.resumen}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {PERFIL.ubicacion}
                  </span>
                  <a
                    href={`mailto:${PERFIL.email}`}
                    className="inline-flex items-center gap-1.5 transition hover:text-blue-600 dark:hover:text-cyan-400"
                  >
                    <Mail className="h-4 w-4 text-slate-400" />
                    {PERFIL.email}
                  </a>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#proyectos"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                  >
                    Ver sistemas y demos
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PERFIL.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PERFIL.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </motion.div>

              {/* Profile summary card */}
              <motion.aside
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={PERFIL.avatarUrl}
                    alt={PERFIL.nombreCompleto}
                    className="h-14 w-14 rounded-2xl border border-slate-200 object-cover dark:border-slate-700"
                  />
                  <div>
                    <p className="font-mono text-xs text-blue-600 dark:text-cyan-400">
                      @{PERFIL.githubUser}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Resumen rápido CV
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Full-Stack · Datos · QA
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                    <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                      {PROYECTOS.length}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Sistemas documentados
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                    <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                      {liveRepoCount}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Repos públicos GitHub
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                    <p className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">
                      98%
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Cobertura backend LiftCore
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                    <p className="font-mono text-xl font-bold text-cyan-600 dark:text-cyan-400">
                      150+
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Commits en Container B2B
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400 border-t border-slate-200 pt-3 dark:border-slate-800">
                  {PERFIL.enfoque}
                </p>
              </motion.aside>
            </div>

            {/* 3 Pillars */}
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PERFIL.pilares.map((pilar) => (
                <div
                  key={pilar.titulo}
                  className="rounded-2xl border border-slate-200/90 bg-white/80 p-4 backdrop-blur dark:border-slate-800/90 dark:bg-slate-900/55"
                >
                  <span className="inline-block rounded-md bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-700 dark:text-cyan-300">
                    {pilar.etiqueta}
                  </span>
                  <h2 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    {pilar.titulo}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pilar.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proyectos / Demos animadas */}
        <section id="proyectos" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                Demostración visual de sistemas
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Proyectos y casos resueltos
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Pantallas reales de cada sistema, con <strong>para quién es</strong>,{' '}
                <strong>qué problema había</strong> y <strong>cómo lo resolví</strong>. Abre un caso
                para ver todas las capturas y los retos técnicos.
              </p>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === 'Todos'
                  ? PROYECTOS.length
                  : PROYECTOS.filter((p) => p.categoria === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600 dark:text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat} <span className="ml-1 opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, idx) => {
              const live = project.repoName ? liveRepos[project.repoName] : undefined;
              const updated = formatShortDate(live?.pushed_at);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-400/60 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/65 dark:hover:border-cyan-500/40"
                >
                  {/* Animated Preview */}
                  <button
                    onClick={() => setSelectedId(project.id)}
                    className="block w-full p-3 pb-0 text-left cursor-pointer focus:outline-none"
                    aria-label={`Abrir caso completo de ${project.titulo}`}
                  >
                    <ProjectPreview project={project} />
                  </button>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-blue-500/10 px-2 py-0.5 font-medium text-blue-700 dark:text-cyan-300">
                          {project.categoria}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {updated ? `Act. ${updated}` : project.periodo}
                        </span>
                      </div>

                      {project.visibilidad !== 'publico' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 font-medium text-amber-700 dark:text-amber-300 border border-amber-500/20">
                          <Lock className="h-2.5 w-2.5" />
                          {{ privado: 'Privado', interno: 'Interno', cliente: 'Cliente', prototipo: 'Prototipo' }[project.visibilidad]}
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                          Público
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {project.titulo}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{project.subtitulo}</p>

                    {/* Structured 3-point summary */}
                    <div className="mt-4 space-y-2.5 text-xs leading-relaxed">
                      <div className="flex gap-2">
                        <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="text-slate-900 dark:text-white">Para quién:</strong>{' '}
                          {project.paraQuien}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="text-slate-900 dark:text-white">Qué resolvió:</strong>{' '}
                          {project.problema}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="text-slate-900 dark:text-white">Cómo:</strong>{' '}
                          {project.comoSeResolvio}
                        </p>
                      </div>
                    </div>

                    {/* Stack badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Card footer */}
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                      <button
                        onClick={() => setSelectedId(project.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-500 dark:text-cyan-400 dark:hover:text-cyan-300 cursor-pointer"
                      >
                        Ver capturas y caso completo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Ver repositorio en GitHub"
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Abrir demo en vivo"
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Experiencia / Timeline CV */}
        <section
          id="experiencia"
          className="border-t border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-slate-950/50"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              <Briefcase className="h-3.5 w-3.5" /> Trayectoria tipo CV
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Experiencia y evolución técnica
            </h2>

            <div className="mt-8 relative space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
              {EXPERIENCIA.map((exp) => (
                <div key={exp.organizacion} className="relative pl-9">
                  <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-blue-600 bg-white dark:bg-slate-950 dark:border-cyan-400">
                    <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-cyan-400" />
                  </span>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {exp.puesto}
                        </h3>
                        <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                          {exp.organizacion} · <span className="text-slate-500 dark:text-slate-400">{exp.modalidad}</span>
                        </p>
                      </div>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {exp.periodo}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">{exp.resumen}</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                      {exp.logros.map((logro) => (
                        <li key={logro}>{logro}</li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stack técnico */}
        <section id="stack" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-cyan-400">
            <Code2 className="h-3.5 w-3.5" /> Tecnologías y prácticas
          </div>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Stack técnico
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_GRUPOS.map((group) => (
              <div
                key={group.grupo}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{group.grupo}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Todos los demás repositorios públicos (Transparencia total GitHub) */}
        <section
          id="repositorios"
          className="border-t border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-slate-950/50"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  <FolderGit2 className="h-3.5 w-3.5" /> Repositorio completo de GitHub
                </div>
                <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Prácticas, bases y otros repositorios ({REPOS_ARCHIVO.length})
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Incluido para mostrar la progresión completa desde los primeros commits hasta
                  sistemas en producción.
                </p>
              </div>
              <button
                onClick={() => setShowArchive((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                {showArchive ? 'Ocultar lista' : 'Mostrar todos los repos'}
                {showArchive ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>

            {showArchive && (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {REPOS_ARCHIVO.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-400/60 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-cyan-500/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {repo.descripcion}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>{repo.lenguaje}</span>
                      <span>{repo.actualizado}</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer / Contacto */}
        <footer id="contacto" className="border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                ¿Platicamos sobre tu vacante o proyecto?
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Puedo mostrarte demos técnicas en vivo de los sistemas privados y revisar el código de
                los repositorios públicos.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PERFIL.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" />
                Enviar correo
              </a>
              <a
                href={PERFIL.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PERFIL.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
          <div className="border-t border-slate-200/70 py-4 text-center text-xs text-slate-500 dark:border-slate-800/70">
            {PERFIL.nombreCompleto} · {PERFIL.ubicacion}
          </div>
        </footer>

        {/* Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedId(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </>
  );
}
