# Guía de contribución

Gracias por interesarte en contribuir a **Nexocv**. Sé respetuoso con todos; no se toleran conductas discriminatorias.

## Bugs e ideas

Buscá primero en Issues. Si no está, abrí uno con la descripción, los pasos para reproducirlo (si es un bug), lo que esperabas y tu navegador.

## Pull requests

1. Creá una rama desde `main`.
2. Instalá y levantá el proyecto como indica el [README](README.md).
3. Antes de abrir el PR, desde `frontend/`:

```bash
npm run type-check
npm run lint
npm run test:run
npm run build
```

4. Commits con prefijo `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `perf:` o `test:`.
5. Abrí el PR contra `main` con la descripción del cambio y capturas si toca la interfaz. Lo que se mergea en `main` va directo a producción.

## Estándares

- TypeScript con tipos explícitos, sin `any`.
- Componentes funcionales con hooks.
- El CV es del usuario: no enviar su contenido a ningún servidor.
- No commitear secretos. Las variables `VITE_*` quedan visibles en el navegador.
- Si cambia el setup o lo que está publicado, actualizá el README.

## Contacto

hernangut96@gmail.com
