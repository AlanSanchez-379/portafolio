import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, FileDown, Pause, Play } from 'lucide-react';
import { PERFIL } from '../data/perfil';
import { PROYECTOS } from '../data/proyectos';
import { varsDe } from '../data/temas';
import { Dispositivo, Inclinable } from './Dispositivo';
import { NombreElastico } from './NombreElastico';

const ORDEN = ['liftcore', 'container-trading', 'bolsas-bajio', 'hantonio-jaramillo', 'verum', 'control-maestro-flota', 'tickets-operaciones', 'dashboard-gerencia-operaciones'];
const MUESTRA = ORDEN.flatMap((id) => {
  const p = PROYECTOS.find((x) => x.id === id);
  const escritorio = p?.capturas?.find((c) => !c.movil);
  // Sin capturas públicas (Container), la laptop muestra el diagrama del sistema
  return p ? [{ p, escritorio, movil: p.capturas?.find((c) => c.movil) }] : [];
});
const SEGUNDOS = 4.5;

export function Portada({ abrir, pausada }: { abrir: (id: string) => void; pausada: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();
  const visible = useInView(ref, { amount: 0.3 });
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const corre = !pausa && !quieto && visible && !pausada;
  const actual = MUESTRA[i];

  // Deja lista la siguiente captura para que la cortina no muestre un hueco
  useEffect(() => {
    const s = MUESTRA[(i + 1) % MUESTRA.length];
    for (const c of [s.escritorio, s.movil]) if (c) new Image().src = c.src;
  }, [i]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, quieto ? 0 : 130]);
  const yNombre = useTransform(scrollYProgress, [0, 1], [0, quieto ? 0 : -70]);

  return (
    <section id="inicio" ref={ref} className="portada" style={varsDe(actual.p.id)}>
      <motion.div style={{ y: yNombre }}>
        <NombreElastico texto={PERFIL.nombreCorto} pulso={i} />
      </motion.div>

      <div className="portada-cuerpo">
        <div className="portada-texto">
          <p className="portada-rol">Desarrollador full-stack en León, Guanajuato</p>
          <p>
            Hago sistemas web, apps instalables y tableros a la medida, desde el modelo de datos hasta la
            pantalla que la gente usa todos los días.
          </p>
          <div className="botones">
            <a href="#proyectos" className="boton lleno">
              Ver los sistemas <ArrowDown size={18} />
            </a>
            <button className="boton" onClick={() => window.print()}>
              <FileDown size={18} /> CV en PDF
            </button>
          </div>
        </div>

        <motion.div style={{ y }} className="portada-equipo">
          <Inclinable>
            <button className="sin-estilo" onClick={() => abrir(actual.p.id)} aria-label={`Abrir el caso ${actual.p.titulo}`}>
              <Dispositivo escritorio={actual.escritorio} pasos={actual.p.arquitectura} movil={actual.movil} prioridad />
            </button>
          </Inclinable>
        </motion.div>
      </div>

      <div className="historias">
        <button className="historias-pausa" onClick={() => setPausa((v) => !v)} aria-label={pausa ? 'Reanudar la presentación' : 'Pausar la presentación'}>
          {corre ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <div className="historias-barras">
          {MUESTRA.map(({ p }, j) => (
            <button key={p.id} onClick={() => setI(j)} aria-label={`Mostrar ${p.titulo}`} aria-current={j === i}>
              <span className="historias-riel">
                <span
                  key={`${i}-${j}`}
                  className={j === i ? 'historias-avance' : ''}
                  style={{
                    transform: j < i || (j === i && quieto) ? 'none' : undefined,
                    animationDuration: `${SEGUNDOS}s`,
                    animationPlayState: corre ? 'running' : 'paused',
                  }}
                  onAnimationEnd={() => setI((i + 1) % MUESTRA.length)}
                />
              </span>
            </button>
          ))}
        </div>
        <p className="historias-pie" key={actual.p.id}>
          <strong>{actual.p.titulo}</strong>
          <span>{actual.p.subtitulo}</span>
        </p>
      </div>
    </section>
  );
}
