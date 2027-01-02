import type { Captura, ProjectItem, RepoArchiveItem } from '../types';

/** Capturas de Container: datos de ejemplo, sin nombres, costos ni ganancia. El código es privado. */
const CAPTURAS_CONTAINER: Captura[] = [
  { src: '/capturas/container/inicio.webp', titulo: 'Tablero operativo' },
  { src: '/capturas/container/pedidos.webp', titulo: 'Pedidos y su estado' },
  { src: '/capturas/container/cotizaciones.webp', titulo: 'Cotizaciones y contrapropuestas' },
  { src: '/capturas/container/cartera.webp', titulo: 'Cartera y cobranza' },
  { src: '/capturas/container/catalogo.webp', titulo: 'Catálogo con temporadas y filtros' },
  { src: '/capturas/container/movil-catalogo.webp', titulo: 'Catálogo sin iniciar sesión, en el celular', movil: true },
  { src: '/capturas/container/movil-pedidos.webp', titulo: 'Pedidos del cliente, en el celular', movil: true },
];

export const PROYECTOS: ProjectItem[] = [
  {
    id: 'bolsas-bajio',
    repoName: 'BolsasMochilasyArtesaniasBajio',
    titulo: 'Bolsas, Mochilas y Artesanías Bajío',
    subtitulo: 'Tienda en línea con precio de menudeo y mayoreo',
    categoria: 'PWAs y E-commerce',
    visibilidad: 'publico',
    estado: 'En producción',
    periodo: 'Ago 2026 – Hoy',
    rol: 'Desarrollador full-stack',
    destacado: true,
    accent: 'rose',
    capturas: [
      { src: '/capturas/bolsas/inicio.webp', titulo: 'Portada de la tienda' },
      { src: '/capturas/bolsas/catalogo.webp', titulo: 'Catálogo con precio de menudeo y mayoreo' },
      { src: '/capturas/bolsas/producto.webp', titulo: 'Detalle del producto con niveles de precio' },
      { src: '/capturas/bolsas/movil-inicio.webp', titulo: 'Portada en el celular', movil: true },
      { src: '/capturas/bolsas/movil-producto.webp', titulo: 'Producto en el celular', movil: true },
    ],
    notaCapturas: 'Tomadas del sitio público en producción',
    equipo:
      'Hecho en equipo con Israel González. Yo hice 31 de los 41 commits: pagos con Stripe, envíos, reglas de mayoreo, venta local con PIN y seguridad.',
    retos: [
      {
        problema:
          'Con el PIN de empleado se podían usar funciones de administrador llamando directo a la API: el rol solo se revisaba en pantalla.',
        solucion:
          'Pasé la validación al servidor en todos los endpoints de administración y lo comprobé en vivo: el empleado recibe 403 y sigue pudiendo vender.',
      },
      {
        problema:
          'La paquetería no cotiza envíos fuera de México y el cliente se quedaba sin total.',
        solucion:
          'El checkout espera la cotización de la dueña, consulta cada 8 segundos y actualiza solo el total y las instrucciones de pago.',
      },
      {
        problema:
          'El mayoreo combinaba piezas de líneas distintas y el precio salía mal.',
        solucion:
          'La regla ahora cuenta solo piezas de la misma línea, igual en la tienda y en el punto de venta.',
      },
      {
        problema:
          'El catálogo hacía una consulta extra a la base por cada producto (N+1).',
        solucion:
          'Carga de categorías en bloque con SQLAlchemy.',
      },
    ],
    paraQuien:
      'Comercios y fabricantes regionales que venden artesanías, bolsas y mochilas tanto por pieza (menudeo) como por volumen (mayoreo).',
    problema:
      'Vender por pieza y por mayoreo con catálogo en papel y mensajes sueltos provoca totales equivocados y pedidos sin control.',
    comoSeResolvio:
      'Una tienda en línea que aplica sola el precio según la cantidad, cobra, cotiza el envío y también registra las ventas del local.',
    comoEstaHecho:
      'Armé una PWA ligera (JavaScript vanilla + ES Modules + Tailwind CLI) conectada a una API REST en Flask sobre PostgreSQL/Supabase, con pagos en línea por Stripe, cotización de envíos con Skydropx y punto de venta para el local.',
    solucionPasos: [
      'Backend modular con Flask Blueprints: catalog, auth, cart, checkout, orders, admin y pos_access.',
      'Modelado con Flask-SQLAlchemy y migraciones controladas vía Flask-Migrate.',
      'Frontend rápido sin bundler pesado que consume la API mediante fetch.',
      'Persistencia y almacenamiento de imágenes en Supabase con script de datos de prueba (seed.py).',
    ],
    arquitectura: [
      { label: 'Frontend PWA', sublabel: 'JS ES Modules + Tailwind', tone: 'rose' },
      { label: 'API REST Flask', sublabel: '7 Blueprints', tone: 'blue' },
      { label: 'ORM & Migraciones', sublabel: 'SQLAlchemy + Migrate', tone: 'amber' },
      { label: 'Base y Storage', sublabel: 'Supabase Postgres', tone: 'emerald' },
    ],
    modulos: [
      'Catálogo mayoreo/menudeo',
      'Carrito y checkout',
      'Pedidos',
      'Panel admin',
      'Acceso POS',
      'Pagos y envíos',
    ],
    stack: ['Python', 'Flask', 'Supabase', 'Stripe', 'Skydropx', 'Tailwind CSS', 'PWA'],
    hechosVerificados: [
      '7 Blueprints creados en backend/app/blueprints incluyendo pos_access.',
      'Documentación clara de arranque, migraciones y variables de entorno en README.',
      'Tienda en línea en bolsasdelbajio.com, con pagos y envíos reales.',
    ],
    githubUrl: 'https://github.com/AlanSanchez-379/BolsasMochilasyArtesaniasBajio',
    demoUrl: 'https://bolsasdelbajio.com',
  },
  {
    id: 'liftcore',
    titulo: 'LiftCore',
    subtitulo: 'Seguimiento de alumnos para entrenadores personales',
    categoria: 'Sistemas B2B',
    visibilidad: 'privado',
    estado: 'v1.0 en camino a producción',
    periodo: '2026',
    rol: 'Creador y desarrollador full-stack',
    destacado: true,
    accent: 'emerald',
    capturas: [
      { src: '/capturas/liftcore/panel.webp', titulo: 'Panel del coach: alertas, citas y check-ins' },
      { src: '/capturas/liftcore/ficha.webp', titulo: 'Ficha del alumno con restricciones médicas' },
      { src: '/capturas/liftcore/nutricion.webp', titulo: 'Planes nutricionales' },
      { src: '/capturas/liftcore/agenda.webp', titulo: 'Agenda de citas' },
      { src: '/capturas/liftcore/movil-progreso.webp', titulo: 'Progreso del alumno en el celular', movil: true },
      { src: '/capturas/liftcore/movil-rutina.webp', titulo: 'Rutina del alumno en el celular', movil: true },
    ],
    notaCapturas: 'Pantallas reales con datos ficticios',
    retos: [
      {
        problema:
          'Desarrollar y probar sin depender de internet ni tocar datos de salud reales.',
        solucion:
          'Un Supabase falso en memoria. Con él corren 500 pruebas en unos segundos y se puede enseñar el sistema completo sin conexión.',
      },
      {
        problema:
          'Si Supabase se cae, la pantalla se quedaba esperando sin explicar nada.',
        solucion:
          'Tiempo límite de 15 segundos y respuesta 503 clara, separando un corte del servicio de un error de contraseña.',
      },
      {
        problema:
          'Se guardan datos sensibles: peso, lesiones y fotos de progreso.',
        solucion:
          'Permisos por rol y por dueño en cada ruta, RLS como segunda barrera, fotos con ligas firmadas, consentimiento con versión y bitácora de accesos.',
      },
      {
        problema:
          'El coach no alcanza a revisar a todos sus alumnos cada semana.',
        solucion:
          'Un motor de 12 reglas detecta dolor reportado, un peso que va contra el objetivo o dos semanas sin check-in, y levanta la alerta con una recomendación.',
      },
    ],
    paraQuien:
      'Entrenadores personales y coaches que gestionan múltiples alumnos y necesitan llevar rutinas, nutrición y evolución física en un solo lugar.',
    problema:
      'El entrenador lleva a sus alumnos entre chats, hojas y fotos, y es difícil notar quién se estancó o dejó de reportarse.',
    comoSeResolvio:
      'Un expediente por alumno con rutina, alimentación, citas y fotos. El sistema avisa a quién atender: dolor, peso contra su objetivo o dos semanas sin reporte.',
    comoEstaHecho:
      'Desarrollé un producto propio con Flask y Supabase enfocado en confiabilidad y seguridad: expedientes de clientes, rutinas, planes nutricionales, composición corporal, alertas automáticas y suite exhaustiva de pruebas.',
    solucionPasos: [
      'Gestión centralizada de alumnos con rutinas y planes nutricionales.',
      'Registro de citas con mediciones de composición corporal y fotos de progreso.',
      'Alertas automáticas y gráficas evolutivas para el entrenador.',
      'Cobertura de pruebas y revisión de seguridad OWASP Top 10 antes de producción.',
    ],
    arquitectura: [
      { label: 'Interfaz Responsive', sublabel: 'Tailwind CSS', tone: 'emerald' },
      { label: 'API Backend', sublabel: 'Python + Flask', tone: 'blue' },
      { label: 'Datos & Archivos', sublabel: 'Supabase', tone: 'cyan' },
      { label: 'QA Automatizado', sublabel: 'pytest + Playwright', tone: 'amber' },
    ],
    modulos: [
      'Clientes',
      'Rutinas',
      'Planes nutricionales',
      'Citas y composición',
      'Alertas automáticas',
      'Gráficas y fotos',
    ],
    stack: ['Python', 'Flask', 'Supabase', 'Tailwind CSS', 'pytest', 'Playwright'],
    hechosVerificados: [
      '500 pruebas automatizadas de backend con 98 % de cobertura.',
      'Recorridos de usuario verificados en navegador con Playwright.',
      'Repaso de seguridad alineado a OWASP Top 10.',
    ],
  },
  {
    id: 'container-trading',
    titulo: 'Container Trading Co.',
    subtitulo: 'Cotizaciones, pedidos y cobranza para vender a otras empresas',
    categoria: 'Sistemas B2B',
    visibilidad: 'privado',
    estado: 'En línea desde diciembre de 2026, con mejoras continuas',
    periodo: 'Nov 2026 – Hoy',
    rol: 'Desarrollador principal',
    destacado: true,
    accent: 'cyan',
    capturas: CAPTURAS_CONTAINER,
    notaCapturas: 'Pantallas reales con datos de ejemplo; el código es privado',
    retos: [
      {
        problema:
          'Muchos clientes entran al mismo portal y ninguno debe ver datos de otro, aunque alguien olvide un filtro en el código.',
        solucion:
          'La autorización vive en PostgreSQL: políticas RLS y funciones de negocio que validan sesión, empresa y reglas. Pruebas SQL en CI intentan cruzar datos entre cuentas y fallan si lo logran.',
      },
      {
        problema:
          'En una negociación hay varias versiones de la misma cotización y se pierde cuál es la vigente.',
        solucion:
          'Versiones inmutables: cada contrapropuesta genera una versión nueva y solo se puede aceptar la vigente.',
      },
      {
        problema:
          'Un visitante arma su pedido sin cuenta y podía perderlo al registrarse o al abrir la liga del correo en otro navegador.',
        solucion:
          'El carrito se guarda en su navegador y se respalda en el servidor junto con su registro. Al entrar por primera vez lo recupera, ya validado contra el catálogo.',
      },
      {
        problema:
          'Con doble clic o mala señal, el mismo pedido podía enviarse dos veces.',
        solucion:
          'Cada intento lleva una llave única: si se repite, la base devuelve el pedido que ya existe en lugar de crear otro.',
      },
      {
        problema:
          'El catálogo es público, pero los precios y costos no deben salir nunca del panel.',
        solucion:
          'El portal solo recibe una lista fija de campos permitidos, con límite de consultas por visitante. Una prueba automática falla si alguien expone un dato confidencial.',
      },
    ],
    paraQuien:
      'Operación comercial B2B y sus clientes empresariales que requieren un portal privado para cotizar, dar seguimiento a pedidos y consultar facturación.',
    problema:
      'Hacía falta un solo lugar para las cotizaciones, los cambios que pide el cliente, los pedidos y los pagos en parcialidades.',
    comoSeResolvio:
      'El cliente arma su pedido, recibe la cotización, pide cambios y la acepta en línea. La empresa ve qué falta cotizar, qué falta entregar y quién debe.',
    comoEstaHecho:
      'Construí una aplicación multiempresa donde toda la autorización y las reglas de negocio viven en PostgreSQL (Row Level Security + funciones SQL), respaldadas por pruebas de aislamiento en CI.',
    solucionPasos: [
      'Catálogo que se consulta sin iniciar sesión y portal propio para cada cliente.',
      'Cotizador con generación de PDF, historial de versiones y flujo de contrapropuesta.',
      'Seguimiento de pedidos, facturación por parcialidades y control de cartera.',
      'Seguridad resuelta desde la base de datos con políticas RLS y pruebas SQL automatizadas.',
      'Panel y portal instalables como app, con avisos dentro del sistema y por correo.',
    ],
    arquitectura: [
      { label: 'Portal Cliente / Admin', sublabel: 'Next.js + Zod', tone: 'cyan' },
      { label: 'Capa de Negocio', sublabel: 'Funciones SQL', tone: 'blue' },
      { label: 'Aislamiento', sublabel: 'Postgres RLS', tone: 'emerald' },
      { label: 'CI & Pruebas', sublabel: 'Tests SQL multiempresa', tone: 'violet' },
    ],
    modulos: [
      'Catálogo B2B',
      'Cotizador PDF versionado',
      'Contrapropuestas',
      'Rastreo de pedidos',
      'Facturas por parcialidades',
      'Cartera y portal cliente',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Zod', 'Tailwind CSS', 'PWA', 'Vercel', 'CI'],
    hechosVerificados: [
      'Más de 150 commits propios registrados en el repositorio privado del cliente.',
      'Autorización centralizada en PostgreSQL mediante Row Level Security (RLS).',
      '24 archivos de pruebas SQL de permisos, aislamiento y reglas de negocio, integrados en CI.',
      '398 pruebas unitarias en verde.',
      'En línea desde el 2 de diciembre de 2026.',
    ],
  },
  {
    id: 'hantonio-jaramillo',
    repoName: 'Sistema Hantonio Jaramillo',
    titulo: 'Hantonio Jaramillo — Sastrería a la medida',
    subtitulo: 'Órdenes, medidas y cobranza de trajes a la medida',
    categoria: 'Sistemas B2B',
    visibilidad: 'cliente',
    estado: 'Proyecto de estadías',
    periodo: 'Dic 2025 – Sep 2026',
    rol: 'Desarrollador full-stack (equipo de 3)',
    destacado: true,
    accent: 'amber',
    capturas: [
      { src: '/capturas/hantonio/configurador.webp', titulo: 'Configurador visual del traje' },
      { src: '/capturas/hantonio/detalle.webp', titulo: 'Vista en grande con carrusel' },
      { src: '/capturas/hantonio/panel.webp', titulo: 'Panel con ingresos y saldo por cobrar' },
      { src: '/capturas/hantonio/ordenes.webp', titulo: 'Órdenes y su estatus' },
      { src: '/capturas/hantonio/movil-configurador.webp', titulo: 'Configurador en el celular', movil: true },
      { src: '/capturas/hantonio/movil-detalle.webp', titulo: 'Detalle en el celular', movil: true },
    ],
    notaCapturas: 'Pantallas reales con datos ficticios',
    equipo:
      'Proyecto de estadías hecho en equipo con Omar García y Brayan Domínguez. En la etapa final preparé la PWA para su despliegue, la hice responsiva y rehíce el selector visual de prendas.',
    retos: [
      {
        problema:
          'La app dependía de un script externo de Tailwind, así que los estilos no podían funcionar sin internet.',
        solucion:
          'Corregí la compilación con Tailwind 4 y quité ese script: ahora los estilos van dentro de la app.',
      },
      {
        problema:
          'En pantallas bajas, el botón «Confirmar selección» quedaba cortado y no se podía elegir la pieza.',
        solucion:
          'Ajusté la vista previa a la altura disponible y le agregué carrusel con flechas, teclado y deslizamiento táctil.',
      },
      {
        problema:
          'La dirección de la API estaba fija a la computadora de desarrollo y no se podía publicar.',
        solucion:
          'La pasé a una variable de entorno, para que cada ambiente use la suya sin tocar el código.',
      },
      {
        problema:
          'Las imágenes de los estilos pesan varios MB y volverían lenta la instalación en el celular.',
        solucion:
          'No se descargan al instalar: cada imagen se guarda en el dispositivo la primera vez que se ve.',
      },
    ],
    paraQuien:
      'Una sastrería de trajes a la medida, con personal administrativo y de taller en distintas sucursales.',
    problema:
      'Medidas, pedidos y costos estaban en hojas de Excel: datos repetidos, errores al capturar y nadie sabía en qué etapa iba cada traje.',
    comoSeResolvio:
      'Una sola orden por traje: se elige cada detalle con imágenes, se guardan las medidas y se ve la etapa, lo abonado y lo que falta por cobrar.',
    comoEstaHecho:
      'Construimos una PWA en React conectada a una API en ASP.NET Core (.NET 9) con SQL Server. La orden se arma eligiendo cada detalle con imágenes y reúne medidas, estatus, abonos y saldo.',
    solucionPasos: [
      'Una sola orden para saco, pantalón, chaleco, camisa y zapatos, cada uno con sus propias especificaciones.',
      'El formulario muestra solo las secciones que corresponden al tipo de traje elegido.',
      'Botones para copiar y pegar especificaciones entre órdenes, y resumen descargable.',
      'Panel con ingresos, saldo por cobrar, próximas citas y prendas más pedidas por sucursal.',
    ],
    arquitectura: [
      { label: 'PWA en React', sublabel: 'Vite + Tailwind 4', tone: 'blue' },
      { label: 'API REST', sublabel: 'ASP.NET Core .NET 9 + JWT', tone: 'violet' },
      { label: 'EF Core', sublabel: '14 modelos y migraciones', tone: 'emerald' },
      { label: 'SQL Server', sublabel: 'Órdenes, medidas y finanzas', tone: 'amber' },
    ],
    modulos: [
      'Órdenes y estatus',
      'Configurador de prendas',
      'Medidas por prenda',
      'Clientes',
      'Costos y saldos',
      'Usuarios y sucursales',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'PWA', 'C#', '.NET 9', 'Entity Framework Core', 'SQL Server', 'JWT'],
    hechosVerificados: [
      '15 controladores en la API y 14 modelos de datos.',
      '46 opciones con imagen solo para configurar el saco.',
      'Pantallas distintas para Administrador y Empleado.',
    ],
  },
  {
    id: 'tickets-operaciones',
    titulo: 'Plataforma de Tickets Multi-departamento',
    subtitulo: 'Solicitudes de vehículos y de capital humano con un código QR',
    categoria: 'Dashboards y BI',
    visibilidad: 'interno',
    estado: 'Trabajo interno concluido',
    periodo: 'Ago – Sep 2026',
    rol: 'Desarrollador en área de operaciones',
    destacado: true,
    accent: 'blue',
    capturas: [
      { src: '/capturas/tickets/panel.webp', titulo: 'Tablero: pendientes, alertas e incidentes' },
      { src: '/capturas/tickets/kanban.webp', titulo: 'Tickets en kanban por estado' },
      { src: '/capturas/tickets/inventario.webp', titulo: 'Inventario de unidades con QR' },
    ],
    notaCapturas: 'Pantallas reales con datos ficticios y sin la marca de la empresa',
    retos: [
      {
        problema:
          'El tablero se trababa en teléfonos y laptops viejos de la empresa.',
        solucion:
          'Tailwind se compilaba en el navegador con cada cambio. Lo reemplacé por un CSS ya compilado de unos 28 KB.',
      },
      {
        problema:
          'Dos departamentos compartían la misma sesión y se podía cargar el panel equivocado.',
        solucion:
          'Cada pantalla verifica a qué departamento pertenece la sesión y cierra la ajena antes de mostrar datos.',
      },
      {
        problema:
          'Los formularios son públicos, sin contraseña, y su texto llega al panel del administrador.',
        solucion:
          'Todo el texto externo se escapa antes de mostrarse y los campos obligatorios se validan también en el servidor.',
      },
    ],
    paraQuien:
      'Colaboradores que piden un vehículo, reportan una falla o hacen una solicitud a capital humano, y los administradores que les dan seguimiento.',
    problema:
      'Pedir un vehículo, reportar una falla o hacer una solicitud de personal no tenía un solo lugar, y no se podía medir qué seguía pendiente.',
    comoSeResolvio:
      'El colaborador escanea un QR y llena su solicitud. Cada departamento la recibe en su tablero, le da seguimiento y consulta el historial de cada vehículo.',
    comoEstaHecho:
      'Una API en Flask con Supabase donde cada departamento es un sistema aislado, con su propio panel, PIN y tipos de solicitud. El personal entra con un código QR.',
    solucionPasos: [
      'Primera versión con lectura de QR por vehículo y registro en Google Sheets.',
      'Segunda versión multi-departamento con Flask y Supabase.',
      'Kanban, historial por vehículo, alertas de servicio y exportación a Excel.',
      'Administrador global para ver todos los departamentos y dar de alta nuevos.',
    ],
    arquitectura: [
      { label: 'Formularios públicos', sublabel: 'Acceso por QR', tone: 'cyan' },
      { label: 'Paneles', sublabel: 'JavaScript + Chart.js', tone: 'blue' },
      { label: 'API', sublabel: 'Flask por departamento', tone: 'amber' },
      { label: 'Datos', sublabel: 'Supabase + RLS', tone: 'emerald' },
    ],
    modulos: ['Tickets', 'Inventario', 'Servicios', 'Siniestros', 'Reportes', 'Administrador global'],
    stack: ['Python', 'Flask', 'Supabase', 'JavaScript', 'Chart.js', 'Tailwind CSS'],
    hechosVerificados: [
      'Dos sistemas sobre el mismo backend: flotilla y capital humano.',
      'Evolucionó de una versión con Google Sheets a una con base de datos.',
    ],
  },
  {
    id: 'control-maestro-flota',
    titulo: 'Control Maestro de Flota (prototipo)',
    subtitulo: 'Qué unidades exceden la velocidad, necesitan servicio o dejaron de reportar',
    categoria: 'Dashboards y BI',
    visibilidad: 'prototipo',
    estado: 'Prototipo con datos simulados',
    periodo: 'Dic 2026',
    rol: 'Proyecto personal',
    destacado: true,
    accent: 'cyan',
    capturas: [
      { src: '/capturas/flota/panel.webp', titulo: 'Indicadores, velocidad, ubicación y siniestros' },
      { src: '/capturas/flota/detalle.webp', titulo: 'Detalle de la unidad con ticket sugerido' },
      { src: '/capturas/flota/tabla.webp', titulo: 'Unidades con mantenimiento vencido' },
      { src: '/capturas/flota/movil-panel.webp', titulo: 'Tablero en el celular', movil: true },
      { src: '/capturas/flota/movil-detalle.webp', titulo: 'Detalle en el celular', movil: true },
    ],
    notaCapturas: 'Prototipo con datos simulados',
    equipo:
      'Es la evolución que propongo para la plataforma de tickets. No se ha instalado en ninguna empresa: las unidades, los choferes y el Odoo con el que se prueba son simulados.',
    retos: [
      {
        problema:
          'Un servicio preventivo puede vencer por kilómetros o por tiempo, y revisar solo uno deja pasar unidades.',
        solucion:
          'Se calculan los dos y manda el que venza primero. Si la unidad no tiene historial, se marca así en lugar de darla por al día.',
      },
      {
        problema:
          'Una unidad que dejó de transmitir puede aparecer como «en zona» por su última posición.',
        solucion:
          'Después de 6 horas sin señal, ese estado pesa más que la ubicación y se muestra como última posición conocida.',
      },
      {
        problema:
          'Generar tickets automáticos puede llenar el tablero de repetidos.',
        solucion:
          'Solo se sugiere un ticket si la unidad está vencida y no tiene ya uno de mantenimiento abierto.',
      },
      {
        problema:
          'Conectarse a un ERP implica el riesgo de alterar datos de la operación.',
        solucion:
          'El conector solo usa la operación de lectura de la API de Odoo y trae los registros por lotes.',
      },
    ],
    paraQuien:
      'Responsables de flotilla que hoy revisan el ERP, el GPS y los reportes de siniestros por separado.',
    problema:
      'El ERP, el GPS y los siniestros se revisan por separado, y cuesta saber qué unidad necesita servicio, quién excede la velocidad o cuál dejó de reportar.',
    comoSeResolvio:
      'Un tablero junta todo por unidad, marca lo urgente y sugiere el ticket de mantenimiento. Es una propuesta con datos simulados.',
    comoEstaHecho:
      'Un proceso en Python cruza por placa las unidades y servicios de Odoo, la velocidad y posición del GPS y los siniestros de Tickets. Con eso arma un tablero que se puede filtrar y abrir por unidad.',
    solucionPasos: [
      'Conector de lectura para los modelos de flotilla de Odoo por XML-RPC.',
      'Reglas separadas y probadas: velocidad, mantenimiento, alcance y tickets.',
      'Servidor simulado que responde con el mismo protocolo que Odoo, para probar sin tocar datos reales.',
      'Sugerencia de ticket con los mismos campos que usa la plataforma de tickets.',
    ],
    arquitectura: [
      { label: 'Fuentes', sublabel: 'Odoo + GPS + Tickets', tone: 'violet' },
      { label: 'Conector', sublabel: 'Python, solo lectura', tone: 'amber' },
      { label: 'Reglas', sublabel: 'KPIs y alertas', tone: 'emerald' },
      { label: 'Tablero', sublabel: 'JavaScript + SVG', tone: 'blue' },
    ],
    modulos: [
      'Indicadores',
      'Velocidad',
      'Mantenimiento preventivo',
      'Siniestros y responsables',
      'Fuera de alcance',
      'Tickets sugeridos',
    ],
    stack: ['Python', 'Odoo XML-RPC', 'JavaScript', 'SVG', 'pytest'],
    hechosVerificados: [
      '23 pruebas automatizadas del conector y las reglas.',
      'Demo navegable con 24 unidades simuladas.',
      'Probado contra un Odoo simulado; falta validarlo con uno real.',
    ],
    demoUrl: '/demos/flota/index.html',
  },
  {
    id: 'verum',
    repoName: 'VERUM',
    titulo: 'VERUM — Finanzas Personales y de Negocio',
    subtitulo: 'El dinero personal y el del negocio, cada uno por su lado',
    categoria: 'Finanzas y .NET',
    visibilidad: 'publico',
    estado: 'Repositorio público',
    periodo: 'Sep 2026',
    rol: 'Desarrollador backend y full-stack',
    destacado: true,
    accent: 'violet',
    capturas: [
      { src: '/capturas/verum/inicio.webp', titulo: 'Inicio: cuánto tienes y cuánto puedes gastar' },
      { src: '/capturas/verum/cuentas.webp', titulo: 'Cuentas propias separadas del crédito' },
      { src: '/capturas/verum/metas.webp', titulo: 'Metas de ahorro' },
      { src: '/capturas/verum/simulacion.webp', titulo: 'Simulador «¿Qué pasa si…?»' },
      { src: '/capturas/verum/movil-inicio.webp', titulo: 'Inicio en el celular', movil: true },
      { src: '/capturas/verum/movil-metas.webp', titulo: 'Metas en el celular', movil: true },
    ],
    notaCapturas: 'Pantallas reales con datos ficticios',
    retos: [
      {
        problema:
          'Una venta a crédito inflaba la utilidad antes de cobrarse.',
        solucion:
          'La venta se marca como crédito, pasa a cuentas por cobrar y solo cuenta como dinero al registrar el cobro.',
      },
      {
        problema:
          'Se podían registrar gastos mayores al saldo de la cuenta.',
        solucion:
          'La regla vive en la capa de aplicación: el gasto se bloquea si la cuenta no tiene saldo suficiente.',
      },
      {
        problema:
          'Los errores internos de la base de datos llegaban a la pantalla de acceso.',
        solucion:
          'Mensajes propios para el usuario, protección CSRF en las peticiones JSON y encabezados de seguridad estrictos.',
      },
    ],
    paraQuien:
      'Personas y pequeños emprendedores que desean controlar tanto sus finanzas personales como las operaciones financieras de un negocio en una misma herramienta.',
    problema:
      'Cuando los gastos personales se mezclan con las ventas y deudas del negocio, no se sabe cuánto se gana ni cuánto se debe.',
    comoSeResolvio:
      'Una aplicación que separa ambas cosas, muestra cuánto se puede gastar y cuenta las ventas a crédito solo cuando se cobran.',
    comoEstaHecho:
      'Estructuré una solución en .NET 9 separada en capas (Domain, Application, Infrastructure, Shared, Web y Tests), modelando 20 entidades de dominio claras para finanzas personales y empresariales.',
    solucionPasos: [
      'Separación estricta de dominio, casos de uso, infraestructura y capa web.',
      'Entidades para cuentas, ingresos, egresos, créditos, deudas, metas e inversiones.',
      'Módulo de negocio con ventas, costos, impuestos, cuentas por pagar y por cobrar.',
      'Ingresos recurrentes con confirmación, compromisos y transferencias entre cuentas.',
    ],
    arquitectura: [
      { label: 'Verum.Web', sublabel: 'MVC / Middleware / Filtros', tone: 'violet' },
      { label: 'Verum.Application', sublabel: 'Casos de uso', tone: 'blue' },
      { label: 'Verum.Domain', sublabel: '20 entidades y reglas', tone: 'emerald' },
      { label: 'Infrastructure & Tests', sublabel: 'Persistencia + QA', tone: 'amber' },
    ],
    modulos: [
      'Cuentas y transferencias',
      'Ingresos recurrentes',
      'Créditos y deudas',
      'Metas e inversiones',
      'Ventas, costos e impuestos',
      'Por pagar y por cobrar',
    ],
    stack: ['C#', '.NET 9', 'Clean Architecture', 'ASP.NET Core', 'Pruebas unitarias'],
    hechosVerificados: [
      'Solución multi-proyecto con 6 módulos (Domain, Application, Infrastructure, Shared, Web, Tests).',
      '20 entidades de dominio y 27 pruebas automatizadas en verde.',
      'Flujo de integración continua configurado en .github/.',
    ],
    githubUrl: 'https://github.com/AlanSanchez-379/VERUM',
  },
  {
    id: 'dashboard-gerencia-operaciones',
    repoName: 'DashboardGerenciaOperaciones',
    titulo: 'Dashboard de Gerencia de Operaciones',
    subtitulo: 'El avance de todos los planes de trabajo en una pantalla',
    categoria: 'Dashboards y BI',
    visibilidad: 'publico',
    estado: 'Código público',
    periodo: 'Ago 2026',
    rol: 'Desarrollador full-stack',
    destacado: true,
    accent: 'amber',
    capturas: [
      { src: '/capturas/dashboard/resumen.webp', titulo: 'Resumen de todos los planes de trabajo' },
      { src: '/capturas/dashboard/detalle.webp', titulo: 'Detalle de un plan con sus próximos hitos' },
    ],
    notaCapturas: 'Pantallas reales con datos ficticios',
    retos: [
      {
        problema:
          'Si una de las hojas de cálculo fallaba, se podía caer todo el tablero.',
        solucion:
          'Las fuentes se consultan en paralelo con reintentos. La que falla se avisa y las demás se muestran.',
      },
      {
        problema:
          'Agregar un plan nuevo obligaba a cambiar el código.',
        solucion:
          'Un registro central dice qué planes existen. Se agregan u ocultan desde la pantalla.',
      },
    ],
    paraQuien:
      'Gerencias y equipos de operaciones que administran planes de trabajo en distintas hojas de cálculo de Google Drive y necesitan visibilidad consolidada.',
    problema:
      'Para saber cómo iban los planes de trabajo había que abrir varias hojas de cálculo y juntar los números a mano.',
    comoSeResolvio:
      'Un tablero lee cada hoja y muestra el avance general y los próximos hitos. Cada equipo sigue trabajando en su propia hoja.',
    comoEstaHecho:
      'Diseñé una arquitectura descentralizada: cada Google Sheet tiene su propio script JSON (Google Apps Script) y un frontend estático ligero en Vercel consulta las fuentes y consolida los KPIs en el navegador.',
    solucionPasos: [
      'Cada plan conserva su propia hoja y su Web App en Apps Script (Code.gs).',
      'El frontend consulta en paralelo las 4 fuentes y unifica métricas en tiempo real.',
      'Sin permisos cruzados entre hojas y tolerante a fallos: si una falla, las demás siguen.',
      'Incluye herramienta test-urls.html para validar endpoints antes de publicar.',
    ],
    arquitectura: [
      { label: 'Google Sheets (x4)', sublabel: 'Hojas independientes', tone: 'emerald' },
      { label: 'Apps Script Web App', sublabel: 'Code.gs → JSON', tone: 'amber' },
      { label: 'Dashboard Estático', sublabel: 'JS Vanilla + CSS', tone: 'blue' },
      { label: 'Despliegue', sublabel: 'Vercel', tone: 'violet' },
    ],
    modulos: [
      'KPIs consolidados',
      '4 conectores JSON',
      'Formateo y escape seguro',
      'Verificador de URLs',
      'Blueprint técnico',
    ],
    stack: ['JavaScript', 'Google Apps Script', 'Google Sheets', 'HTML/CSS', 'Vercel'],
    hechosVerificados: [
      'Arquitectura descentralizada documentada en docs/BLUEPRINT.md.',
      'Frontend estático, sin paso de compilación.',
      'Código abierto disponible en GitHub.',
    ],
    githubUrl: 'https://github.com/AlanSanchez-379/DashboardGerenciaOperaciones',
  },
  {
    id: 'pwa-veo',
    repoName: 'PwaVeo',
    titulo: 'Veo Web — Tienda en línea',
    subtitulo: 'Tienda en línea con inventario y panel de ventas',
    categoria: 'PWAs y E-commerce',
    visibilidad: 'publico',
    estado: 'Repositorio público',
    periodo: 'Dic 2025',
    rol: 'Desarrollador full-stack',
    accent: 'blue',
    capturas: [
      { src: '/capturas/veo-web/inicio.webp', titulo: 'Portada de la tienda' },
      { src: '/capturas/veo-web/catalogo.webp', titulo: 'Catálogo de la tienda' },
      { src: '/capturas/veo-web/producto.webp', titulo: 'Producto con color, talla y cantidad' },
      { src: '/capturas/veo-web/panel.webp', titulo: 'Panel con ventas de la semana y pedidos recientes' },
      { src: '/capturas/veo-web/inventario.webp', titulo: 'Inventario de insumos con alerta de stock bajo' },
      { src: '/capturas/veo-web/movil-producto.webp', titulo: 'Producto en el celular', movil: true },
      { src: '/capturas/veo-web/movil-catalogo.webp', titulo: 'Catálogo en el celular', movil: true },
    ],
    notaCapturas: 'Pantallas reales con datos ficticios',
    equipo: 'Proyecto universitario. La planeación inicial se hizo en equipo en el repositorio Veo.',
    paraQuien:
      'Negocio comercial (empresa Veo) que requería tanto tienda en línea para clientes como control administrativo de inventario, reseñas y ventas.',
    problema:
      'Un negocio que vende en línea necesita ver ventas, pedidos e inventario juntos, sin una herramienta para cada cosa.',
    comoSeResolvio:
      'Una tienda donde el cliente elige color y talla y hace su pedido, y un panel donde el negocio ve sus ventas, pedidos e insumos por agotarse.',
    comoEstaHecho:
      'Construí una arquitectura separada con frontend en Angular y backend en Flask con 11 archivos de rutas dedicados por dominio y pruebas de conexión a TiDB.',
    solucionPasos: [
      'API modularizada en rutas: autenticación, catálogo, carrito, checkout, clientes, órdenes, productos, reseñas, ventas, stock y dashboard.',
      'Frontend SPA/PWA en Angular con estructura estándar de servicios y componentes.',
      'Scripts SQL y soporte de certificados para conexión segura con base de datos TiDB.',
    ],
    arquitectura: [
      { label: 'Frontend Angular', sublabel: 'SPA / PWA', tone: 'rose' },
      { label: 'API Flask', sublabel: '11 módulos de rutas', tone: 'blue' },
      { label: 'Base de datos', sublabel: 'TiDB / SQL + TLS', tone: 'emerald' },
    ],
    modulos: [
      'Auth y clientes',
      'Catálogo y productos',
      'Carrito y checkout',
      'Órdenes y stock',
      'Reseñas',
      'Dashboard de ventas',
    ],
    stack: ['Angular', 'TypeScript', 'Python', 'Flask', 'TiDB / SQL'],
    hechosVerificados: [
      '11 módulos de rutas verificados en back/routes/ (auth, cart, catalog, checkout, customer, dashboard, orders, product, review, sales, stock).',
      'Frontend Angular separado en front/.',
    ],
    githubUrl: 'https://github.com/AlanSanchez-379/PwaVeo',
  },
  {
    id: 'veo-flutter',
    repoName: 'veoFlutter',
    titulo: 'Veo Flutter — App de la tienda',
    subtitulo: 'La tienda Veo como app para el celular',
    categoria: 'PWAs y E-commerce',
    visibilidad: 'publico',
    estado: 'Repositorio público',
    periodo: 'Ene 2026',
    rol: 'Desarrollador móvil y backend',
    accent: 'blue',
    capturas: [
      { src: '/capturas/veo-flutter/galeria.webp', titulo: 'Galería de productos' },
      { src: '/capturas/veo-flutter/pedidos.webp', titulo: 'Pedido con productos, envío y dirección' },
      { src: '/capturas/veo-flutter/carrito.webp', titulo: 'Carrito lateral con total' },
      { src: '/capturas/veo-flutter/coleccion.webp', titulo: 'Presentación de la colección Iris' },
      { src: '/capturas/veo-flutter/movil-galeria.webp', titulo: 'Galería en el celular', movil: true },
      { src: '/capturas/veo-flutter/movil-producto.webp', titulo: 'Detalle del producto en el celular', movil: true },
      { src: '/capturas/veo-flutter/movil-pedido.webp', titulo: 'Seguimiento del pedido en el celular', movil: true },
    ],
    notaCapturas: 'Pantallas reales con datos ficticios',
    equipo: 'Proyecto universitario.',
    paraQuien:
      'Clientes de una tienda que prefieren explorar productos, hacer checkout y rastrear envíos desde una experiencia móvil nativa o instalable.',
    problema:
      'Desde el celular, el cliente quiere ver productos, comprar y saber cómo va su pedido sin dar tantas vueltas.',
    comoSeResolvio:
      'Una app que se instala en el celular, con galería, carrito y seguimiento del pedido.',
    comoEstaHecho:
      'Separé la aplicación en un frontend Flutter estructurado por models, providers, services, screens y widgets, y un backend independiente en Flask.',
    solucionPasos: [
      'Modelos tipados en Dart: product, user, item_checkout, pedido y envio.',
      'Gestión de estado mediante providers y comunicación desacoplada en services.',
      'Backend REST en Flask listo para servir catálogo, pedidos y seguimiento.',
    ],
    arquitectura: [
      { label: 'App Flutter', sublabel: 'Screens + Providers', tone: 'cyan' },
      { label: 'Servicios HTTP', sublabel: 'Models Dart tipados', tone: 'blue' },
      { label: 'Flask Backend', sublabel: 'API REST', tone: 'emerald' },
    ],
    modulos: [
      'Catálogo de productos',
      'Checkout',
      'Pedidos',
      'Seguimiento de envíos',
      'Usuarios',
    ],
    stack: ['Flutter', 'Dart', 'Python', 'Flask', 'PWA'],
    hechosVerificados: [
      'Estructura modular verificada en flutter_frontend/lib y flask_backend/app.',
      'Evolución móvil del ecosistema e-commerce Veo.',
    ],
    githubUrl: 'https://github.com/AlanSanchez-379/veoFlutter',
  },
];

export const REPOS_ARCHIVO: RepoArchiveItem[] = [
  {
    name: 'AngularSegundo03',
    descripcion: 'Prácticas y componentes intermedios en Angular con TypeScript.',
    lenguaje: 'TypeScript',
    tipo: 'Académico / Práctica',
    actualizado: 'Nov 2025',
    url: 'https://github.com/AlanSanchez-379/AngularSegundo03',
  },
  {
    name: 'api_flask03',
    descripcion: 'Fundamentos de APIs REST con Flask y Python (bases_flask + src/).',
    lenguaje: 'Python',
    tipo: 'Académico / Práctica',
    actualizado: 'Nov 2025',
    url: 'https://github.com/AlanSanchez-379/api_flask03',
  },
  {
    name: 'Veo',
    descripcion: 'Repositorio inicial de coordinación del equipo para el ecommerce Veo.',
    lenguaje: 'Docs',
    tipo: 'Colaboración inicial',
    actualizado: 'Nov 2025',
    url: 'https://github.com/AlanSanchez-379/Veo',
  },
  {
    name: 'SanValentin',
    descripcion: 'Gráfico creativo en Python utilizando Matplotlib.',
    lenguaje: 'Python',
    tipo: 'Experimento',
    actualizado: 'Feb 2026',
    url: 'https://github.com/AlanSanchez-379/SanValentin',
  },
  {
    name: 'basesAngular',
    descripcion: 'Bases de Angular para la materia IEVN1003.',
    lenguaje: 'TypeScript',
    tipo: 'Académico',
    actualizado: 'Oct 2025',
    url: 'https://github.com/AlanSanchez-379/basesAngular',
  },
  {
    name: 'basesAngular03',
    descripcion: 'Espacio de ejercicios base de Angular.',
    lenguaje: 'TypeScript',
    tipo: 'Académico',
    actualizado: 'Sep 2025',
    url: 'https://github.com/AlanSanchez-379/basesAngular03',
  },
  {
    name: 'intro-ts-ievn1003',
    descripcion: 'Introducción a TypeScript y tipado estático (IEVN1003).',
    lenguaje: 'TypeScript',
    tipo: 'Académico',
    actualizado: 'Sep 2025',
    url: 'https://github.com/AlanSanchez-379/intro-ts-ievn1003',
  },
  {
    name: 'intro-git',
    descripcion: 'Primer repositorio y práctica inicial de commits con Git.',
    lenguaje: 'HTML',
    tipo: 'Académico',
    actualizado: 'Sep 2025',
    url: 'https://github.com/AlanSanchez-379/intro-git',
  },
];
