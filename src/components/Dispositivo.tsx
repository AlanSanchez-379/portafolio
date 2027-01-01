import type { PointerEvent, ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { ArchitectureStep, Captura } from '../types';
import { ArchitectureFlow } from './ArchitectureFlow';

/** Inclina su contenido en 3D siguiendo el cursor. En pantallas táctiles no hace nada. */
export function Inclinable({ children, className = '' }: { children: ReactNode; className?: string }) {
  const quieto = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const mover = (e: PointerEvent<HTMLDivElement>) => {
    if (quieto || e.pointerType !== 'mouse') return;
    const c = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - c.left) / c.width - 0.5) * 14);
    rx.set((0.5 - (e.clientY - c.top) / c.height) * 10);
  };
  const soltar = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <div className={`inclinable ${className}`} onPointerMove={mover} onPointerLeave={soltar}>
      <motion.div className="inclinable-plano" style={{ rotateX: rx, rotateY: ry }}>
        {children}
      </motion.div>
    </div>
  );
}

interface DispositivoProps {
  escritorio?: Captura;
  /** Diagrama que se ve en la laptop cuando no hay captura. */
  pasos?: ArchitectureStep[];
  movil?: Captura;
  prioridad?: boolean;
}

const CORTINA = {
  initial: { clipPath: 'inset(0 0 100% 0)' },
  animate: { clipPath: 'inset(0 0 0% 0)' },
  exit: { opacity: 0.99 },
  transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] as const },
};

/** Laptop y celular con capturas reales. Al cambiar de captura, la nueva entra como cortina. */
export function Dispositivo({ escritorio, pasos = [], movil, prioridad }: DispositivoProps) {
  return (
    <div className="equipo">
      <div className="laptop">
        <div className="laptop-pantalla">
          <AnimatePresence initial={false}>
            {escritorio ? (
              <Imagen key={escritorio.src} captura={escritorio} prioridad={prioridad} />
            ) : (
              <motion.div key="diagrama" className="laptop-diagrama" {...CORTINA}>
                <ArchitectureFlow steps={pasos} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="laptop-base" />
      </div>
      <AnimatePresence initial={false}>
        {movil && (
          <motion.div
            key="movil"
            className="celular"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 130, damping: 18 }}
          >
            <AnimatePresence initial={false}>
              <Imagen key={movil.src} captura={movil} prioridad={prioridad} />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Imagen({ captura, prioridad }: { captura: Captura; prioridad?: boolean }) {
  return (
    <motion.img src={captura.src} alt={captura.titulo} loading={prioridad ? 'eager' : 'lazy'} draggable={false} {...CORTINA} />
  );
}
