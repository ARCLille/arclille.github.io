/**
 * ────────────────────────────────────────────────────────────
 *  SCHÉMAS DU CONTENU
 *  Chaque collection décrit les champs attendus. Si un fichier
 *  de contenu est incomplet ou mal écrit, `npm run build`
 *  s'arrête et indique précisément le fichier et le champ fautif.
 * ────────────────────────────────────────────────────────────
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { site } from './config/site';

const poleKeys = site.poles.map((p) => p.key) as [string, ...string[]];

/** Texte écrit dans les deux langues :  role: { fr: Président, en: President } */
const tr = z.object({ fr: z.string(), en: z.string() });

/** Actualités : un fichier .md par article, dans src/content/news/fr/
 *  et sa traduction sous le MÊME nom dans src/content/news/en/
 *  (les fichiers commençant par _ sont ignorés, ex. _modele.md) */
const news = defineCollection({
  loader: glob({ pattern: '{fr,en}/**/[^_]*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(200, 'Le résumé doit faire moins de 200 caractères'),
      date: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

/** Robots : un fichier .md par robot / saison, dans src/content/robots/fr/
 *  et sa traduction sous le même nom dans src/content/robots/en/ */
const robots = defineCollection({
  loader: glob({ pattern: '{fr,en}/**/[^_]*.md', base: './src/content/robots' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      season: z.string(),
      competition: z.string(),
      // Toujours en français, même dans la version anglaise (traduit à l'affichage)
      status: z.enum(['En conception', 'En fabrication', 'En compétition', 'Archivé']),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      photos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      // id (facultatif) : relie une ligne au plan coté de l'accueil, identique
      // dans les deux langues (height, size, drive, brain, sensors, actuators)
      specs: z.array(z.object({ id: z.string().optional(), label: z.string(), value: z.string() })).default([]),
      results: z.array(z.string()).default([]),
      current: z.boolean().default(false),
    }),
});

/** Équipe : src/content/team/membres.yaml */
const team = defineCollection({
  loader: file('./src/content/team/membres.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: tr,
      pole: z.enum(poleKeys),
      photo: image().optional(),
      linkedin: z.url().optional(),
    }),
});

/** Sponsors actuels : src/content/sponsors/sponsors.yaml */
const sponsors = defineCollection({
  loader: file('./src/content/sponsors/sponsors.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tier: z.enum(['or', 'argent', 'bronze', 'soutien']),
      logo: image(),
      url: z.url().optional(),
    }),
});

/** Offres de partenariat : src/content/sponsors/offres.yaml */
const offers = defineCollection({
  loader: file('./src/content/sponsors/offres.yaml'),
  schema: z.object({
    name: tr,
    amount: tr,
    order: z.number(),
    featured: z.boolean().default(false),
    perks: z.object({ fr: z.array(z.string()), en: z.array(z.string()) }),
  }),
});

/** Galerie : src/content/gallery/galerie.yaml */
const gallery = defineCollection({
  loader: file('./src/content/gallery/galerie.yaml'),
  schema: ({ image }) =>
    z.object({
      image: image(),
      alt: tr,
      caption: tr.optional(),
      album: tr.default({ fr: 'Divers', en: 'Misc' }),
    }),
});

export const collections = { news, robots, team, sponsors, offers, gallery };
