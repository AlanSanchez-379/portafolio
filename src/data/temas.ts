/** Color propio de cada sistema: fondo de su escena y tinta del texto. */
export interface Tema {
  fondo: string;
  tinta: string;
}

const TEMAS: Record<string, Tema> = {
  liftcore: { fondo: '#2250f4', tinta: '#ffffff' },
  'bolsas-bajio': { fondo: '#ff6aa6', tinta: '#1d0612' },
  'container-trading': { fondo: '#ffc928', tinta: '#1c1500' },
  'hantonio-jaramillo': { fondo: '#141b3c', tinta: '#f6efe2' },
  'tickets-operaciones': { fondo: '#cfe0ff', tinta: '#0b1f4d' },
  'control-maestro-flota': { fondo: '#ff7a3d', tinta: '#200a00' },
  verum: { fondo: '#0d3b2c', tinta: '#e9fff4' },
  'dashboard-gerencia-operaciones': { fondo: '#bdf25a', tinta: '#141d00' },
  'pwa-veo': { fondo: '#6a3df0', tinta: '#ffffff' },
  'veo-flutter': { fondo: '#5bcdf5', tinta: '#00202c' },
};

export const temaDe = (id: string): Tema => TEMAS[id] ?? { fondo: '#121214', tinta: '#ffffff' };

/** Variables CSS que usan las escenas y el caso abierto. */
export const varsDe = (id: string) => {
  const t = temaDe(id);
  return { '--fondo': t.fondo, '--tinta': t.tinta } as React.CSSProperties;
};
