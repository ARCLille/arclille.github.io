/**
 * ────────────────────────────────────────────────────────────
 *  LANGUES DU SITE (français / anglais)
 *  - Le français est à la racine :      /robot, /actualites…
 *  - L'anglais est sous /en/ :          /en/robot, /en/news…
 *  La langue d'une page se déduit de son adresse : aucun réglage
 *  à faire dans les pages, il suffit d'utiliser link() et t().
 * ────────────────────────────────────────────────────────────
 */
import { url } from '../lib/url';

export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

/** Texte écrit dans les deux langues, ex. { fr: 'Équipe', en: 'Team' } */
export type Tr<T = string> = { fr: T; en: T };
export const tr = <T>(value: Tr<T>, lang: Lang): T => value[lang];

/** Adresse de chaque page dans chaque langue */
export const routes = {
  home: { fr: '/', en: '/en/' },
  robot: { fr: '/robot', en: '/en/robot' },
  news: { fr: '/actualites', en: '/en/news' },
  team: { fr: '/equipe', en: '/en/team' },
  gallery: { fr: '/galerie', en: '/en/gallery' },
  sponsors: { fr: '/sponsors', en: '/en/sponsors' },
  contact: { fr: '/contact', en: '/en/contact' },
} as const;
export type RouteKey = keyof typeof routes;

const basePath = () => import.meta.env.BASE_URL.replace(/\/$/, '');
const pathOf = (u: URL) => u.pathname.slice(basePath().length) || '/';

/** Langue de la page courante :  const lang = getLang(Astro.url) */
export function getLang(u: URL): Lang {
  return /^\/en(\/|$)/.test(pathOf(u)) ? 'en' : 'fr';
}

/** Lien interne localisé :  link('news', lang)  ou  link('news', lang, slug) */
export function link(key: RouteKey, lang: Lang, rest = ''): string {
  const p = routes[key][lang].replace(/\/$/, '');
  return url(rest ? `${p}/${rest}` : p || '/');
}

/** La même page dans une autre langue (sélecteur FR / EN, balises hreflang) */
export function alternate(u: URL, to: Lang): string {
  const from = getLang(u);
  const p = pathOf(u).replace(/\/$/, '') || '/';
  if (p === '/404') return link('home', to); // page d'erreur : renvoyer vers l'accueil
  if (from === to) return url(p);
  const candidates = Object.values(routes)
    .map((r) => ({ from: r[from].replace(/\/$/, ''), to: r[to].replace(/\/$/, '') }))
    .filter((r) => r.from && r.from !== '/en')
    .sort((a, b) => b.from.length - a.from.length);
  for (const r of candidates) {
    if (p === r.from || p.startsWith(r.from + '/')) return url(r.to + p.slice(r.from.length));
  }
  return link('home', to);
}

/* ── Contenus Markdown rangés par langue : news/fr/…, news/en/… ── */

/** Filtre de collection :  getCollection('news', inLang(lang)) */
export const inLang = (lang: Lang) => (entry: { id: string }) => entry.id.startsWith(`${lang}/`);
/** Identifiant sans le dossier de langue : 'fr/arcl-01' → 'arcl-01' */
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export { t } from './ui';
