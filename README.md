# Site de l'ARCL – Association Robotique Centrale Lille

Site vitrine statique de l'association : présentation du robot, de l'équipe, actualités, galerie et page partenaires.
Construit avec [Astro](https://astro.build) : on écrit du **Markdown** et des fichiers **YAML**, Astro génère du **HTML statique** dans `dist/`.

## Démarrer

Prérequis : Node.js 22 ou plus récent.

```bash
npm install        # une seule fois
npm run dev        # site de développement sur http://localhost:4321 (rechargement automatique)
npm run build      # génère le site final dans dist/
npm run preview    # prévisualise le contenu de dist/
npm run check      # vérifie le code et le contenu
```

## Où modifier quoi ?

| Je veux…                                   | Fichier à modifier                                  |
| ------------------------------------------ | --------------------------------------------------- |
| Changer l'e-mail, l'adresse, les réseaux, le menu, les chiffres clés | `src/config/site.ts`                    |
| Changer les couleurs                       | `src/styles/theme.css` (bloc `:root` en haut)       |
| Changer les polices                        | imports dans `src/layouts/BaseLayout.astro` + variables `--font-*` du thème |
| Changer le logo                            | `public/logo.svg` (en-tête), `public/logo-light.svg` (pied de page, version blanche), `public/favicon.png` + `public/apple-touch-icon.png` (icônes, générées à partir de la mascotte). Fichiers sources dans `brand/` |
| Écrire une actualité                       | `src/content/news/fr/` et sa traduction sous le même nom dans `src/content/news/en/` |
| Présenter un robot                         | `src/content/robots/fr/` et `src/content/robots/en/` (un fichier `.md` par robot) |
| Mettre à jour l'équipe                     | `src/content/team/membres.yaml`                     |
| Ajouter un sponsor                         | `src/content/sponsors/sponsors.yaml`                |
| Modifier la page « Devenir partenaire »    | textes dans `src/i18n/ui.ts` (bloc `sponsors`), adresse e-mail dans `src/config/site.ts` |
| Ajouter des photos à la galerie            | `src/content/gallery/galerie.yaml`                  |
| Modifier le plan du robot de l'accueil     | `src/components/RobotBlueprint.astro` (les annotations viennent de la fiche du robot marqué `current: true`) |
| Modifier un texte de l'interface (boutons, titres de pages…) | `src/i18n/ui.ts` (bloc `fr` et bloc `en`) |
| Modifier la mise en page d'une page        | `src/views/…` (une vue par page, partagée par le français et l'anglais) |

Toutes les **images** vont dans `src/assets/images/…`. Astro les compresse et les redimensionne automatiquement (WebP) : déposez-les en haute qualité sans vous soucier de leur poids.

## Site bilingue (français / anglais)

Le français est à la racine (`/robot`, `/actualites`…), l'anglais sous `/en/` (`/en/robot`, `/en/news`…).
Le sélecteur **FR | EN** de l'en-tête mène à la même page dans l'autre langue.

- **Textes de l'interface** : `src/i18n/ui.ts`, un bloc `fr` et un bloc `en` avec les mêmes clés.
- **Configuration et fichiers YAML** : chaque texte visible s'écrit dans les deux langues,
  par exemple `role: { fr: Trésorier, en: Treasurer }`.
- **Articles et robots** : un fichier par langue, **sous le même nom**, dans `fr/` et `en/`.
  Un article sans traduction n'apparaît simplement pas dans la version anglaise.

## Écrire une actualité

1. Copier `src/content/news/_modele.md` dans `src/content/news/fr/` et le renommer, par exemple `2027-05-coupe-de-france.md`.
   Le nom du fichier devient l'adresse : `/actualites/2027-05-coupe-de-france`.
   Pour la version anglaise, même nom de fichier dans `src/content/news/en/`.
2. Déposer l'image de couverture dans `src/assets/images/news/`.
3. Remplir l'en-tête (entre les `---`) :
   ```yaml
   title: "Nous sommes qualifiés !"
   description: "Résumé court affiché sur les cartes."
   date: 2027-05-12
   cover: ../../../assets/images/news/qualif.jpg
   coverAlt: "L'équipe autour du robot"
   tags: ["Compétition"]
   ```
4. Écrire l'article en Markdown sous l'en-tête.
5. Vérifier avec `npm run dev`, puis commit et push.

Pour garder un brouillon non publié, ajouter `draft: true`.

## Mettre à jour l'équipe

Dans `src/content/team/membres.yaml`, chaque membre est un bloc :

