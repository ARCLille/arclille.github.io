/**
 * Pages générées pour chaque langue (utilisées par les fichiers de src/pages/
 * et src/pages/en/, qui ne contiennent rien d'autre qu'un appel à ces fonctions).
 */
import { getCollection } from 'astro:content';
import type { PaginateFunction } from 'astro';
import { inLang, slugOf, type Lang } from './index';

/** Une page par robot : /robot/arcl-01 et /en/robot/arcl-01 */
export async function robotPaths(lang: Lang) {
  const robots = await getCollection('robots', inLang(lang));
  return robots.map((robot) => ({ params: { slug: slugOf(robot.id) }, props: { robot } }));
}

/** Une page par article publié */
export async function newsPaths(lang: Lang) {
  const posts = await getCollection('news', (e) => inLang(lang)(e) && !e.data.draft);
  return posts.map((post) => ({ params: { slug: slugOf(post.id) }, props: { post } }));
}

/** Liste des articles, 9 par page : /actualites, /actualites/2… */
export async function newsIndexPaths(lang: Lang, paginate: PaginateFunction) {
  const posts = (await getCollection('news', (e) => inLang(lang)(e) && !e.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  return paginate(posts, { pageSize: 9 });
}
