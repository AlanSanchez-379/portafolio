import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { EXPERIENCIA, PERFIL, STACK_GRUPOS } from '../data/perfil';
import { PROYECTOS, REPOS_ARCHIVO } from '../data/proyectos';
import { varsDe } from '../data/temas';

function Cuenta({ hasta, sufijo = '' }: { hasta: number; sufijo?: string }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true });
  const quieto = useReducedMotion();
  useEffect(() => {
    if (!visible || quieto || !ref.current) return;
    const c = animate(0, hasta, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => ref.current && (ref.current.textContent = Math.round(v) + sufijo),
    });
    return () => c.stop();
  }, [visible, quieto, hasta, sufijo]);
  return (
    <b ref={ref}>
      {hasta}
      {sufijo}
    </b>
  );
}

export function Cifras({ repos }: { repos: number }) {
  return (
    <section className="franja cifras" aria-label="En cifras">
      <p className="cifras-texto">{PERFIL.enfoque}</p>
      <dl>
        <div><dd><Cuenta hasta={PROYECTOS.length} /></dd><dt>sistemas documentados</dt></div>
        <div><dd><Cuenta hasta={500} /></dd><dt>pruebas automáticas en LiftCore, con 98 % de cobertura</dt></div>
        <div><dd><Cuenta hasta={150} sufijo="+" /></dd><dt>commits propios en la plataforma B2B de Container</dt></div>
        <div><dd><Cuenta hasta={repos} /></dd><dt>repositorios públicos en GitHub</dt></div>
      </dl>
    </section>
  );
}

export function Trayectoria() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] });
  const alto = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  return (
    <section id="experiencia" className="franja">
      <h2 className="titular">Trayectoria y lo que aprendí</h2>
      <div ref={ref} className="linea">
        <motion.span className="linea-avance" style={{ scaleY: alto }} aria-hidden="true" />
        {EXPERIENCIA.map((e) => (
          <motion.article key={e.organizacion} initial={{ opacity: 0.25 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '0px 0px -30% 0px' }} transition={{ duration: 0.5 }}>
            <p className="linea-fecha">{e.periodo}</p>
            <div>
              <h3>{e.organizacion}</h3>
              <p className="linea-puesto">{e.puesto}</p>
              <p>{e.resumen}</p>
              <dl className="linea-tres">
                <div><dt>El reto</dt><dd>{e.reto}</dd></div>
                <div><dt>Cómo lo resolví</dt><dd>{e.solucion}</dd></div>
                <div><dt>Qué aprendí</dt><dd>{e.aprendizaje}</dd></div>
              </dl>
              <p className="tenue">{e.stack.join(', ')}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const usan = (item: string) => {
  const nombres = item.replace(/\(.*?\)/g, '').split(' / ').map((s) => s.trim().toLowerCase());
  return PROYECTOS.filter((p) => p.stack.some((t) => nombres.includes(t.toLowerCase())));
};

export function Tecnologias({ abrir }: { abrir: (id: string) => void }) {
  const [sel, setSel] = useState('Supabase (Auth, Storage, RLS)');
  const lista = usan(sel);
  return (
    <section id="stack" className="franja stack">
      <div>
        <h2 className="titular">Toca una tecnología y mira dónde la usé</h2>
        {STACK_GRUPOS.map((g) => (
          <div key={g.grupo} className="stack-grupo">
            <h3>{g.grupo}</h3>
            <div>
              {g.items.map((t) => {
                const n = usan(t).length;
                return n ? (
                  <button key={t} onClick={() => setSel(t)} aria-pressed={sel === t}>
                    {sel === t && <motion.span layoutId="tec" className="filtro-activo" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                    <span>{t} <small>{n}</small></span>
                  </button>
                ) : (
                  <span key={t}>{t}</span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="stack-uso" aria-live="polite">
        <p><strong>{sel}</strong> en {lista.length} {lista.length === 1 ? 'sistema' : 'sistemas'}</p>
        <AnimatePresence mode="popLayout" initial={false}>
          {lista.map((p, i) => (
            <motion.button
              key={p.id}
              layout
              style={varsDe(p.id)}
              onClick={() => abrir(p.id)}
              initial={{ opacity: 0, y: 40, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 0, transition: { delay: i * 0.05, type: 'spring', stiffness: 220, damping: 22 } }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
            >
              {p.titulo} <ArrowUpRight size={20} aria-hidden="true" />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function Repositorios() {
  return (
    <section id="repositorios" className="franja">
      <details className="repos">
        <summary>
          <h2>{REPOS_ARCHIVO.length} repositorios más: prácticas y primeros proyectos</h2>
          <ChevronDown aria-hidden="true" />
        </summary>
        <ul>
          {REPOS_ARCHIVO.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noreferrer">
                <strong>{r.name}</strong>
                <span>{r.descripcion}</span>
                <small>{r.lenguaje}, {r.actualizado}</small>
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

export function Contacto() {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(PERFIL.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      location.href = `mailto:${PERFIL.email}`;
    }
  };
  return (
    <footer id="contacto" className="contacto" style={varsDe('liftcore')}>
      <motion.h2 initial={{ fontStretch: '62%' }} whileInView={{ fontStretch: '112%' }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
        ¿Platicamos?
      </motion.h2>
      <p>Puedo mostrarte en vivo los sistemas privados y revisar contigo el código de los públicos.</p>
      <div className="botones">
        <a className="boton lleno" href={`mailto:${PERFIL.email}`}><Mail size={18} /> Enviar correo</a>
        <button className="boton" onClick={copiar}>{copiado ? <Check size={18} /> : <Copy size={18} />} {copiado ? 'Copiado' : PERFIL.email}</button>
        <a className="boton" href={PERFIL.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
        <a className="boton" href={PERFIL.githubUrl} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
      </div>
      <p className="contacto-pie">{PERFIL.nombreCompleto}, {PERFIL.ubicacion}</p>
    </footer>
  );
}
