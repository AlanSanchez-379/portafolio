import type { PointerEvent, ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { Captura } from '../types';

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

/** Laptop y celular con capturas reales. Al cambiar de captura, la nueva entra como cortina. */
export function Dispositivo({ escritorio, movil, prioridad }: { escritorio: Captura; movil?: Captura; prioridad?: boolean }) {
  return (
    <div className="equipo">
      <div className="laptop">
        <div className="laptop-pantalla">
          <Pantalla captura={escritorio} prioridad={prioridad} />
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
            <Pantalla captura={movil} prioridad={prioridad} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Pantalla({ captura, prioridad }: { captura: Captura; prioridad?: boolean }) {
  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={captura.src}
        src={captura.src}
        alt={captura.titulo}
        loading={prioridad ? 'eager' : 'lazy'}
        draggable={false}
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        exit={{ opacity: 0.99 }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      />
    </AnimatePresence>
  );
}
