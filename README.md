# nookmesh.com

Web de [NookMesh](https://github.com/sercontri/nookmesh) hecha con Docusaurus 3 y publicada en GitHub Pages en https://www.nookmesh.com (nookmesh.com redirige a www; DNS en Squarespace). El dominio se configura en *Settings → Pages* del repo; los archivos `CNAME` lo repiten.

- **Portada**: `src/pages/index.js` (estructura) y `src/data/content.js` (textos en español e inglés).
- **Estilos**: `src/css/custom.css` (identidad visual NookMesh v1.0) y `src/pages/index.module.css` (portada).
- **Documentación**: no se edita aquí. Se copia del repo `nookmesh` (carpeta `docs/` y `CHANGELOG`) con `npm run sync-docs`:
  - `archivo.es.md` → `docs/` (español, idioma por defecto)
  - `archivo.md` → `i18n/en/docusaurus-plugin-content-docs/current/` (inglés)
- **Recursos de marca**: `static/img` y `static/fonts`, copiados de la carpeta «Identidad Visual Coorporativa».

## Trabajar en local

```bash
npm install
npm start           # español, http://localhost:3000
npm run start:en    # inglés
npm run build && npm run serve   # comprobar la web final con los dos idiomas
```

Por defecto la documentación se lee de la carpeta hermana `../nookmesh github`. Para usar otra ruta: `NOOKMESH_REPO=/ruta/a/nookmesh npm start`.

En iCloud, `node_modules` es un enlace a `node_modules.nosync` para que no se sincronice.

## Publicación

Cada push a `main` compila y publica con GitHub Actions (`.github/workflows/deploy.yml`), descargando la documentación de la rama `main` de `sercontri/nookmesh`. También se puede lanzar a mano desde la pestaña *Actions*.
