import { EXPERIENCIA, PERFIL, STACK_GRUPOS } from '../data/perfil';
import { PROYECTOS } from '../data/proyectos';

/**
 * Versión ATS-friendly y limpia del CV que se imprime automáticamente
 * al dar clic en "Descargar / Imprimir CV (PDF)".
 */
export function PrintCV() {
  return (
    <div className="print-only mx-auto max-w-[800px] bg-white text-slate-900 font-sans text-[11px] leading-snug">
      <header className="border-b-2 border-slate-900 pb-3 mb-4">
        <h1 className="text-2xl font-bold tracking-tight">{PERFIL.nombreCompleto}</h1>
        <p className="text-sm font-medium text-slate-700">{PERFIL.rol}</p>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[10.5px] text-slate-600">
          <span>{PERFIL.ubicacion}</span>
          <span>{PERFIL.email}</span>
          <span>github.com/{PERFIL.githubUser}</span>
          <span>linkedin.com/in/alan-eduardo-contreras-sánchez-794a922b7</span>
        </div>
      </header>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5">
          Perfil Profesional
        </h2>
        <p className="text-slate-700">
          {PERFIL.resumen} {PERFIL.enfoque}
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2">
          Experiencia y Proyectos Principales
        </h2>
        <div className="space-y-2.5">
          {EXPERIENCIA.map((exp) => (
            <div key={exp.organizacion} className="print-avoid-break">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-[11.5px] text-slate-900">
                  {exp.puesto} — {exp.organizacion}
                </h3>
                <span className="text-[10px] font-medium text-slate-600">{exp.periodo}</span>
              </div>
              <p className="text-slate-700 mt-0.5">{exp.resumen}</p>
              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-700">
                {exp.logros.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className="text-[10px] text-slate-500 mt-0.5">
                <strong>Stack:</strong> {exp.stack.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2">
          Catálogo de Sistemas (Resumen de Impacto)
        </h2>
        <div className="grid grid-cols-1 gap-2">
          {PROYECTOS.slice(0, 8).map((p) => (
            <div key={p.id} className="print-avoid-break border-l-2 border-slate-300 pl-2.5">
              <div className="flex justify-between">
                <strong className="text-slate-900">
                  {p.titulo} ({{ publico: 'Público', privado: 'Privado', interno: 'Interno', cliente: 'Cliente', prototipo: 'Datos simulados' }[p.visibilidad]})
                </strong>
                <span className="text-[10px] text-slate-500">{p.stack.slice(0, 4).join(' · ')}</span>
              </div>
              <p className="text-slate-700">
                <strong>Para quién:</strong> {p.paraQuien}
              </p>
              <p className="text-slate-700">
                <strong>Solución:</strong> {p.comoSeResolvio}
              </p>
              {p.githubUrl && <p className="text-[10px] text-slate-500">{p.githubUrl}</p>}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5">
          Stack Técnico
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
          {STACK_GRUPOS.map((g) => (
            <div key={g.grupo}>
              <strong className="text-slate-900">{g.grupo}:</strong>{' '}
              <span className="text-slate-700">{g.items.join(', ')}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
