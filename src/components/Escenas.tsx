import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, ListFilter, Lock } from 'lucide-react';
import { PROYECTOS } from '../data/proyectos';
import { varsDe } from '../data/temas';
import type { ProjectCategory, ProjectItem } from '../types';
import { ArchitectureFlow } from './ArchitectureFlow';
import { Dispositivo, Inclinable } from './Dispositivo';

const CATEGORIAS: ProjectCategory[] = ['Todos', 'Sistemas B2B', 'PWAs y E-commerce', 'Dashboards y BI', 'Finanzas y .NET'];
const cuantos = (c: ProjectCategory) => (c === 'Todos' ? PROYECTOS.length : PROYECTOS.filter((p) => p.categoria === c).length);
const APILADO = '(min-width: 1000px) and (min-height: 700px)';

export const ETIQUETA = {
  publico: 'Código público',
  privado: 'Código privado',
  interno: 'Trabajo interno',
  cliente: 'Proyecto de cliente',
  prototipo: 'Prototipo con datos simulados',
};

export function Escenas({ abrir }: { abrir: (id: string) => void }) {
  const [cat, setCat] = useState<ProjectCategory>('Todos');
  const lista = cat === 'Todos' ? PROYECTOS : PROYECTOS.filter((p) => p.categoria === cat);
  const pila = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pila, offset: ['start start', 'end end'] });

  const irA = (i: number) => {
    const el = pila.current;
    if (!el) return;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Las escenas son pegajosas y su posición cambia: se calcula sumando las anteriores
    const previas = [...el.children].slice(0, i) as HTMLElement[];
    const arriba = previas.reduce((suma, e) => suma + e.offsetHeight, el.getBoundingClientRect().top);
    scrollTo({ top: scrollY + arriba, behavior: quieto ? 'instant' : 'smooth' });
  };

  return (
    <section id="proyectos">
      <div className="franja">
        <h2 className="titular">{PROYECTOS.length} sistemas y el problema que resuelve cada uno</h2>
        <p id="filtros-titulo" className="filtros-titulo">
          <ListFilter size={22} aria-hidden="true" /> Filtra por tipo de sistema
        </p>
        <div className="filtros" role="group" aria-labelledby="filtros-titulo">
          {CATEGORIAS.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}>
              {cat === c && <motion.span layoutId="filtro" className="filtro-activo" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span>{c} <small>{cuantos(c)}</small></span>
            </button>
          ))}
        </div>
        <p className="filtros-cuenta" aria-live="polite">
          {cat === 'Todos' ? `Se muestran los ${lista.length} sistemas.` : `${lista.length} de ${PROYECTOS.length} en ${cat}.`} Toca uno para ir a él.
        </p>
        <ol className="indice">
          <AnimatePresence mode="popLayout" initial={false}>
            {lista.map((p, i) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
                <button onClick={() => irA(i)} style={varsDe(p.id)}>
                  <i aria-hidden="true" />
                  <strong>{p.titulo}</strong>
                  <span>{p.subtitulo}</span>
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
      <div ref={pila} className="pila">
        {lista.map((p, i) => (
          <Escena key={p.id} p={p} i={i} total={lista.length} avance={scrollYProgress} abrir={abrir} />
        ))}
      </div>
    </section>
  );
}

interface EscenaProps {
  p: ProjectItem;
  i: number;
  total: number;
  avance: MotionValue<number>;
  abrir: (id: string) => void;
}

function Escena({ p, i, total, avance, abrir }: EscenaProps) {
  const quieto = useReducedMotion();
  const pasos = Math.max(1, total - 1);
  const [apilado, setApilado] = useState(() => matchMedia(APILADO).matches);
  useEffect(() => {
    const m = matchMedia(APILADO);
    const ver = () => setApilado(m.matches);
    m.addEventListener('change', ver);
    return () => m.removeEventListener('change', ver);
  }, []);
  const mueve = apilado && !quieto;

  // Si la escena es más alta que la pantalla, se queda fija hasta que se vio su final
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = new ResizeObserver(() => el.style.setProperty('--h', `${el.offsetHeight}px`));
    medir.observe(el);
    return () => medir.disconnect();
  }, []);

  // La escena se aleja mientras la siguiente la cubre; su equipo llega con un poco de retraso
  const escala = useTransform(avance, [i / pasos, (i + 1) / pasos], [1, 0.9]);
  const entra = useTransform(avance, [(i - 1) / pasos, i / pasos], [160, 0]);
  const gira = useTransform(avance, [(i - 1) / pasos, i / pasos], [7, 0]);
  const escritorio = p.capturas?.find((c) => !c.movil);

  return (
    <article ref={ref} className="escena" style={varsDe(p.id)} aria-labelledby={`t-${p.id}`}>
      <motion.div className="escena-lienzo" style={mueve && i < total - 1 ? { scale: escala } : undefined}>
        <motion.div
          className="escena-texto"
          initial={quieto ? false : 'fuera'}
          whileInView="dentro"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ dentro: { transition: { staggerChildren: 0.07 } } }}
        >
          <Linea>
            <p className="escena-dato">
              {p.visibilidad !== 'publico' && <Lock size={15} aria-hidden="true" />}
              {ETIQUETA[p.visibilidad]}, {p.periodo}
            </p>
          </Linea>
          <Linea>
            <h3 id={`t-${p.id}`}>{p.titulo}</h3>
          </Linea>
          <Linea>
            <p>
              <strong>El problema.</strong> {p.problema}
            </p>
          </Linea>
          <Linea>
            <p>
              <strong>Cómo se resolvió.</strong> {p.comoSeResolvio}
            </p>
          </Linea>
          <Linea>
            <p className="escena-stack">{p.stack.slice(0, 6).join(', ')}</p>
          </Linea>
          <Linea>
            <div className="botones">
              <button className="boton lleno" onClick={() => abrir(p.id)} aria-label={`Ver el caso ${p.titulo}`}>
                Ver el caso <ArrowRight size={18} />
              </button>
              {p.demoUrl && (
                <a className="boton" href={p.demoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={18} /> Abrir
                </a>
              )}
              {p.githubUrl && (
                <a className="boton" href={p.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={18} /> Código
                </a>
              )}
            </div>
          </Linea>
        </motion.div>

        {escritorio ? (
          <>
            <motion.div className="escena-equipo" style={mueve && i > 0 ? { y: entra, rotate: gira } : undefined}>
              <Inclinable>
                <button className="sin-estilo" tabIndex={-1} onClick={() => abrir(p.id)} aria-hidden="true">
                  <Dispositivo escritorio={escritorio} movil={p.capturas?.find((c) => c.movil)} />
                </button>
              </Inclinable>
            </motion.div>
            <div className="carrusel" tabIndex={0} onClick={() => abrir(p.id)} aria-label={`Capturas de ${p.titulo}, desliza para ver más`}>
              {p.capturas!.map((c) => (
                <img key={c.src} src={c.src} alt={c.titulo} loading="lazy" className={c.movil ? 'alta' : ''} />
              ))}
            </div>
          </>
        ) : (
          <div className="escena-diagrama">
            <ArchitectureFlow steps={p.arquitectura} />
            {p.notaCapturas && <p>{p.notaCapturas}</p>}
          </div>
        )}
      </motion.div>
    </article>
  );
}

function Linea({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={{ fuera: { opacity: 0, y: 34 }, dentro: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}>
      {children}
    </motion.div>
  );
}

