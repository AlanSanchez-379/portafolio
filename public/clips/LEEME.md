# Carpeta de clips reales (`public/clips/`)

Aquí puedes soltar grabaciones cortas en `.mp4` (8–15 segundos, sin audio, idealmente < 5 MB) cuando grabes pantallas reales de tus sistemas con **OBS** o la grabadora de Windows (`Win + Alt + R`).

Para mostrar un clip real en una tarjeta, abre `src/data/proyectos.ts` y agrega el campo `clipUrl` al proyecto:

```ts
clipUrl: '/clips/dashboard-bi.mp4',
```

Mientras no tenga `clipUrl`, el portafolio muestra automáticamente una **vista previa animada interactiva** en cada tarjeta.

## Optimizar un clip pesado con FFmpeg (si tienes instalado FFmpeg)

```powershell
ffmpeg -i entrada.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 26 -preset fast -movflags +faststart public/clips/salida.mp4
```
