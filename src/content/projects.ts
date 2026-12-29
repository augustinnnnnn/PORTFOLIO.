/**
 * ============================================================
 *  PROJETS — tes réalisations.
 * ============================================================
 *  Pour ajouter un projet : copie un bloc, change les valeurs,
 *  puis place ton image de couverture dans /public/images/projets/.
 *
 *  - `placeholder: true` affiche le badge « Exemple — à remplacer ».
 *    Passe-le à `false` (ou supprime-le) pour un vrai projet.
 *  - `layout` varie la composition dans la galerie :
 *      'wide' (large), 'tall' (vertical), 'square' (carré), 'offset' (décalé)
 *  - `link` est optionnel. Laisse-le vide si le projet n'est pas en ligne.
 *  - `process` : les étapes affichées dans le panneau détaillé.
 *  - `featured: true` : le projet phare, mis en vitrine avec son grand titre
 *    (`shortTitle`) et sa galerie (`gallery`, 3 à 6 images). Un seul à la fois.
 *  - Champs facultatifs du panneau détaillé : `role`, `duration`, `client`,
 *    `challenges` (difficultés → solutions), `improvements`, `learnings`,
 *    `images` (galerie complète affichée en bas du panneau).
 */

export type ProjectLayout = 'wide' | 'tall' | 'square' | 'offset'

export type Project = {
  id: string
  title: string
  /** Sous-titre court, ex. « Site vitrine », « Identité visuelle »… */
  category: string
  year: string
  cover: string
  coverSmall?: string
  coverAlt: string
  summary: string
  tags: string[]
  link?: { label: string; href: string }
  layout: ProjectLayout
  placeholder?: boolean
  featured?: boolean
  /** Titre court affiché en très grand dans la vitrine du projet phare. */
  shortTitle?: string
  /** Phrase d'accroche et note sous le grand titre de la vitrine. */
  showcase?: { claim: string; note: string }
  gallery?: { src: string; caption: string; video?: string }[]
  role?: string
  duration?: string
  client?: string
  context: string
  process: { title: string; text: string }[]
  challenges?: { problem: string; solution: string }[]
  result: string
  learnings?: string
  improvements?: string[]
  images?: { src: string; caption: string }[]
  /** Vidéo de démonstration (lecture muette, en boucle, quand elle est à l'écran). */
  video?: { src: string; poster: string; caption: string }
  /**
   * Sections visuelles du panneau détaillé, dans l'ordre.
   * layout : 'wide' (une image par ligne), 'grid' (2 colonnes, la 1re en large),
   *          'steps' (séquence numérotée), 'phones' (captures mobiles en cadres de téléphone).
   */
  sections?: { title: string; text?: string; layout: 'wide' | 'grid' | 'steps' | 'phones'; images: { src: string; caption: string }[] }[]
  /** Points techniques à valoriser, et le titre du bloc (par défaut « Technique & accessibilité »). */
  tech?: { title: string; text: string }[]
  techTitle?: string
  /** Chiffres clés. */
  stats?: { value: string; label: string }[]
  /** Liste de ce que j'ai appris (remplace `learnings` si présent). */
  learningsList?: string[]
  /** Mention affichée sous le titre (ex. projet fictif). */
  notice?: string
  /** Crédits affichés en bas du panneau. */
  credits?: string[]
}

const demoProcess = [
  { title: 'Comprendre', text: 'Décris ici le besoin, la cible et les contraintes du projet.' },
  { title: 'Concevoir', text: 'Présente tes recherches, moodboards, wireframes et maquettes.' },
  { title: 'Réaliser', text: 'Explique les choix techniques, les difficultés rencontrées et comment tu les as résolues.' },
]

