// @ts-check
import { defineConfig } from 'astro/config';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// ─────────────────────────────────────────────────────────────
//  À ADAPTER au moment du déploiement sur le serveur de l'école :
//  - SITE : l'URL publique du site (sert aux liens de partage / SEO)
//  - BASE : le sous-dossier si le site n'est pas à la racine du domaine,
//           ex. '/arcl'  pour https://serveur.centralelille.fr/arcl/
//  On peut aussi les passer en variables d'environnement :
//    SITE_URL=https://... BASE_PATH=/arcl npm run build
// ─────────────────────────────────────────────────────────────
const SITE = process.env.SITE_URL ?? 'https://arcl.centralelille.fr';
const BASE = process.env.BASE_PATH ?? '/';

/**
 * Si le site est publié dans un sous-dossier, préfixe les liens internes
 * écrits à la main dans les articles Markdown (ex. [contact](/contact)).
 * Les liens générés par les composants passent déjà par url() et sont ignorés.
 */
function baseForMarkdownLinks() {
  const prefix = BASE.replace(/\/$/, '');
  return {
    name: 'arcl:base-links',
    hooks: {
      /** @param {{ dir: URL }} opts */
      'astro:build:done': async ({ dir }) => {
        if (!prefix) return;
        const re = new RegExp(`href="/(?!/|${prefix.slice(1)}(?:/|"))`, 'g');
        /** @param {string} d */
        const walk = async (d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (p.endsWith('.html')) {
              const html = await readFile(p, 'utf8');
              await writeFile(p, html.replace(re, `href="${prefix}/`));
            }
          }
        };
        await walk(fileURLToPath(dir));
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [baseForMarkdownLinks()],
});
