import type { ExperienceItem, StackGroup } from '../types';

export const PERFIL = {
  nombreCorto: 'Alan Sánchez',
  nombreCompleto: 'Alan Eduardo Contreras Sánchez',
  rol: 'Desarrollador Full-Stack · Sistemas B2B, PWAs y Dashboards',
  ubicacion: 'León, Guanajuato, México',
  disponibilidad: 'Disponible para proyectos y oportunidades',
  githubUser: 'AlanSanchez-379',
  githubUrl: 'https://github.com/AlanSanchez-379',
  linkedinUrl:
    'https://www.linkedin.com/in/alan-eduardo-contreras-s%C3%A1nchez-794a922b7/',
  email: 'alaneduardocs42@gmail.com',
  avatarUrl: 'https://avatars.githubusercontent.com/u/213378585?v=4',
  resumen:
    'Construyo aplicaciones web, PWAs y sistemas a la medida para negocios: desde el modelo de datos y la autorización hasta el despliegue. Antes de dedicarme de lleno al desarrollo freelance, trabajé en el área de operaciones convirtiendo procesos y hojas de cálculo en dashboards y sistemas de seguimiento.',
  enfoque:
    'Me enfoco en software mantenible: permisos y datos bien resueltos desde la base, pruebas automatizadas y documentación clara.',
  pilares: [
    {
      titulo: 'Apps web y PWAs',
      descripcion:
        'Tiendas en línea y aplicaciones instalables en el celular con catálogo, carrito, checkout, pedidos y panel de administración.',
      etiqueta: 'B2C · Mayoreo y Menudeo',
    },
    {
      titulo: 'Sistemas B2B',
      descripcion:
        'Plataformas multiempresa con roles, cotizaciones, facturación por parcialidades y cartera, donde cada cliente solo ve sus propios datos.',
      etiqueta: 'RLS · Multi-tenant',
    },
    {
      titulo: 'Dashboards y datos',
      descripcion:
        'Paneles de KPIs conectados a hojas de cálculo o bases de datos para dar seguimiento a planes de trabajo con números al día.',
      etiqueta: 'BI · Tiempo real',
    },
  ],
};

