import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const REPOSO = 88;

/** El nombre en letras que se ensanchan cerca del cursor; cada cambio de `pulso` manda una ola. */
export function NombreElastico({ texto, pulso }: { texto: string; pulso: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const quieto = useReducedMotion();

  useEffect(() => {
    const h = ref.current;
    if (!h || quieto) return;
    const letras = [...h.querySelectorAll<HTMLElement>('[data-l]')];
    const inicio = performance.now();
    let id = 0;
    const paso = (t: number) => {
      const p = (t - inicio) / 1100;
      letras.forEach((l, i) => {
        const d = p * (letras.length + 6) - 3 - i;
        l.style.fontStretch = `${REPOSO + 37 * Math.exp(-(d * d) / 3)}%`;
      });
      if (p < 1) id = requestAnimationFrame(paso);
      else letras.forEach((l) => (l.style.fontStretch = ''));
    };
    id = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(id);
  }, [pulso, quieto]);

  useEffect(() => {
    const h = ref.current;
    if (!h || quieto || !matchMedia('(hover: hover)').matches) return;
    const letras = [...h.querySelectorAll<HTMLElement>('[data-l]')];
    let id = 0;
    const mover = (e: PointerEvent) => {
      cancelAnimationFrame(id);
      id = requestAnimationFrame(() => {
        // Primero se leen todas las posiciones y luego se escribe, para no recalcular por letra
        const centros = letras.map((l) => {
          const c = l.getBoundingClientRect();
          return c.left + c.width / 2;
        });
        const ancho = h.clientWidth / 7;
        letras.forEach((l, i) => {
          const d = (e.clientX - centros[i]) / ancho;
          l.style.fontStretch = `${70 + 55 * Math.exp(-d * d)}%`;
        });
      });
    };
    const salir = () => {
      cancelAnimationFrame(id);
      letras.forEach((l) => (l.style.fontStretch = ''));
    };
    h.addEventListener('pointermove', mover);
    h.addEventListener('pointerleave', salir);
    return () => {
      cancelAnimationFrame(id);
      h.removeEventListener('pointermove', mover);
      h.removeEventListener('pointerleave', salir);
    };
  }, [quieto]);

  return (
    <h1 ref={ref} className="nombre" aria-label={texto}>
      {texto.split(' ').map((palabra) => (
        <span key={palabra} className="nombre-palabra" aria-hidden="true">
          {[...palabra].map((l, i) => (
            <span key={i} data-l>
              {l}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
