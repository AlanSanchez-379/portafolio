import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PERFIL } from './data/perfil';
import { PROYECTOS } from './data/proyectos';
import { Escenas } from './components/Escenas';
import { Navegacion } from './components/Navegacion';
import { Portada } from './components/Portada';
import { PrintCV } from './components/PrintCV';
import { ProjectModal } from './components/ProjectModal';
import { Cifras, Contacto, Repositorios, Tecnologias, Trayectoria } from './components/Secciones';

const leerTema = () => {
  try {
    return localStorage.getItem('tema') !== 'claro';
  } catch {
    return true;
  }
};

export default function App() {
  const [oscuro, setOscuro] = useState(leerTema);
  const [caso, setCaso] = useState<string | null>(() => new URLSearchParams(location.search).get('caso'));
  const [repos, setRepos] = useState(15);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro);
    try {
      localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro');
    } catch {
      // Sin almacenamiento, el tema dura solo esta visita
    }
  }, [oscuro]);

  // Cada caso tiene su propia liga (?caso=liftcore) para mandarla en una postulación
  useEffect(() => {
    const url = new URL(location.href);
    if (caso) url.searchParams.set('caso', caso);
    else url.searchParams.delete('caso');
    history.replaceState(null, '', url);
  }, [caso]);

  // El número de repos se actualiza con GitHub; si no responde, queda el último conocido
  useEffect(() => {
    const corte = new AbortController();
    fetch(`https://api.github.com/users/${PERFIL.githubUser}`, { signal: corte.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => typeof d?.public_repos === 'number' && setRepos(d.public_repos))
      .catch(() => {});
    return () => corte.abort();
  }, []);

  const indice = PROYECTOS.findIndex((p) => p.id === caso);
  const mover = useCallback(
    (paso: number) =>
      setCaso((id) => {
        const i = PROYECTOS.findIndex((p) => p.id === id);
        return i < 0 ? id : PROYECTOS[(i + paso + PROYECTOS.length) % PROYECTOS.length].id;
      }),
    []
  );
  const anterior = useCallback(() => mover(-1), [mover]);
  const siguiente = useCallback(() => mover(1), [mover]);
  const cerrar = useCallback(() => setCaso(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <PrintCV />
      <div className="no-print" inert={indice >= 0}>
        <Navegacion oscuro={oscuro} cambiarTema={() => setOscuro((v) => !v)} />
        <main>
          <Portada abrir={setCaso} pausada={indice >= 0} />
          <Cifras repos={repos} />
          <Escenas abrir={setCaso} />
          <Trayectoria />
          <Tecnologias abrir={setCaso} />
          <Repositorios />
        </main>
        <Contacto />
      </div>
      <ProjectModal project={indice >= 0 ? PROYECTOS[indice] : null} onClose={cerrar} onPrev={anterior} onNext={siguiente} />
    </MotionConfig>
  );
}