export const projects: Project[] = [
  {
    id: 'uniqlo-elden-ring',
    title: 'UNIQLO × ELDEN RING',
    shortTitle: 'UNIQLO × ELDEN RING',
    category: 'Projet étudiant · Site e-commerce de campagne',
    year: '2026',
    cover: '/images/projets/uniqlo-elden-ring/01-hero.webp',
    coverSmall: '/images/projets/uniqlo-elden-ring/01-hero-sm.webp',
    coverAlt: 'Hero du site UNIQLO × ELDEN RING : titre « LifeWear, forgé dans l’Entre-terre » sur un paysage au crépuscule',
    summary:
      'Le site de campagne d’une collaboration fictive qui mêle le minimalisme d’UNIQLO (≈ 70 %) à l’atmosphère d’ELDEN RING (≈ 30 %) : 14 pièces rangées par région du jeu, présentées portées, avec fiche produit, choix de taille et panier fonctionnel.',
    tags: ['Figma', 'HTML / CSS / JS', 'Playwright', 'Python', 'Claude Code'],
    link: { label: 'Voir la maquette Figma', href: 'https://www.figma.com/design/4BhT3MkbBhEJ56e395PULI' },
    layout: 'wide',
    featured: true,
    notice: 'Projet étudiant fictif et non commercial : cette collaboration n’existe pas.',
    showcase: {
      claim: 'LifeWear, forgé dans l’Entre-terre.',
      note: 'On choisit une région du jeu, une lumière, une température — et la pièce suit.',
    },
    gallery: [
      { src: '/images/projets/uniqlo-elden-ring/01-hero.webp', caption: 'Démo du site, en mouvement', video: '/videos/uniqlo-elden-ring-demo.mp4' },
      { src: '/images/projets/uniqlo-elden-ring/03-region-mountaintops.webp', caption: 'Slider des régions — Mountaintops of the Giants' },
      { src: '/images/projets/uniqlo-elden-ring/04-region-caelid.webp', caption: 'Slider des régions — Caelid' },
      { src: '/images/projets/uniqlo-elden-ring/08-cartes-survol-dos.webp', caption: 'Cartes portées : face, puis dos au survol' },
      { src: '/images/projets/uniqlo-elden-ring/10-vestiaire.webp', caption: 'Le vestiaire : scroll horizontal épinglé' },
      { src: '/images/projets/uniqlo-elden-ring/16-fiche-produit.webp', caption: 'Fiche produit en tiroir' },
    ],
    role: 'Seul : direction artistique, UX/UI, maquettes Figma, intégration front-end',
    duration: 'Septembre → décembre 2026',
    client: 'BUT MMI · parcours Design d’expérience et d’interface',
    context:
      'Le brief : concevoir le site d’une collaboration entre une marque de mode et une licence de jeu vidéo, crédible comme une vraie campagne de marque. J’ai visé un équilibre de 70 % UNIQLO (clarté, espace, produit mis en avant) pour 30 % ELDEN RING (lumière dorée, brume, paysages), en évitant l’effet « site de jeu vidéo ». Idée directrice : traduire un monde, pas l’imprimer — partir des basiques LifeWear et n’y laisser entrer que ce qui survit au quotidien : une teinte, un signe, un récit au dos.',
    process: [
      { title: 'Analyse et références', text: 'Sites de campagne UNIQLO, collaborations mode × jeu vidéo, sites primés sur Awwwards ; choix de la structure et de l’équilibre entre les deux identités.' },
      { title: 'Maquettes Figma', text: 'Design system (couleurs en variables, typographies), hero et slider des régions.' },
      { title: 'Première intégration', text: 'Un site data-driven (toute la collection décrite dans un seul fichier de données) : slider, chapitres, fiche produit en tiroir, accessibilité.' },
      { title: 'Contenus réels', text: 'Photos de vraies collaborations sous licence, visuels des 4 régions, titre du hero en français (« l’Entre-terre », nom officiel).' },
      { title: 'Savoir renoncer', text: 'Une première version cachait 6 runes à collecter. Je l’ai retirée pour recentrer l’expérience sur la mode et la crédibilité commerciale.' },
      { title: 'Refonte « campagne pro »', text: 'Photos portées par mannequin, section Vestiaire, récit de la collab, partenaires, footer complet, animations au scroll.' },
      { title: 'E-commerce et vidéos', text: 'Panier complet (tailles, quantités, sous-total, commande simulée) ; le hero et chaque région passent en vidéo.' },
      { title: 'Synchronisation Figma', text: 'Maquettes desktop 1440 et mobile 390 identiques au site, avec 5 états d’interaction.' },
    ],
    result:
      'Un site responsive complet, du hero vidéo à la commande simulée, accompagné de sa maquette Figma desktop et mobile. Les vêtements sont présentés portés, comme sur un vrai site de mode, et tout le parcours d’achat fonctionne.',
    learningsList: [
      'Faire cohabiter deux identités de marque sans que l’une écrase l’autre : l’équilibre 70 / 30 a guidé chaque choix.',
      'Penser un parcours d’achat complet — fiche, tailles, panier, confirmation — avec tous ses états, pas seulement les écrans idéaux.',
      'Savoir renoncer à une idée, la gamification, quand elle dessert l’objectif.',
      'Animer un site de façon immersive sans nuire à la performance ni à l’accessibilité.',
      'Garder une maquette Figma et un site cohérents jusqu’au bout.',
    ],
    video: {
      src: '/videos/uniqlo-elden-ring-demo.mp4',
      poster: '/videos/uniqlo-elden-ring-demo-poster.webp',
      caption: 'Parcours complet du site, du hero au footer (vidéo accélérée).',
    },
    sections: [
      {
        title: 'De la maquette Figma au site',
        text: 'Avant d’écrire une ligne de code, j’ai construit le site dans Figma : un premier zoning pour poser la structure, puis des maquettes haute fidélité où les visuels sont d’abord réservés, enfin la version finale, desktop 1440 et mobile 390, tenue identique au site.',
        layout: 'steps',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/figma-01-zoning.webp', caption: 'Zoning : la structure des chapitres, images encore hachurées' },
          { src: '/images/projets/uniqlo-elden-ring/figma-02-maquette-slider.webp', caption: 'Maquette du slider : mise en page et typographie, visuels réservés' },
          { src: '/images/projets/uniqlo-elden-ring/figma-03-slider-final.webp', caption: 'Maquette finale : les pièces portées prennent place' },
          { src: '/images/projets/uniqlo-elden-ring/figma-04-hero.webp', caption: 'Hero en maquette, titre encore en anglais avant sa traduction en « l’Entre-terre »' },
        ],
      },
      {
        title: 'Le fichier Figma',
        text: 'Trois pages : design system et composants, desktop 1440, mobile 390, avec les états d’interaction du parcours d’achat.',
        layout: 'wide',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/figma-05-page-complete.webp', caption: 'La page desktop complète dans Figma, découpée en colonnes' },
          { src: '/images/projets/uniqlo-elden-ring/figma-06-zoning-mobile.webp', caption: 'Première idée mobile pendant le zoning : « Sur mobile, quatre ancres »' },
        ],
      },
      {
        title: 'Vue d’ensemble',
        text: 'Hero → slider des 4 régions → collection par chapitres → le vestiaire → la collab → les signatures → lettre d’information → footer.',
        layout: 'wide',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/planche-desktop.webp', caption: 'Planche récapitulative des écrans desktop' },
          { src: '/images/projets/uniqlo-elden-ring/02-prologue.webp', caption: 'Prologue : « Quatre terres. Quatorze pièces. Un monde traduit, pas imprimé. »' },
        ],
      },
      {
        title: 'Les quatre régions',
        text: 'Une région par slide, chacune avec sa vidéo, une ambiance animée en particules (neige, braises, spores, poussière d’or), sa palette, ses matières, son prix d’appel à 9,90 € et 3 pièces portées. Transition en volet, défilement automatique avec pause, swipe et clavier.',
        layout: 'grid',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/03-region-mountaintops.webp', caption: '01 · Mountaintops of the Giants — neige' },
          { src: '/images/projets/uniqlo-elden-ring/04-region-caelid.webp', caption: '02 · Caelid — braises' },
          { src: '/images/projets/uniqlo-elden-ring/05-region-liurnia.webp', caption: '03 · Liurnia of the Lakes — spores lumineuses' },
          { src: '/images/projets/uniqlo-elden-ring/06-region-altus.webp', caption: '04 · Altus Plateau — poussière d’or' },
        ],
      },
      {
        title: 'Présenter la mode',
        text: 'Quatre chapitres teintés aux couleurs de leur région. Les cartes montrent le vêtement porté de face, puis de dos au survol, avec les mesures du mannequin ; les photos studio se fondent dans la teinte de la région (blend mode). Le vestiaire fige la section et fait défiler les 9 looks à l’horizontale.',
        layout: 'grid',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/07-chapitre-look.webp', caption: 'Chapitre : la vidéo de la région et un look posé comme un tirage photo' },
          { src: '/images/projets/uniqlo-elden-ring/08-cartes-survol-dos.webp', caption: 'Cartes portées, survol = dos' },
          { src: '/images/projets/uniqlo-elden-ring/09-index-filtres.webp', caption: 'Index filtrable des 14 pièces' },
          { src: '/images/projets/uniqlo-elden-ring/10-vestiaire.webp', caption: 'Le vestiaire : scroll horizontal épinglé' },
        ],
      },
      {
        title: 'Le parcours d’achat',
        text: 'Tiroir latéral (feuille remontante sur mobile), taille obligatoire, confirmation animée, panier conservé au rechargement et commande simulée avec numéro fictif — aucun paiement demandé.',
        layout: 'steps',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/16-fiche-produit.webp', caption: 'Fiche produit' },
          { src: '/images/projets/uniqlo-elden-ring/17-ajout-panier.webp', caption: 'Ajout au panier' },
          { src: '/images/projets/uniqlo-elden-ring/18-panier.webp', caption: 'Panier' },
          { src: '/images/projets/uniqlo-elden-ring/19-commande.webp', caption: 'Commande simulée' },
        ],
      },
      {
        title: 'Responsive',
        text: 'Pensé de 1440 à 390 px, sans débordement horizontal : menu plein écran, slider au doigt, vestiaire en défilement tactile, fiche produit en feuille remontante.',
        layout: 'phones',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/21-mobile-hero.webp', caption: 'Hero' },
          { src: '/images/projets/uniqlo-elden-ring/22-mobile-slider.webp', caption: 'Slider' },
          { src: '/images/projets/uniqlo-elden-ring/23-mobile-cartes.webp', caption: 'Cartes' },
          { src: '/images/projets/uniqlo-elden-ring/24-mobile-vestiaire.webp', caption: 'Vestiaire' },
          { src: '/images/projets/uniqlo-elden-ring/25-mobile-menu.webp', caption: 'Menu' },
          { src: '/images/projets/uniqlo-elden-ring/26-mobile-fiche.webp', caption: 'Fiche produit' },
          { src: '/images/projets/uniqlo-elden-ring/27-mobile-panier.webp', caption: 'Panier' },
        ],
      },
      {
        title: 'Récit et marques',
        text: 'La collab racontée en 3 étapes reliées par un fil doré qui se dessine au scroll, puis l’écosystème du jeu : logos monochromes qui reprennent leur couleur au survol, avec la mention claire qu’il ne s’agit ni de partenaires ni de sponsors.',
        layout: 'grid',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/11-collab-recit.webp', caption: 'La collab : « Traduire un monde, pas l’imprimer »' },
          { src: '/images/projets/uniqlo-elden-ring/12-collab-parti-pris.webp', caption: 'Le parti pris : garder la coupe, déplacer le détail' },
          { src: '/images/projets/uniqlo-elden-ring/13-signatures-marques.webp', caption: 'Un univers, plusieurs signatures' },
        ],
      },
      {
        title: 'Navigation et détails',
        layout: 'grid',
        images: [
          { src: '/images/projets/uniqlo-elden-ring/20-mega-menu.webp', caption: 'Méga-menu organisé par région' },
          { src: '/images/projets/uniqlo-elden-ring/14-newsletter.webp', caption: 'Lettre d’information avec choix des régions (simulée)' },
          { src: '/images/projets/uniqlo-elden-ring/15-footer.webp', caption: 'Footer commercial complet' },
        ],
      },
    ],
    tech: [
      { title: 'Natif', text: 'HTML, CSS et JavaScript sans framework : 15 modules ES, 12 feuilles CSS, design tokens en variables CSS.' },
      { title: 'Data-driven', text: 'Régions, pièces, photos, tailles et vidéos décrites dans un seul fichier ; slider, chapitres, index, méga-menu, vestiaire et panier en sont générés.' },
      { title: 'Animations sans librairie', text: 'IntersectionObserver, canvas pour les particules, scroll horizontal épinglé, clip-path et transitions CSS.' },
      { title: 'Vidéos maîtrisées', text: 'Lues seulement à l’écran, mises en pause hors écran, jamais chargées si l’on réduit les animations ou économise ses données.' },
      { title: 'Accessibilité', text: 'prefers-reduced-motion partout, bouton pause (WCAG 2.2.2), clavier, <dialog> natifs avec retour du focus, contrastes vérifiés.' },
      { title: 'Qualité', text: 'Environ 80 vérifications automatisées avec Playwright : navigation, slider, panier, vidéos, formulaires, mobile, aucune erreur JavaScript.' },
      { title: 'Exports', text: 'Un script Python produit un dossier autonome, un HTML unique et une version figée pour l’import dans Figma.' },
    ],
    stats: [
      { value: '4', label: 'régions' },
      { value: '14', label: 'pièces' },
      { value: '9', label: 'looks portés' },
      { value: '5', label: 'vidéos' },
      { value: '2', label: 'maquettes Figma + 5 états' },
      { value: '≈ 3 800', label: 'lignes de code' },
    ],
    credits: [
      'Projet étudiant fictif et non commercial. La collaboration UNIQLO × ELDEN RING n’existe pas ; aucune des marques citées n’a commandé ni validé ce projet.',
      'ELDEN RING © Bandai Namco Entertainment Inc. / © FromSoftware, Inc. — visuels et vidéos des régions.',
      'Photos portées et produits : Celio × Elden Ring et TORCH TORCH × Elden Ring, réutilisées à titre d’illustration. Noms des pièces et prix : fictifs.',
      'Illustration d’origine du hero : Fantazyme. Logos : Wikimedia Commons (domaine public), marques de leurs détenteurs.',
    ],
  },
  {
    id: 'blois-go',
    title: 'Blois Go',
    shortTitle: 'Blois Go',
    category: 'BUT MMI · Application mobile & direction artistique',
    year: '2026',
    cover: '/images/projets/blois-go/cover.webp',
    coverSmall: '/images/projets/blois-go/cover-sm.webp',
    coverAlt: 'Planche de direction artistique de Blois Go : logo « bloisgo » en dégradé turquoise-azur, la mascotte Spot et l’écran d’accueil de l’application',
    summary:
      'Une webapp de jeu en réalité augmentée pour redécouvrir Blois et la collection Fluxus de la Fondation du Doute : on marche, on scanne 10 lieux, on révèle 10 œuvres. Direction artistique, mascotte et écrans conçus seul dans Figma.',
    tags: ['Figma', 'UX/UI', 'Application mobile', 'Direction artistique', 'Gamification'],
    link: { label: 'Voir la maquette Figma', href: 'https://www.figma.com/design/JoVMDC9nRNurXzBKZiKUqs/Blois-Go-%E2%80%94-Direction-artistique' },
    layout: 'wide',
    notice: 'Projet étudiant (SAÉ 501) : une proposition pour la Fondation du Doute, qui ne l’a ni commandée ni validée.',
    role: 'Seul : recherche, concept de jeu, direction artistique, mascotte, UX/UI des écrans',
    duration: 'BUT MMI 3e année, semestre 5 · 2026 · projet en cours',
    client: 'Fondation du Doute, Blois · sujet de SAÉ',
    context:
      'La SAÉ 501 demandait de concevoir un jeu en réalité alternée (ARG) pour la ville de Blois : 10 spots du dépliant « Parcours artistique dans la ville », chacun associé à une œuvre de la collection Fluxus de la Fondation du Doute, révélée en réalité augmentée dans une webapp avec une carte de l’expérience. Fluxus considérait l’art comme un jeu fait de règles simples : un sujet idéal pour la gamification.',
    process: [
      { title: 'La recherche', text: 'Le site et la collection en ligne de la Fondation du Doute, le mouvement Fluxus et son rapport au jeu, et des références de jeux et d’art en réalité augmentée (Pokémon GO, Ingress, Flash Invaders…).' },
      { title: 'Les 10 lieux', text: 'Choisis parmi les 28 spots du dépliant, puis documentés un par un : histoire du lieu et 5 mots-clés.' },
      { title: 'L’analyse des images', text: 'Pour chaque lieu, les propriétés plastiques de sa photo : cadrage, angle de vue, lignes de force, lumière, couleurs, matières, profondeur de champ et effet produit.' },
      { title: 'Une œuvre par lieu', text: 'Chaque œuvre est associée à un spot par un lien de sens ou visuel, avec une idée de mise en scène en réalité augmentée.' },
      { title: 'Le concept de jeu', text: 'Les pas font monter une jauge, chaque œuvre révélée rejoint la collection, les paliers du « Pass Fluxus » débloquent des récompenses et des défis se jouent en équipe.' },
      { title: 'La direction artistique', text: 'Couleurs, typographies, la mascotte Spot, les composants et le ton des notifications, réunis dans un document de DA sur Figma.' },
      { title: 'Les écrans', text: 'Le parcours complet dans Figma : accueil, compte, tutoriel, carte, fiche du spot, itinéraire, œuvre révélée, Pass Fluxus, boutique, équipe et profil.' },
      { title: 'La suite : la 3D', text: 'En cours : modéliser les œuvres en 3D avec Blender pour les afficher en réalité augmentée.' },
    ],
    result:
      'Une identité de jeu en plein air, lumineuse et ronde, à l’opposé de l’image austère d’un musée, et 14 écrans qui couvrent tout le parcours du joueur. Le projet continue avec la modélisation 3D des œuvres sous Blender.',
    learningsList: [
      'Partir d’un vrai lieu et d’une vraie collection : chaque choix d’œuvre doit se justifier par son lien avec l’endroit où on la découvre.',
      'Concevoir une gamification qui sert le propos — faire marcher et faire découvrir — plutôt que d’ajouter des points pour le plaisir.',
      'Construire une direction artistique complète et réutilisable : palette, typographies, mascotte, composants et ton des messages.',
      'Penser une application mobile entière, avec ses écrans de compte, ses autorisations, ses notifications et sa navigation.',
    ],
    sections: [
      {
        title: 'Le concept',
        text: 'Blois cache 10 œuvres. À toi de les attraper. On marche jusqu’aux spots, on scanne le lieu et l’œuvre Fluxus apparaît en réalité augmentée.',
        layout: 'wide',
        images: [{ src: '/images/projets/blois-go/da-projet.webp', caption: 'Les quatre objectifs du projet' }],
      },
      {
        title: 'La direction artistique',
        text: 'Une palette de jeu en plein air : le dégradé turquoise → azur porte l’interface, le lime récompense, le corail signale, la nuit pose le mode sombre. Unbounded pour les titres, DM Sans pour tout ce qui se lit. Tout est arrondi en pastille, sans contours.',
        layout: 'grid',
        images: [
          { src: '/images/projets/blois-go/da-couleurs.webp', caption: 'Couleurs : dégradé Go, turquoise, azur, lime, corail, nuit, menthe' },
          { src: '/images/projets/blois-go/da-typo.webp', caption: 'Typographies : Unbounded et DM Sans' },
          { src: '/images/projets/blois-go/da-mascotte.webp', caption: 'Spot, la mascotte : contente, complice, surprise' },
          { src: '/images/projets/blois-go/da-composants.webp', caption: 'Composants : boutons, compteur, pins, cartes, barre de navigation, icônes' },
        ],
      },
      {
        title: 'Le parcours du joueur',
        text: 'De la première ouverture à l’œuvre révélée : la carte montre les spots, la fiche donne envie d’y aller, l’itinéraire à pied compte les pas et le CO₂ évité, puis le scan révèle l’œuvre.',
        layout: 'phones',
        images: [
          { src: '/images/projets/blois-go/ecran-01-bienvenue.webp', caption: 'Bienvenue' },
          { src: '/images/projets/blois-go/ecran-04-tutoriel.webp', caption: 'Tutoriel' },
          { src: '/images/projets/blois-go/ecran-06-carte.webp', caption: 'Carte' },
          { src: '/images/projets/blois-go/ecran-07-fiche-spot.webp', caption: 'Fiche du spot' },
          { src: '/images/projets/blois-go/ecran-08-itineraire.webp', caption: 'Itinéraire à pied' },
          { src: '/images/projets/blois-go/ecran-09-oeuvre.webp', caption: 'Œuvre révélée' },
          { src: '/images/projets/blois-go/ecran-10-parcours.webp', caption: 'Pass Fluxus' },
        ],
      },
      {
        title: 'Compte, boutique et équipe',
        text: 'Les points gagnés en marchant s’échangent contre des sorties et des goodies, le mode équipe double les énigmes, et le profil suit les pas de la semaine.',
        layout: 'phones',
        images: [
          { src: '/images/projets/blois-go/ecran-02-connexion.webp', caption: 'Connexion' },
          { src: '/images/projets/blois-go/ecran-03-compte.webp', caption: 'Créer un compte' },
          { src: '/images/projets/blois-go/ecran-11-boutique.webp', caption: 'Boutique' },
          { src: '/images/projets/blois-go/ecran-12-bon.webp', caption: 'Mon bon' },
          { src: '/images/projets/blois-go/ecran-13-equipe.webp', caption: 'Mode équipe' },
          { src: '/images/projets/blois-go/ecran-14-profil.webp', caption: 'Profil' },
          { src: '/images/projets/blois-go/ecran-15-verrouille.webp', caption: 'Notifications' },
        ],
      },
      {
        title: 'Les notifications',
        text: 'Spot parle au joueur : des messages courts et tutoyés, quatre types seulement, jamais plus de trois par jour et aucun la nuit.',
        layout: 'wide',
        images: [{ src: '/images/projets/blois-go/da-notifications.webp', caption: 'Écran verrouillé, centre de notifications et règles de ton' }],
      },
    ],
    techTitle: '10 lieux, 10 œuvres',
    tech: [
      { title: 'Grand escalier Denis-Papin', text: 'Runner, Allan Kaprow : le mouvement de l’œuvre répond à la montée des marches.' },
      { title: 'Jardin de l’Évêché', text: 'Fluids, Allan Kaprow : matière, eau et transformation dans un jardin vivant.' },
      { title: 'Château royal', text: 'Leonardo da Vinci, Robert Watts : un dialogue avec la Renaissance.' },
      { title: 'Maison de la Magie', text: 'Finger Box « Black Hole Rainbow Hole », Ay-O : la perception et l’illusion.' },
      { title: 'Rampe Chambourdin', text: 'Transfer, Allan Kaprow : le passage et la circulation.' },
      { title: 'Square Victor-Hugo', text: 'Jésus : une figure religieuse en dialogue avec le patrimoine.' },
      { title: 'Halle aux grains', text: 'Music Machine, Joe Jones : une machine musicale devant la scène nationale.' },
      { title: 'Fondation du Doute', text: 'Fluxportrait, Ken Friedman : le portrait collectif de Fluxus chez lui.' },
      { title: 'Bibliothèque Abbé-Grégoire', text: 'The Book of Bean, Alison Knowles : le livre détourné par le quotidien.' },
      { title: 'Muséum d’histoire naturelle', text: 'Pythagoras, Nam June Paik : une structure mathématique dans le monde du vivant.' },
    ],
    stats: [
      { value: '10', label: 'lieux dans Blois' },
      { value: '10', label: 'œuvres Fluxus' },
      { value: '14', label: 'écrans mobiles' },
      { value: '3', label: 'expressions de Spot' },
    ],
    credits: [
      'Projet étudiant réalisé dans le cadre de la SAÉ 501 du BUT MMI. La Fondation du Doute n’a ni commandé ni validé ce projet.',
      'Les œuvres citées font partie de la collection Fluxus de la Fondation du Doute et restent la propriété de leurs auteurs. Dans les maquettes, l’œuvre en réalité augmentée est un visuel d’exemple.',
      'Pseudos, points et récompenses affichés dans les écrans : données fictives.',
    ],
  },
  {
    id: 'ferme-buissiere',
    title: 'Ferme de la Buissière',
    shortTitle: 'Buissière',
    category: 'Stage · Identité visuelle & site web',
    year: '2026',
    cover: '/images/projets/buissiere/cover.webp',
    coverSmall: '/images/projets/buissiere/cover-sm.webp',
    coverAlt: 'Recto du dépliant triptyque de la Ferme de la Buissière, vert forêt et crème, avec le logo pomme et poire',
    summary: 'Une ferme familiale du Loiret sans aucune communication : en 11 semaines de stage, j’ai créé sa charte graphique, son logo, son dépliant et son site WordPress.',
    tags: ['Illustrator', 'Canva', 'Figma', 'WordPress', 'Elementor'],
    layout: 'wide',
    showcase: {
      claim: 'Tout était à créer.',
      note: 'Stage de 2e année · identité visuelle, dépliant et site web d’une ferme du Loiret.',
    },
    gallery: [
      { src: '/images/projets/buissiere/identite.webp', caption: 'Le logo pomme + poire et ses déclinaisons' },
      { src: '/images/projets/buissiere/charte.webp', caption: 'La charte : 7 teintes, 3 typographies' },
      { src: '/images/projets/buissiere/depliant.webp', caption: 'Le dépliant triptyque, recto et verso' },
      { src: '/images/projets/buissiere/wireframes.webp', caption: 'Les wireframes des 3 pages sur Figma' },
      { src: '/images/projets/buissiere/site.webp', caption: 'Le site WordPress : Accueil, Nos Produits, À Propos' },
    ],
    role: 'Stagiaire en communication visuelle, en autonomie',
    duration: '11 semaines · 13 avril → 26 juin 2026',
    client: 'Ferme de la Buissière · pommes, poires et jus · Saint-Jean-de-Braye (45)',
    context:
      'La Ferme de la Buissière produit une dizaine de variétés de pommes et quatre de poires, presse ses propres jus et propose des légumes de producteurs locaux, en vente directe et en livraison aux professionnels. Avant mon arrivée, sa communication se limitait à quelques panneaux en ville et au bouche-à-oreille : ni identité visuelle, ni site web, ni réseaux sociaux.',
    process: [
      {
        title: 'Cadrer et s’organiser',
        text: 'Analyse de l’existant et définition des missions avec la gérante, puis un tableau de bord Excel dès la première semaine : missions, avancement, livrables et journal hebdomadaire. Chaque réalisation était validée avant de passer à la suivante.',
      },
      {
        title: 'La charte graphique, socle du projet',
        text: 'Un moodboard d’identités de fermes, de cidreries et d’épiceries, puis une palette de 7 teintes autour de 3 couleurs (vert forêt #2D3F24, rouge pomme #B6322A, crème #F4EAD5) et 3 polices Google Fonts : Fraunces pour les titres, Work Sans pour les textes, Caveat pour les touches manuscrites.',
      },
      {
        title: 'Le logo',
        text: 'Trois pistes en croquis, un monogramme et deux emblèmes. L’emblème pomme + poire a été retenu car il montre directement les produits. Dessiné en vectoriel sous Illustrator, en deux versions (emblème seul, et complet avec le nom et le slogan) déclinées sur fond crème et blanc, avec un vrai travail de précision sur la symétrie des traits.',
      },
      {
        title: 'Le dépliant',
        text: 'Un triptyque recto-verso de 6 volets : produits, tarifs, horaires, coordonnées et QR code. Réalisé sur Canva pour que la gérante puisse modifier elle-même ses tarifs et ses horaires, sans dépendre d’un prestataire.',
      },
      {
        title: 'Les wireframes',
        text: 'La structure des 3 pages (Accueil, Nos Produits, À Propos) posée sur Figma, en zonage simple, et validée avant toute mise en forme.',
      },
      {
        title: 'Le site WordPress',
        text: 'Installation en local avec XAMPP et phpMyAdmin, thème Astra et constructeur Elementor. Chaque page reproduit les wireframes et applique la charte : fond crème, logo, couleurs et polices de la ferme.',
      },
    ],
    challenges: [
      { problem: 'Prise en main d’Elementor', solution: 'Entraide avec des camarades et beaucoup d’essais jusqu’à maîtriser l’outil.' },
      { problem: 'Logo SVG bloqué par WordPress (sécurité)', solution: 'Installation de l’extension Safe SVG.' },
      { problem: 'Affichage sur mobile', solution: 'Partiellement réglé : c’est le prochain chantier avant la mise en ligne.' },
      { problem: 'Le temps, quand les difficultés s’accumulent', solution: 'Priorité donnée au site, en accord avec la gérante ; la vidéo promotionnelle n’a pas été réalisée.' },
    ],
    result:
      'Une entreprise qui n’avait aucun support de communication dispose désormais d’une identité complète et cohérente, du dépliant au site web. La charte et le logo ont été validés sans grande modification ; le site est fonctionnel en local, avec ses 3 pages et sa navigation.',
    learnings: 'Autonomie et organisation, faire des choix et les assumer, et présenter mes idées simplement à une interlocutrice qui n’est pas spécialiste du design.',
    improvements: [
      'Commencer le site plus tôt et fixer un temps limite par mission.',
      'Finaliser l’affichage mobile, puis mettre le site en ligne.',
      'Retoucher des photos des produits pour enrichir le site.',
    ],
    images: [
      { src: '/images/projets/buissiere/contexte.webp', caption: 'Le point de départ : les vergers, les jus pressés et l’ancien panneau publicitaire' },
      { src: '/images/projets/buissiere/recherche.webp', caption: 'Recherche : le moodboard et les croquis des pistes de logo' },
      { src: '/images/projets/buissiere/charte.webp', caption: 'La charte graphique : palette chromatique et typographies' },
      { src: '/images/projets/buissiere/identite.webp', caption: 'Le logo final, emblème seul et version complète (Illustrator)' },
      { src: '/images/projets/buissiere/depliant.webp', caption: 'Le dépliant triptyque, recto et verso (Canva)' },
      { src: '/images/projets/buissiere/wireframes.webp', caption: 'Les wireframes des trois pages (Figma)' },
      { src: '/images/projets/buissiere/accueil.webp', caption: 'La page d’accueil du site WordPress' },
      { src: '/images/projets/buissiere/site.webp', caption: 'Les trois pages du site : Accueil, Nos Produits, À Propos' },
    ],
  },
  {
    id: 'cine-lumiere',
    title: 'Ciné Lumière',
    shortTitle: 'Ciné Lumière',
    category: 'BUT MMI · Site WordPress / Elementor',
    year: '2026',
    cover: '/images/projets/cine-lumiere/02-films.webp',
    coverSmall: '/images/projets/cine-lumiere/02-films-sm.webp',
    coverAlt: 'Page « Films à l’affiche » du site Ciné Lumière : cartes de films sur fond noir avec accents orange',
    summary:
      'Le site d’un cinéma art et essai de Vierzon, réalisé seul sous WordPress avec Elementor : programmation, événements culturels, fiches films, choix de séance et de billets, panier et commande.',
    tags: ['WordPress', 'Elementor', 'Figma Make'],
    link: { label: 'Voir la maquette Figma Make', href: 'https://www.figma.com/make/JRJPqYtMkVtAaKbio8iSc9/Art-house-Cinema-Website-UI' },
    layout: 'wide',
    notice: 'Projet étudiant fictif : ce site n’est pas en ligne et n’est pas affilié au cinéma.',
    role: 'Seul : conception, design et réalisation sous WordPress / Elementor',
    duration: 'Mars 2026 · BUT MMI 2e année, semestre 4',
    client: 'Ciné Lumière, Vierzon (18) · site fictif',
    context:
      'Le sujet : créer avec WordPress et Elementor le site d’un cinéma. J’ai choisi le Ciné Lumière de Vierzon, un cinéma art et essai du Berry. L’objectif : donner envie de sortir au cinéma et permettre de réserver simplement, de la programmation jusqu’au paiement.',
    process: [
      { title: 'La maquette', text: 'L’interface et le parcours de réservation conçus d’abord sur Figma Make.' },
      { title: 'La structure WordPress', text: 'Sept rubriques — Accueil, Films, Événements, Tarifs, À propos, Partenaires, Contact — construites avec Elementor.' },
      { title: 'La programmation', text: 'Les films à l’affiche en cartes (genre, durée, date) et une page par film : synopsis, réalisatrice, séances disponibles.' },
      { title: 'Les événements culturels', text: 'Avant-premières, Ciné Berry, Goûté Magique : des cartes avec date, salle, intervenants et tarif « à partir de ».' },
      { title: 'La réservation', text: 'Choix d’une séance, billets par tarif (plein, réduit, étudiant) avec total en direct, ajout au panier confirmé par une notification.' },
      { title: 'Le panier et la commande', text: 'Récapitulatif, quantités et frais de service, puis formulaire de contact et paiement simulé.' },
    ],
    result:
      'Un site complet et cohérent, de l’accueil au paiement, avec une identité sombre et chaleureuse — noir et orange — qui évoque la salle de cinéma.',
    learningsList: [
      'Concevoir un parcours de réservation complet — séance, billets, panier, paiement — en pensant à ce que l’utilisateur doit voir à chaque étape : un total, une confirmation, un moyen de revenir en arrière.',
      'Prendre en main WordPress et Elementor sur un projet complet, avec de nombreuses pages qui partagent les mêmes sections.',
      'Partir d’une maquette avant de construire, pour savoir où va chaque élément.',
      'Créer une ambiance qui évoque un lieu, sombre et chaleureuse, sans qu’elle prenne le pas sur la programmation.',
    ],
    video: {
      src: '/videos/cine-lumiere-demo.mp4',
      poster: '/videos/cine-lumiere-demo-poster.webp',
      caption: 'Parcours du site : accueil, programmation, événements, fiche film, réservation, panier et paiement. Démo filmée sur la version publiée depuis Figma Make, identique au site WordPress.',
    },
    sections: [
      {
        title: 'L’accueil et la programmation',
        text: 'Une avant-première mise en avant dès l’arrivée, puis les films à l’affiche et les événements culturels, chacun avec un accès direct à la réservation.',
        layout: 'grid',
        images: [
          { src: '/images/projets/cine-lumiere/02-films.webp', caption: 'Films à l’affiche' },
          { src: '/images/projets/cine-lumiere/01-accueil.webp', caption: 'Accueil : l’avant-première du moment' },
          { src: '/images/projets/cine-lumiere/03-evenements.webp', caption: 'Événements culturels' },
        ],
      },
      {
        title: 'Le cinéma et ses partenaires',
        text: 'Une page qui présente le lieu et ses valeurs (accessibilité, engagement local, transmission, convivialité), ses partenaires et un pied de page complet.',
        layout: 'grid',
        images: [
          { src: '/images/projets/cine-lumiere/04-a-propos.webp', caption: 'Un cinéma au cœur du Berry : valeurs et partenaires' },
          { src: '/images/projets/cine-lumiere/05-partenariat-footer.webp', caption: 'Appel aux partenariats et pied de page' },
        ],
      },
      {
        title: 'De la fiche film au paiement',
        text: 'Le parcours de réservation en six écrans : choisir son film et sa séance, ses billets, vérifier son panier, puis finaliser la commande.',
        layout: 'steps',
        images: [
          { src: '/images/projets/cine-lumiere/06-fiche-film.webp', caption: 'Fiche film et séances disponibles' },
          { src: '/images/projets/cine-lumiere/07-seances-billets.webp', caption: 'Choix de la séance et des billets' },
          { src: '/images/projets/cine-lumiere/08-ajout-panier.webp', caption: 'Total en direct et ajout au panier' },
          { src: '/images/projets/cine-lumiere/09-panier.webp', caption: 'Panier et récapitulatif' },
          { src: '/images/projets/cine-lumiere/10-commande.webp', caption: 'Informations de contact' },
          { src: '/images/projets/cine-lumiere/11-paiement.webp', caption: 'Paiement simulé' },
        ],
      },
    ],
    stats: [
      { value: '7', label: 'rubriques' },
      { value: '3', label: 'tarifs' },
      { value: '4', label: 'étapes de réservation' },
    ],
    techTitle: 'Technique',
    tech: [
      { title: 'WordPress & Elementor', text: 'Les pages sont construites avec Elementor, en sections réutilisées d’une page à l’autre.' },
      { title: 'Parcours de réservation', text: 'Séance, billets, panier, commande : un total et une confirmation à chaque étape.' },
      { title: 'Navigation', text: 'Menu complet en en-tête, panier toujours accessible, pied de page avec programmation, contact et mentions légales.' },
    ],
    credits: [
      'Projet étudiant fictif réalisé en BUT MMI. Le Ciné Lumière de Vierzon existe : il n’a ni commandé ni validé ce site, qui n’a pas été mis en ligne.',
      'Titres de films, affiches et photos utilisés à titre d’illustration ; ils restent la propriété de leurs ayants droit.',
      'La démo est filmée sur la version publiée depuis Figma Make, identique au site WordPress / Elementor.',
    ],
  },
  {
    id: 'projet-1',
    title: 'Atlas',
    category: 'Exemple · Site vitrine',
    year: '20XX',
    cover: '/images/relic-peaks.webp',
    coverSmall: '/images/relic-peaks-sm.webp',
    coverAlt: 'Visuel d’ambiance temporaire : chaîne de montagnes dans la brume au coucher du soleil',
    summary: 'Emplacement de démonstration. Remplace ce texte par une description courte de ton projet (deux lignes maximum).',
    tags: ['HTML', 'CSS', 'JavaScript'],
    layout: 'wide',
    placeholder: true,
    context: 'Contexte du projet : cadre (cours, projet personnel, commande), durée, équipe et ton rôle.',
    process: demoProcess,
    result: 'Résultat obtenu, retours reçus et ce que tu as appris. Ajoute un lien si le projet est en ligne.',
  },
  {
    id: 'projet-2',
    title: 'Nova',
    category: 'Exemple · Identité visuelle',
    year: '20XX',
    cover: '/images/relic-monolith.webp',
    coverSmall: '/images/relic-monolith-sm.webp',
    coverAlt: 'Visuel d’ambiance temporaire : monolithe sombre dressé dans la brume',
    summary: 'Emplacement de démonstration pour un projet de design graphique ou d’identité.',
    tags: ['Illustrator', 'Typographie'],
    layout: 'tall',
    placeholder: true,
    context: 'Contexte du projet à compléter.',
    process: demoProcess,
    result: 'Résultat à compléter.',
  },
  {
    id: 'projet-3',
    title: 'Prisme',
    category: 'Exemple · UX/UI',
    year: '20XX',
    cover: '/images/relic-colonnade.webp',
    coverSmall: '/images/relic-colonnade-sm.webp',
    coverAlt: 'Visuel d’ambiance temporaire : allée de colonnes en ruine menant vers la lumière',
    summary: 'Emplacement de démonstration pour une maquette ou un prototype d’application.',
    tags: ['Figma', 'Prototype', 'Tests'],
    layout: 'square',
    placeholder: true,
    context: 'Contexte du projet à compléter.',
    process: demoProcess,
    result: 'Résultat à compléter.',
  },
]
