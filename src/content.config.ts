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

/** Actualités : un fichier .md par article dans src/content/news/
 *  (les fichiers commençant par _ sont ignorés, ex. _modele.md) */
const news = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/news' }),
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

/** Robots : un fichier .md par robot / saison dans src/content/robots/ */
const robots = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/robots' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      season: z.string(),
      competition: z.string(),
      status: z.enum(['En conception', 'En fabrication', 'En compétition', 'Archivé']),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      photos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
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
      role: z.string(),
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
    name: z.string(),
    amount: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    perks: z.array(z.string()),
  }),
});

/** Galerie : src/content/gallery/galerie.yaml */
const gallery = defineCollection({
  loader: file('./src/content/gallery/galerie.yaml'),
  schema: ({ image }) =>
    z.object({
      image: image(),
      alt: z.string(),
      caption: z.string().optional(),
      album: z.string().default('Divers'),
    }),
});

export const collections = { news, robots, team, sponsors, offers, gallery };
