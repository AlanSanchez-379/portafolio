export type ProjectCategory =
  | 'Todos'
  | 'Sistemas B2B'
  | 'PWAs y E-commerce'
  | 'Dashboards y BI'
  | 'Finanzas y .NET';

export type ProjectVisibility = 'publico' | 'privado' | 'interno' | 'cliente' | 'prototipo';

export interface Captura {
  src: string;
  titulo: string;
  movil?: boolean;
}

export interface Reto {
  problema: string;
  solucion: string;
}

export interface ArchitectureStep {
  label: string;
  sublabel: string;
  tone: 'blue' | 'emerald' | 'violet' | 'amber' | 'cyan' | 'rose';
}

export interface ProjectItem {
  id: string;
  repoName?: string;
  titulo: string;
  subtitulo: string;
  categoria: Exclude<ProjectCategory, 'Todos'>;
  visibilidad: ProjectVisibility;
  estado: string;
  periodo: string;
  rol: string;
  destacado?: boolean;
  accent: 'blue' | 'emerald' | 'amber' | 'violet' | 'cyan' | 'rose';
  capturas?: Captura[];
  /** De dónde salen las capturas, o por qué no se muestran */
  notaCapturas?: string;
  /** Problemas concretos y cómo se resolvieron */
  retos?: Reto[];
  /** Con quién se hizo y qué parte es de Alan */
  equipo?: string;
  /** Opcional: ruta en public/clips/<archivo>.mp4 cuando grabes un video real */
  clipUrl?: string;
  /** Resumen en palabras de operación; lo técnico va en comoEstaHecho, dentro del caso */
  paraQuien: string;
  problema: string;
  comoSeResolvio: string;
  /** Explicación técnica: solo sale dentro del caso y en el CV impreso */
  comoEstaHecho: string;
  solucionPasos: string[];
  arquitectura: ArchitectureStep[];
  modulos: string[];
  stack: string[];
  hechosVerificados: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  periodo: string;
  puesto: string;
  organizacion: string;
  modalidad: string;
  resumen: string;
  reto: string;
  solucion: string;
  aprendizaje: string;
  /** Solo salen en el CV impreso */
  logros: string[];
  stack: string[];
}

export interface RepoArchiveItem {
  name: string;
  descripcion: string;
  lenguaje: string;
  tipo: string;
  actualizado: string;
  url: string;
}

export interface StackGroup {
  grupo: string;
  items: string[];
}

export interface GitHubRepoLive {
  name: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
}
