import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, FileDown, Layers, Mail, Moon, Sun, Wrench } from 'lucide-react';

const SECCIONES = [
  { id: 'proyectos', nombre: 'Sistemas', Icono: Layers },
  { id: 'experiencia', nombre: 'Trayectoria', Icono: Briefcase },
  { id: 'stack', nombre: 'Stack', Icono: Wrench },
  { id: 'contacto', nombre: 'Contacto', Icono: Mail },
];

export function Navegacion({ oscuro, cambiarTema }: { oscuro: boolean; cambiarTema: () => void }) {
  const [activa, setActiva] = useState('');
  const { scrollYProgress } = useScroll();
  const avance = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    const ver = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    for (const id of ['inicio', ...SECCIONES.map((s) => s.id)]) {
      const el = document.getElementById(id);
      if (el) ver.observe(el);
    }
    return () => ver.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="Secciones">
      <a href="#inicio" className="nav-marca" aria-label="Ir al inicio">
        AS
      </a>
      {SECCIONES.map(({ id, nombre, Icono }) => (
        <a key={id} href={`#${id}`} className="nav-liga" aria-current={activa === id ? 'true' : undefined}>
          {activa === id && (
            <motion.span layoutId="nav-activa" className="nav-activa" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
          )}
          <Icono size={19} aria-hidden="true" />
          <span>{nombre}</span>
        </a>
      ))}
      <button className="nav-icono" onClick={cambiarTema} aria-label={oscuro ? 'Usar tema claro' : 'Usar tema oscuro'}>
        {oscuro ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <button className="nav-icono nav-cv" onClick={() => window.print()} aria-label="Descargar CV en PDF">
        <FileDown size={18} />
      </button>
      <motion.span className="nav-avance" style={{ scaleX: avance }} aria-hidden="true" />
    </nav>
  );
}