```yaml
- id: alice-martin            # identifiant unique, sans espace
  name: Alice Martin
  role: { fr: Responsable mécanique, en: Head of mechanics }
  pole: meca                  # bureau | meca | elec | info | com
  photo: ../../assets/images/team/alice.jpg   # optionnel (sinon, les initiales sont affichées)
  linkedin: https://www.linkedin.com/in/...   # optionnel
```

L'ordre du fichier est l'ordre d'affichage. Les pôles (nom et description) se règlent dans `src/config/site.ts`.

## Ajouter un sponsor

1. Déposer le logo dans `src/assets/images/sponsors/` (PNG transparent ou SVG de préférence).
2. Ajouter un bloc dans `src/content/sponsors/sponsors.yaml` :
   ```yaml
   - id: acme
     name: ACME Industries
     tier: or                  # or | argent | bronze | soutien
     logo: ../../assets/images/sponsors/acme.png
     url: https://acme.example
   ```

Le logo apparaît automatiquement sur l'accueil et sur la page Partenaires.

**Plaquette PDF** : déposer le fichier dans `public/` (ex. `public/plaquette-sponsoring.pdf`) puis indiquer `sponsorDeck: '/plaquette-sponsoring.pdf'` dans `src/config/site.ts`.

## En cas d'erreur

Si un champ obligatoire manque ou est mal écrit, `npm run build` s'arrête et indique **le fichier et le champ fautif**, par exemple :

```
[InvalidContentEntryDataError] news → mon-article data does not match collection schema.
  coverAlt: Required
```

Les schémas (les champs attendus) sont décrits dans `src/content.config.ts`.

## Déploiement sur le serveur de l'école

1. `npm run build` crée le dossier `dist/`, qui contient tout le site (HTML, CSS, images).
2. Copier **le contenu** de `dist/` dans le dossier web du serveur (SFTP, FileZilla…).

**Si le site est dans un sous-dossier** (ex. `https://serveur.centralelille.fr/arcl/`), construire avec :

```bash
SITE_URL=https://serveur.centralelille.fr BASE_PATH=/arcl npm run build
```

ou modifier `SITE` et `BASE` dans `astro.config.mjs`.

**Déploiement automatique** (si on dispose d'un accès SSH) :

```bash
DEPLOY_HOST=login@serveur DEPLOY_PATH=/chemin/vers/www npm run deploy
```

## Structure du projet

```
src/
├── config/site.ts        réglages globaux
├── content.config.ts     schémas du contenu (champs obligatoires)
├── content/              CONTENU : actualités, robots, équipe, sponsors, galerie
├── assets/images/        photos (optimisées automatiquement)
├── styles/theme.css      couleurs, typographie, styles communs
├── layouts/              gabarit commun (en-tête, pied de page, SEO)
├── components/           blocs réutilisables (cartes, galerie, logos…)
└── pages/                une page = un fichier (/sponsors → pages/sponsors.astro)
public/                   fichiers copiés tels quels (logo, favicon, PDF)
```

## Direction graphique

**Palette « Hal 9000 »** (définie dans `src/styles/theme.css`) :

| Couleur | Code | Usage |
| --- | --- | --- |
| Matchbook cover black | `#1A1B1B` | texte, fonds sombres |
| Smoke detector | `#363B42` | anthracite du logo, traits du plan |
| Koolly | `#697F9B` | bleu acier : détails, filets (pas pour du texte courant) |
| Ruby dead | `#E40800` | rouge du logo : boutons d'action, points d'annotation |
| Hellow 9000 | `#E6C415` | jaune : touches ponctuelles, jamais pour du texte |

La mascotte (`src/assets/images/brand/mascotte.png`) apparaît dans le bandeau partenaires de l'accueil et sur la page 404.

Le site suit l'esthétique d'une **planche de dessin technique** : papier clair, traits à l'encre, cotes, cartouche.
- Titres : *Archivo* élargi ; texte : *IBM Plex Sans* ; cotes et références : *IBM Plex Mono*.
- Une seule animation : le tracé du plan du robot sur l'accueil (désactivée si l'utilisateur a demandé à réduire les animations).
- À éviter pour garder la cohérence : les petits surtitres au-dessus des titres, les emojis en guise d'icônes (utiliser `src/components/Icon.astro`), les cartes ombrées en série et les animations répétées sur chaque section.

Le composant `RobotBlueprint.astro` est l'emplacement prévu pour une future animation 3D du robot.

## Bonnes pratiques

- Dans les composants, utiliser `url('/page')` (dans `src/lib/url.ts`) pour les liens internes : ils fonctionnent alors même dans un sous-dossier.
- Les noms de fichiers ne doivent contenir ni espaces ni accents : `coupe-de-france-2027.md`.
- Lancer `npm run check && npm run build` avant chaque push.
