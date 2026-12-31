# Nexocv

Generador de CV web, público y sin registro: [nexocv.app](https://nexocv.app)

[![Editor de Nexocv con la vista previa del PDF](docs/screenshot.png)](https://nexocv.app)

- Editor con vista previa en vivo (es el mismo PDF que se descarga).
- 2 plantillas: **Harvard**, optimizada para ATS, y **Moderno Azul**, con foto.
- Descarga en PDF.
- El borrador se autoguarda en el navegador y se pueden archivar hasta 10 copias. El CV no se envía a ningún servidor.
- Contador global de CVs descargados (guarda solo un número).

Hay una sola ruta, `/`. Cualquier otra URL redirige ahí.

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, MUI (iconos) |
| PDF | `@react-pdf/renderer` (generación), `pdfjs-dist` (vista previa) |
| Backend | Supabase, solo para el contador |
| Deploy | Cloudflare Workers (static assets) vía GitHub Actions |

## Estructura

```
frontend/src/
  App.tsx        # la única ruta
  pages/         # CVBuilder
  components/    # CVGenerator (editor y preview), CVTemplates (PDF)
  hooks/         # useCVPdf (genera el PDF), useCVStorage (localStorage)
  services/      # cvStats (contador), pdf (pdf.js), supabase
  data/          # CV vacío y de ejemplo
  types/, utils/
```

## Puesta en marcha

Requisitos: Node 22.22.2 o superior.

```bash
cd frontend
npm install
npm run dev
```

El generador funciona sin configurar nada. Para ver el contador, copiá `.env.example` a `.env.local` y completá:

```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

El contador usa la tabla `cv_stats` (fila `id = 1`, columna `total`) y la función `increment_cv_count`. El SQL todavía no está versionado en el repo.

Scripts: `dev`, `build`, `preview`, `type-check`, `lint`, `test`, `test:run`, `test:coverage`.

## Deploy

Cada push a `main` corre el CI (tipos, lint, tests, build y búsqueda de secretos). Si pasa, se despliega a Cloudflare, se comprueba que `nexocv.app` responda y, si no, se hace rollback.

## Código sin publicar

El analizador ATS, el historial de postulaciones, el login y los pagos siguen en el repo pero no entran en el build. Su punto de entrada es `frontend/src/AppFull.tsx`. Para reactivarlos, importarlo en `main.tsx` en lugar de `App` y volver a poner `<AccountMenu />` en el header de `CVGenerator/CVBuilder.tsx`. Necesitan además su backend en Supabase (Auth, tablas y Edge Functions), que no está en este repo.

## Licencia

© 2026 Hernán Gutiérrez. Todos los derechos reservados.

El código es público como parte de mi portfolio. No se concede licencia para usarlo, modificarlo ni distribuirlo sin permiso por escrito, más allá de lo que permiten los [términos de GitHub](https://docs.github.com/es/site-policy/github-terms/github-terms-of-service) (verlo y hacer fork dentro de la plataforma).