export const EXPERIENCIA: ExperienceItem[] = [
  {
    periodo: 'Nov 2026 – Actualidad',
    puesto: 'Desarrollador Principal Full-Stack',
    organizacion: 'Container Trading Co. (Cliente Freelance)',
    modalidad: 'Remoto · Proyecto B2B',
    resumen: 'Plataforma para cotizar, dar seguimiento a pedidos y cobrar a clientes empresariales.',
    reto: 'Muchos clientes entran al mismo portal y ninguno debe ver los datos de otro ni los costos de la empresa.',
    solucion:
      'Puse los permisos dentro de la base de datos (PostgreSQL con RLS) y pruebas SQL que intentan cruzar información entre cuentas en cada cambio.',
    aprendizaje:
      'La seguridad no puede depender de la pantalla. Si la regla vive en la base, un descuido en el código no expone datos.',
    logros: [
      'Implementé autorización y aislamiento multiempresa directamente en PostgreSQL con Row Level Security (RLS) y funciones de negocio.',
      'Configuré pruebas SQL de aislamiento entre empresas e integración continua (CI) para evitar regresiones de acceso.',
      'En línea desde diciembre de 2026, con más de 150 commits propios en el repositorio privado del cliente.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Zod'],
  },
  {
    periodo: '2026 – v1.0 en camino',
    puesto: 'Creador y Desarrollador Full-Stack',
    organizacion: 'LiftCore (Producto propio)',
    modalidad: 'SaaS vertical para entrenadores',
    resumen: 'Producto propio para que un entrenador lleve a sus alumnos en un solo lugar.',
    reto: 'Se guardan datos delicados, como lesiones y fotos, y había que probar todo sin usar información real.',
    solucion:
      'Hice una base simulada en memoria: 500 pruebas corren en segundos, con 98 % de cobertura. Las fotos se abren solo con ligas firmadas.',
    aprendizaje:
      'Las pruebas dan confianza para cambiar cosas. También hay que planear qué ve el usuario cuando un servicio se cae.',
    logros: [
      '500 pruebas automatizadas de backend con 98 % de cobertura mediante pytest.',
      'Recorridos de punta a punta en navegador con Playwright y revisión de seguridad basada en OWASP Top 10.',
      'Diseño responsivo con Tailwind CSS y persistencia segura en Supabase.',
    ],
    stack: ['Python', 'Flask', 'Supabase', 'Tailwind CSS', 'pytest', 'Playwright'],
  },
  {
    periodo: 'Jun 2026 – Dic 2026',
    puesto: 'Desarrollador de Herramientas de Operaciones',
    organizacion: 'Área de Operaciones (Trabajo interno)',
    modalidad: 'León, Guanajuato',
    resumen: 'Pasé reportes y solicitudes que se llevaban a mano a tableros y a un sistema de tickets.',
    reto: 'La información estaba en hojas separadas y el tablero se trababa en los teléfonos y laptops viejos de la empresa.',
    solucion:
      'Cada hoja entrega sus datos con Google Apps Script y, si una falla, las demás siguen. En los tickets dejé los estilos en un CSS ya compilado de 28 KB.',
    aprendizaje:
      'Hay que probar en el equipo que la gente usa todos los días, no solo en el mío.',
    logros: [
      'Arquitectura descentralizada con Google Apps Script exponiendo cada plan como endpoint JSON independiente.',
      'Plataforma de tickets para flotilla y capital humano con Flask, Supabase y acceso por QR.',
      'Eliminó la consolidación manual de avances entre hojas separadas de Google Drive.',
    ],
    stack: ['JavaScript', 'Google Apps Script', 'Google Sheets', 'Flask', 'Supabase'],
  },
  {
    periodo: '2025 – 2026',
    puesto: 'Desarrollador Full-Stack Freelance',
    organizacion: 'Proyectos propios y clientes locales',
    modalidad: 'León, Guanajuato',
    resumen: 'Tienda en línea en operación, sistema para una sastrería y una aplicación de finanzas.',
    reto: 'Cada negocio tiene sus reglas: mayoreo por línea de producto, envíos fuera de México o trajes con decenas de detalles.',
    solucion:
      'Flask con Stripe y Skydropx en la tienda; React, .NET 9 y SQL Server en la sastrería, en equipo de 3. Pasé al servidor permisos que solo se revisaban en pantalla.',
    aprendizaje:
      'Primero hay que entender cómo trabaja el negocio y después programar. Y todo permiso se valida en el servidor.',
    logros: [
      'Tienda bolsasdelbajio.com: pagos con Stripe, envíos con Skydropx, mayoreo y punto de venta.',
      'Estadías de ingeniería: PWA de órdenes y medidas para la sastrería Hantonio Jaramillo, con React, .NET 9 y SQL Server (equipo de 3).',
      'Arquitectura en capas (Clean Architecture) en C# / .NET 9 para el sistema financiero VERUM.',
      'APIs REST modulares con Flask Blueprints conectadas a PostgreSQL/Supabase y TiDB/MySQL.',
    ],
    stack: ['Flask', 'React', 'Angular', 'Flutter', 'C#', '.NET 9', 'SQL Server'],
  },
];

export const STACK_GRUPOS: StackGroup[] = [
  {
    grupo: 'Frontend y Móvil',
    items: [
      'TypeScript',
      'JavaScript (ES Modules)',
      'Next.js',
      'React',
      'Angular',
      'Flutter / Dart',
      'Tailwind CSS',
      'PWA',
    ],
  },
  {
    grupo: 'Backend y APIs',
    items: [
      'Python',
      'Flask (Blueprints)',
      'C#',
      '.NET 9',
      'Clean Architecture',
      'Zod',
      'Google Apps Script',
      'SQLAlchemy',
    ],
  },
  {
    grupo: 'Datos y Cloud',
    items: [
      'PostgreSQL',
      'Supabase (Auth, Storage, RLS)',
      'SQL Server',
      'TiDB / MySQL',
      'Google Sheets API',
      'Vercel',
      'Git / GitHub Actions (CI)',
    ],
  },
  {
    grupo: 'Calidad y Seguridad',
    items: [
      'pytest (98 % cobertura)',
      'Pruebas SQL RLS',
      'Playwright (E2E)',
      'OWASP Top 10',
      'Pruebas unitarias .NET',
      'Migraciones con Flask-Migrate',
    ],
  },
];
