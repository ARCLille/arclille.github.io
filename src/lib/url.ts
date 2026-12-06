/**
 * Construit un lien interne qui fonctionne même si le site est
 * publié dans un sous-dossier (voir BASE dans astro.config.mjs).
 * Toujours l'utiliser pour les liens internes :  href={url('/robot')}
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}/${path.replace(/^\//, '')}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

/**
 * Renvoie un comparateur qui respecte l'ordre des `id` tel qu'écrit
 * dans un fichier YAML (Astro trie sinon les entrées par identifiant).
 */
export function byFileOrder(rawYaml: string) {
  const ids = [...rawYaml.matchAll(/^- id:\s*["']?([^"'\s#]+)/gm)].map((m) => m[1]);
  return (a: { id: string }, b: { id: string }) => ids.indexOf(a.id) - ids.indexOf(b.id);
}
