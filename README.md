# Portafolio y CV Interactivo — Alan Sánchez

Portafolio visual tipo CV construido con **React + Vite + Tailwind CSS + Framer Motion**, diseñado para mostrar todos los sistemas de **Alan Eduardo Contreras Sánchez** (`AlanSanchez-379`) con:

- **Capturas reales** de cada sistema con datos ficticios (`public/capturas/`), y soporte para clips en `public/clips/*.mp4`.
- **Liga directa por caso**: `/?caso=liftcore`, para mandarla en una postulación.
- **Capturas confidenciales** en `privado/` (fuera de Git): solo se ven con `npm run dev`, para enseñarlas en una entrevista.
- **Fichas orientadas a reclutadores**: *Para quién es*, *Qué se resolvió* y *Cómo se resolvió* en cada tarjeta y en el modal interactivo de caso de estudio.
- **Diagrama de arquitectura animado** por proyecto.
- **Conexión en vivo con la API pública de GitHub** (con respaldo local si no hay conexión).
- **CV imprimible / exportable a PDF** en formato limpio ATS-friendly con un clic.
- **Modo oscuro y claro**.
- **Animado en escritorio y celular**: cada sistema es una escena con su color (`src/data/temas.ts`) y todo se queda quieto si el equipo pide movimiento reducido.

## Correr en local

```powershell
npm install
npm run dev
```

Abre la URL local que muestre Vite (normalmente `http://localhost:5173`).

## Compilar para producción

```powershell
npm run build
npm run preview
```

## Cómo actualizar proyectos o agregar videos reales

1. Edita `src/data/proyectos.ts` (proyectos principales y repositorios de archivo).
2. Edita `src/data/perfil.ts` (datos de contacto, experiencia y stack).
3. Si grabas clips `.mp4`, guárdalos en `public/clips/` y agrega `clipUrl: '/clips/mi-video.mp4'` en el proyecto correspondiente.

## Publicar gratis en Vercel (1 minuto)

1. Crea un repo en GitHub (ej. `portafolio-cv`) y sube esta carpeta.
2. En [vercel.com](https://vercel.com), haz clic en **Add New Project**, elige el repo y presiona **Deploy**.
3. Vite se detecta automáticamente y tendrás una URL pública lista para pegar en tu CV y postulaciones.
