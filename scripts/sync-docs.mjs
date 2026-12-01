// Copia la documentación del repo nookmesh a la web.
// Fuente única: <repo nookmesh>/docs (pares archivo.es.md / archivo.md) y CHANGELOG.
//   español (idioma por defecto) -> docs/
//   inglés                        -> i18n/en/docusaurus-plugin-content-docs/current/
// Ruta del repo: variable NOOKMESH_REPO o, por defecto, la carpeta hermana «nookmesh github».
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(root, process.env.NOOKMESH_REPO || '../nookmesh github');
const src = path.join(repo, 'docs');
const GITHUB = 'https://github.com/sercontri/nookmesh/blob/main';

if (!fs.existsSync(src)) {
  console.error(`[sync-docs] No encuentro la documentación en ${src}`);
  console.error('[sync-docs] Indica la ruta del repo con NOOKMESH_REPO=/ruta/a/nookmesh');
  process.exit(1);
}

const out = {
  es: path.join(root, 'docs'),
  en: path.join(root, 'i18n/en/docusaurus-plugin-content-docs/current'),
};
for (const dir of Object.values(out)) {
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
}

function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

function transform(text, lang) {
  let t = text
    // Quita la línea de cambio de idioma (la web tiene su propio selector).
    .replace(/^(🇬🇧|🇪🇸)\s*\[[^\]]*\]\([^)]*\)\s*\n+/m, '');
  if (lang === 'es') {
    t = t
      .replace(/\.es\.md(#[^)\s]*)?\)/g, '.md$1)')
      // Corrige la imagen de arquitectura que en el repo apunta a un archivo inexistente.
      .replace(/architecture-overview\.png/g, 'architecture-overview.es.png');
  }
  t = t
    .replace(/\]\(INDEX\.md(#[^)\s]*)?\)/g, '](index.md$1)')
    .replace(/\]\(\.\.\/INDEX\.md(#[^)\s]*)?\)/g, '](../index.md$1)')
    // Enlaces a archivos fuera de docs/ -> GitHub.
    .replace(/\]\((?:\.\.\/)+((?:README|CHANGELOG|LICENSE|SECURITY)[^)\s]*)\)/g, `](${GITHUB}/$1)`);
  return t;
}

let count = 0;
for (const file of walk(src)) {
  const rel = path.relative(src, file);
  if (rel.endsWith('.DS_Store')) continue;
  if (!rel.endsWith('.md')) {
    // Recursos (imágenes, overlay de Guru Maps): a los dos idiomas.
    for (const dir of Object.values(out)) {
      fs.mkdirSync(path.dirname(path.join(dir, rel)), {recursive: true});
      fs.copyFileSync(file, path.join(dir, rel));
    }
    continue;
  }
  const lang = rel.endsWith('.es.md') ? 'es' : 'en';
  let target = lang === 'es' ? rel.replace(/\.es\.md$/, '.md') : rel;
  if (path.basename(target) === 'INDEX.md') target = path.join(path.dirname(target), 'index.md');
  const dest = path.join(out[lang], target);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.writeFileSync(dest, transform(fs.readFileSync(file, 'utf8'), lang));
  count++;
}

// Changelog como página más de la documentación.
for (const [lang, name] of [['es', 'CHANGELOG.es.md'], ['en', 'CHANGELOG.md']]) {
  const p = path.join(repo, name);
  if (fs.existsSync(p)) {
    fs.writeFileSync(path.join(out[lang], 'changelog.md'), transform(fs.readFileSync(p, 'utf8'), lang));
    count++;
  }
}

// Versión actual (primer «## [x.y.z]» del CHANGELOG) para mostrarla en la portada.
const changelog = fs.existsSync(path.join(repo, 'CHANGELOG.md')) ? fs.readFileSync(path.join(repo, 'CHANGELOG.md'), 'utf8') : '';
const version = (changelog.match(/^##\s*\[(\d+\.\d+\.\d+)\]/m) || [])[1] || null;
fs.mkdirSync(path.join(root, 'src/generated'), {recursive: true});
fs.writeFileSync(path.join(root, 'src/generated/meta.json'), JSON.stringify({version}, null, 2) + '\n');

console.log(`[sync-docs] versión ${version ?? 'desconocida'}`);
console.log(`[sync-docs] ${count} páginas copiadas desde ${path.relative(root, repo) || repo}`);
