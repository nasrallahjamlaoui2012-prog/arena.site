/**
 * Tutoriels interactifs : explication + exemple + quiz + écriture
 * Organisés par langage, par niveau, étape par étape.
 */

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type WritingExercise = {
  prompt: string;
  starter: string;
  expectedKeywords: string[];   // mots-clés que doit contenir la réponse
  solution: string;
};

export type TutorialStep = {
  id: string;
  title: string;
  intro: string;
  explanation: string[];        // paragraphes
  example: {
    code: string;
    language: string;
    description?: string;
  };
  quiz: QuizQuestion;
  writing: WritingExercise;
  keyPoints: string[];          // récap rapide
};

export type TutorialLevel = {
  id: "beginner" | "intermediate" | "advanced";
  label: string;
  description: string;
  steps: TutorialStep[];
};

export type TutorialLanguage = {
  id: string;
  name: string;
  icon: string;
  color: string;            // hex
  gradient: string;         // tailwind classes
  description: string;
  category: "frontend" | "backend" | "fullstack";
  /** Real-world photo of code in this language (shown in tutorial pages) */
  heroImage: string;
  heroImageCredit?: string;
  levels: TutorialLevel[];
};

/* ════════════════════════════════════════════════════════════
   HTML — 3 niveaux × 5 étapes
   ════════════════════════════════════════════════════════════ */

const HTML_TUTORIAL: TutorialLanguage = {
  id: "html",
  name: "HTML",
  icon: "🌐",
  color: "#E34F26",
  gradient: "from-orange-500 to-red-600",
  description: "Le langage qui structure toutes les pages web.",
  category: "frontend",
  heroImage: "https://images.pexels.com/photos/14553720/pexels-photo-14553720.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Bibek Ghosh — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "Vous n'avez jamais écrit de HTML ? Commencez ici.",
      steps: [
        {
          id: "html-b-1",
          title: "Qu'est-ce que HTML ?",
          intro: "HTML (HyperText Markup Language) est le langage qui structure toutes les pages web. Sans HTML, pas de web.",
          explanation: [
            "HTML utilise des balises (entre chevrons < >) pour décrire chaque partie de la page : un titre, un paragraphe, un lien, une image…",
            "Le navigateur lit ce fichier HTML et l'affiche visuellement. C'est lui qui décide à quoi ressemble une page selon les balises rencontrées.",
            "Une balise s'ouvre et se ferme : <p>...</p>. Tout ce qui est entre les deux est le contenu.",
          ],
          example: {
            language: "html",
            description: "Un paragraphe et un titre :",
            code: `<h1>Bienvenue !</h1>
<p>Ceci est mon premier paragraphe.</p>`,
          },
          quiz: {
            question: "Que signifie HTML ?",
            options: [
              "Hot Mail Language",
              "HyperText Markup Language",
              "High Tech Modern Language",
              "Home Text Modern Language",
            ],
            correctIndex: 1,
            explanation: "HTML = HyperText Markup Language. C'est un langage de 'balisage' (markup) qui structure le contenu hypertexte du web.",
          },
          writing: {
            prompt: "Écrivez une balise <h1> contenant le texte « Mon site » :",
            starter: "",
            expectedKeywords: ["<h1>", "Mon site", "</h1>"],
            solution: "<h1>Mon site</h1>",
          },
          keyPoints: [
            "HTML = HyperText Markup Language",
            "Une balise s'écrit <nom>contenu</nom>",
            "Le navigateur affiche le HTML visuellement",
          ],
        },
        {
          id: "html-b-2",
          title: "Structure d'une page HTML",
          intro: "Toute page HTML a une structure minimale obligatoire. Voyons-la ensemble.",
          explanation: [
            "Une page HTML commence toujours par <!DOCTYPE html> pour indiquer la version HTML5 au navigateur.",
            "Ensuite vient <html>, qui contient deux grandes parties : <head> (méta-données) et <body> (contenu visible).",
            "Le <head> contient le titre, l'encodage, les liens vers les feuilles de style. Le <body> contient tout ce que voit le visiteur.",
          ],
          example: {
            language: "html",
            description: "Structure complète d'une page :",
            code: `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <title>Mon site</title>
  </head>
  <body>
    <h1>Bonjour !</h1>
  </body>
</html>`,
          },
          quiz: {
            question: "Quelle balise contient tout ce que voit le visiteur ?",
            options: ["<head>", "<title>", "<body>", "<html>"],
            correctIndex: 2,
            explanation: "Le <body> contient le contenu visible. Le <head> contient des informations techniques comme le titre de l'onglet ou l'encodage.",
          },
          writing: {
            prompt: "Complétez la structure minimale : créez une page avec doctype, html, head (avec title 'Test') et body (avec h1 'Salut').",
            starter: `<!DOCTYPE html>
<html lang="fr">
  <head>

  </head>
  <body>

  </body>
</html>`,
            expectedKeywords: ["<title>", "Test", "<h1>", "Salut"],
            solution: `<!DOCTYPE html>
<html lang="fr">
  <head>
    <title>Test</title>
  </head>
  <body>
    <h1>Salut</h1>
  </body>
</html>`,
          },
          keyPoints: [
            "<!DOCTYPE html> au tout début",
            "<head> = méta-données (invisible)",
            "<body> = contenu visible",
          ],
        },
        {
          id: "html-b-3",
          title: "Titres et paragraphes",
          intro: "HTML a 6 niveaux de titres et une balise pour les paragraphes. Maîtrisez-les !",
          explanation: [
            "Les titres vont de <h1> (le plus important) à <h6> (le moins important). Une seule balise <h1> par page est recommandée pour le SEO.",
            "Les paragraphes utilisent <p>. Ne sautez pas une ligne dans le code pour faire un saut visuel : utilisez plusieurs <p> ou la balise <br />.",
            "Pour mettre en gras : <strong>, en italique : <em>, important visuellement : <mark>.",
          ],
          example: {
            language: "html",
            code: `<h1>Titre principal</h1>
<h2>Sous-titre</h2>
<p>Voici un paragraphe avec un mot <strong>important</strong>
et un mot en <em>italique</em>.</p>`,
          },
          quiz: {
            question: "Quelle balise donne le titre le plus important ?",
            options: ["<h6>", "<title>", "<h1>", "<p>"],
            correctIndex: 2,
            explanation: "<h1> est le titre le plus important (le plus grand). Les niveaux vont décroissants : h1 > h2 > h3 > h4 > h5 > h6.",
          },
          writing: {
            prompt: "Écrivez un h2 'À propos' suivi d'un paragraphe contenant 'Je suis' en gras puis votre nom.",
            starter: "",
            expectedKeywords: ["<h2>", "À propos", "<p>", "<strong>", "Je suis"],
            solution: `<h2>À propos</h2>
<p><strong>Je suis</strong> Marie Dupont.</p>`,
          },
          keyPoints: [
            "<h1> à <h6> pour les titres",
            "<p> pour les paragraphes",
            "<strong> = gras, <em> = italique",
          ],
        },
        {
          id: "html-b-4",
          title: "Les liens et les images",
          intro: "Un site web sans liens ni images, c'est un peu triste. Apprenons à les ajouter.",
          explanation: [
            "Un lien utilise la balise <a> avec l'attribut href pour la destination : <a href=\"https://google.com\">Google</a>.",
            "Une image utilise <img> avec src (la source) et alt (texte alternatif obligatoire pour l'accessibilité).",
            "<img> est une balise auto-fermante : elle n'a pas de balise de fermeture. On l'écrit <img src=\"...\" alt=\"...\" />.",
          ],
          example: {
            language: "html",
            code: `<a href="https://example.com">Visiter Example</a>

<img
  src="photo.jpg"
  alt="Description de la photo"
  width="300"
/>`,
          },
          quiz: {
            question: "Quel attribut indique la destination d'un lien <a> ?",
            options: ["src", "link", "href", "url"],
            correctIndex: 2,
            explanation: "href (HyperText REFerence) indique l'URL de destination. src est utilisé pour <img>, <script>, etc.",
          },
          writing: {
            prompt: "Créez un lien vers https://codecraft.studio avec le texte 'Mon studio', puis une image (src='logo.png', alt='Mon logo').",
            starter: "",
            expectedKeywords: ["<a", "href=", "codecraft.studio", "Mon studio", "<img", "src=", "alt="],
            solution: `<a href="https://codecraft.studio">Mon studio</a>
<img src="logo.png" alt="Mon logo" />`,
          },
          keyPoints: [
            "<a href=\"url\">texte</a> pour un lien",
            "<img src=\"...\" alt=\"...\" /> pour une image",
            "alt = obligatoire pour l'accessibilité",
          ],
        },
        {
          id: "html-b-5",
          title: "Les listes",
          intro: "HTML a trois types de listes : à puces, numérotées, et de définitions.",
          explanation: [
            "<ul> = liste à puces non ordonnée (UnOrdered List). Chaque élément utilise <li>.",
            "<ol> = liste ordonnée numérotée (Ordered List). Mêmes <li> à l'intérieur.",
            "On peut imbriquer des listes en mettant un <ul> ou <ol> à l'intérieur d'un <li>.",
          ],
          example: {
            language: "html",
            code: `<ul>
  <li>Pomme</li>
  <li>Banane</li>
  <li>Cerise</li>
</ul>

<ol>
  <li>Premier</li>
  <li>Deuxième</li>
  <li>Troisième</li>
</ol>`,
          },
          quiz: {
            question: "Quelle balise crée une liste numérotée ?",
            options: ["<ul>", "<list>", "<ol>", "<num>"],
            correctIndex: 2,
            explanation: "<ol> = Ordered List (liste ordonnée, numérotée). <ul> = UnOrdered List (à puces).",
          },
          writing: {
            prompt: "Créez une liste à puces avec 3 langages de programmation que vous voulez apprendre.",
            starter: `<ul>

</ul>`,
            expectedKeywords: ["<ul>", "<li>", "</li>", "</ul>"],
            solution: `<ul>
  <li>HTML</li>
  <li>JavaScript</li>
  <li>Python</li>
</ul>`,
          },
          keyPoints: [
            "<ul><li> = liste à puces",
            "<ol><li> = liste numérotée",
            "Les <li> sont les éléments de la liste",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "Vous connaissez les bases ? Apprenez les formulaires, tableaux et balises sémantiques.",
      steps: [
        {
          id: "html-i-1",
          title: "Les formulaires",
          intro: "Les formulaires permettent à vos visiteurs d'envoyer des données : nom, email, message…",
          explanation: [
            "Un formulaire commence par <form action=\"...\" method=\"...\">. action = URL de traitement, method = GET ou POST.",
            "Chaque champ utilise <input> avec un type (text, email, password, number, date…) et un name.",
            "Toujours associer un <label> à chaque <input> pour l'accessibilité.",
          ],
          example: {
            language: "html",
            code: `<form action="/register" method="POST">
  <label for="email">Email :</label>
  <input type="email" id="email" name="email" required />

  <label for="pwd">Mot de passe :</label>
  <input type="password" id="pwd" name="password" required />

  <button type="submit">S'inscrire</button>
</form>`,
          },
          quiz: {
            question: "Quel type d'input masque le texte tapé par l'utilisateur ?",
            options: ["type=\"text\"", "type=\"hidden\"", "type=\"password\"", "type=\"secret\""],
            correctIndex: 2,
            explanation: "type=\"password\" masque les caractères. type=\"hidden\" cache complètement le champ.",
          },
          writing: {
            prompt: "Créez un input pour saisir un nom (type text, name='nom', required) avec son label associé.",
            starter: "",
            expectedKeywords: ["<label", "<input", "type=\"text\"", "name=\"nom\"", "required"],
            solution: `<label for="nom">Nom :</label>
<input type="text" id="nom" name="nom" required />`,
          },
          keyPoints: [
            "<form action=... method=...> englobe les champs",
            "<input type='...'> avec required pour rendre obligatoire",
            "<label for='id'> améliore l'accessibilité",
          ],
        },
        {
          id: "html-i-2",
          title: "Balises sémantiques",
          intro: "HTML5 introduit des balises qui donnent du sens à la structure : header, nav, main, article, footer.",
          explanation: [
            "Au lieu de mettre des <div> partout, utilisez les balises sémantiques. Cela aide Google et les lecteurs d'écran.",
            "<header> = en-tête, <nav> = menu, <main> = contenu principal, <article> = contenu autonome, <aside> = barre latérale, <footer> = pied de page.",
            "Chaque page ne doit avoir qu'un seul <main>.",
          ],
          example: {
            language: "html",
            code: `<header>
  <h1>Mon blog</h1>
  <nav>
    <a href="/">Accueil</a>
    <a href="/about">À propos</a>
  </nav>
</header>

<main>
  <article>
    <h2>Mon premier article</h2>
    <p>Contenu...</p>
  </article>
</main>

<footer>© 2026</footer>`,
          },
          quiz: {
            question: "Quelle balise est faite pour un contenu autonome (article, billet de blog) ?",
            options: ["<section>", "<div>", "<article>", "<aside>"],
            correctIndex: 2,
            explanation: "<article> représente un contenu autonome (article, post, commentaire). <section> représente une section thématique. <aside> est pour le contenu connexe.",
          },
          writing: {
            prompt: "Écrivez une structure avec <header> contenant un h1 'Mon site', puis <main> contenant un <article> avec h2 'Bienvenue'.",
            starter: "",
            expectedKeywords: ["<header>", "<h1>", "Mon site", "<main>", "<article>", "<h2>", "Bienvenue"],
            solution: `<header>
  <h1>Mon site</h1>
</header>
<main>
  <article>
    <h2>Bienvenue</h2>
  </article>
</main>`,
          },
          keyPoints: [
            "Préférer les balises sémantiques aux <div>",
            "<main> une seule fois par page",
            "Améliore SEO et accessibilité",
          ],
        },
        {
          id: "html-i-3",
          title: "Les tableaux",
          intro: "Les tableaux HTML servent à afficher des données structurées en lignes et colonnes.",
          explanation: [
            "Un tableau s'écrit avec <table>. <thead> contient l'en-tête, <tbody> contient les données.",
            "<tr> = une ligne (Table Row). <th> = cellule d'en-tête (Table Header). <td> = cellule de donnée (Table Data).",
            "N'utilisez PAS de <table> pour faire de la mise en page : utilisez Flexbox ou Grid en CSS.",
          ],
          example: {
            language: "html",
            code: `<table>
  <thead>
    <tr>
      <th>Nom</th>
      <th>Âge</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Marie</td>
      <td>28</td>
    </tr>
    <tr>
      <td>Tom</td>
      <td>35</td>
    </tr>
  </tbody>
</table>`,
          },
          quiz: {
            question: "Que signifie <th> ?",
            options: ["Text Header", "Table Header", "Table Hidden", "Title Heading"],
            correctIndex: 1,
            explanation: "<th> = Table Header. C'est une cellule d'en-tête, typiquement utilisée dans <thead>.",
          },
          writing: {
            prompt: "Créez un tableau de 2 lignes (en-tête 'Pays/Capitale' + ligne 'France/Paris').",
            starter: `<table>

</table>`,
            expectedKeywords: ["<thead>", "<tbody>", "<tr>", "<th>", "<td>", "Pays", "France", "Paris"],
            solution: `<table>
  <thead>
    <tr><th>Pays</th><th>Capitale</th></tr>
  </thead>
  <tbody>
    <tr><td>France</td><td>Paris</td></tr>
  </tbody>
</table>`,
          },
          keyPoints: [
            "<table>, <thead>, <tbody>",
            "<tr> = ligne, <th> = en-tête, <td> = cellule",
            "Pas pour la mise en page (utiliser CSS Grid/Flex)",
          ],
        },
        {
          id: "html-i-4",
          title: "Les attributs et le SEO",
          intro: "Les attributs ajoutent des informations à une balise. Certains sont essentiels pour le SEO.",
          explanation: [
            "Tout attribut s'écrit nom=\"valeur\". Les plus courants : id, class, href, src, alt, title.",
            "Dans <head>, ajoutez <meta name=\"description\" content=\"...\"> pour décrire votre page sur Google.",
            "Utilisez <meta property=\"og:image\"> pour personnaliser l'aperçu sur Facebook/Twitter (Open Graph).",
          ],
          example: {
            language: "html",
            code: `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Mon blog tech avec des tutos pratiques" />
  <meta property="og:title" content="Blog Tech" />
  <meta property="og:image" content="cover.jpg" />
  <title>Blog Tech | Accueil</title>
</head>`,
          },
          quiz: {
            question: "Quel <meta> indique la description de la page pour Google ?",
            options: [
              "<meta name=\"google\">",
              "<meta name=\"description\">",
              "<meta name=\"seo\">",
              "<meta property=\"description\">",
            ],
            correctIndex: 1,
            explanation: "<meta name=\"description\" content=\"...\"> est la description affichée sous le titre dans les résultats Google.",
          },
          writing: {
            prompt: "Écrivez une balise <meta> de description avec le texte 'Site personnel de Marie Dupont, photographe'.",
            starter: "",
            expectedKeywords: ["<meta", "name=\"description\"", "content=", "Marie Dupont", "photographe"],
            solution: `<meta name="description" content="Site personnel de Marie Dupont, photographe" />`,
          },
          keyPoints: [
            "Attribut = nom=\"valeur\"",
            "Meta description = description Google",
            "Open Graph = aperçu sur les réseaux",
          ],
        },
        {
          id: "html-i-5",
          title: "Vidéo, audio et iframe",
          intro: "HTML5 permet d'embarquer des médias riches directement, sans plugin.",
          explanation: [
            "<video src=\"film.mp4\" controls></video> affiche un lecteur vidéo avec les contrôles natifs.",
            "<audio src=\"son.mp3\" controls></audio> fait pareil pour l'audio.",
            "<iframe src=\"...\"> permet d'embarquer une page externe (YouTube, Google Maps, etc.). Utilisez sandbox pour la sécurité.",
          ],
          example: {
            language: "html",
            code: `<video src="trailer.mp4" controls width="600"></video>

<audio src="podcast.mp3" controls></audio>

<iframe
  src="https://www.youtube.com/embed/abc123"
  width="560"
  height="315"
  allowfullscreen
></iframe>`,
          },
          quiz: {
            question: "Quel attribut affiche les contrôles de lecture sur une vidéo ?",
            options: ["controls", "show-controls", "playable", "interactive"],
            correctIndex: 0,
            explanation: "L'attribut booléen controls (sans valeur) ajoute les contrôles natifs (play, pause, volume).",
          },
          writing: {
            prompt: "Embarquez un iframe YouTube : src='https://youtube.com/embed/xyz', width=560, height=315.",
            starter: "",
            expectedKeywords: ["<iframe", "src=", "youtube.com/embed/xyz", "width=", "height="],
            solution: `<iframe src="https://youtube.com/embed/xyz" width="560" height="315"></iframe>`,
          },
          keyPoints: [
            "<video> et <audio> avec controls",
            "<iframe> embarque une page externe",
            "Toujours penser à la sécurité avec sandbox",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "Maîtrisez l'accessibilité, les attributs ARIA et les techniques modernes.",
      steps: [
        {
          id: "html-a-1",
          title: "Accessibilité (a11y)",
          intro: "Un site accessible est utilisable par tous : malvoyants, malentendants, handicaps moteurs.",
          explanation: [
            "L'attribut alt sur les images est OBLIGATOIRE. Décrivez ce que voit l'utilisateur.",
            "Utilisez les bonnes balises sémantiques : un <button> et non un <div onclick>.",
            "Respectez la hiérarchie des titres : un seul h1, puis h2, h3 sans sauter de niveaux.",
            "Testez votre site avec un lecteur d'écran (NVDA, VoiceOver) ou Lighthouse.",
          ],
          example: {
            language: "html",
            code: `<!-- ❌ Mauvais -->
<div onclick="submit()">Envoyer</div>
<img src="logo.png" />

<!-- ✅ Bon -->
<button type="submit">Envoyer</button>
<img src="logo.png" alt="Logo de mon entreprise" />`,
          },
          quiz: {
            question: "Quelle est la meilleure pratique pour un bouton cliquable ?",
            options: [
              "<div onclick=\"...\">",
              "<a onclick=\"...\">",
              "<button>",
              "<span onclick=\"...\">",
            ],
            correctIndex: 2,
            explanation: "<button> est nativement focusable au clavier, lisible par les lecteurs d'écran et activable avec Espace/Entrée.",
          },
          writing: {
            prompt: "Corrigez ce code : transformez le <div> en bouton accessible.",
            starter: `<div onclick="alert('Hi')">Cliquez</div>`,
            expectedKeywords: ["<button", "onclick", "Cliquez", "</button>"],
            solution: `<button type="button" onclick="alert('Hi')">Cliquez</button>`,
          },
          keyPoints: [
            "alt obligatoire sur <img>",
            "Toujours utiliser <button> pour les actions",
            "Hiérarchie h1→h2→h3 sans saut",
          ],
        },
        {
          id: "html-a-2",
          title: "ARIA et rôles",
          intro: "ARIA (Accessible Rich Internet Applications) ajoute des informations aux lecteurs d'écran.",
          explanation: [
            "aria-label donne un nom accessible à un élément qui n'a pas de texte visible (ex: bouton icône).",
            "aria-hidden=\"true\" cache un élément aux lecteurs d'écran (utile pour les icônes décoratives).",
            "role=\"...\" indique le rôle d'un élément quand la balise n'est pas explicite (ex: role=\"dialog\").",
            "RÈGLE D'OR : préférez toujours une balise native correcte plutôt qu'ARIA.",
          ],
          example: {
            language: "html",
            code: `<!-- Bouton icône (X de fermeture) -->
<button aria-label="Fermer la fenêtre">
  <svg aria-hidden="true">...</svg>
</button>

<!-- Modal de dialogue -->
<div role="dialog" aria-labelledby="title-id" aria-modal="true">
  <h2 id="title-id">Confirmation</h2>
  ...
</div>`,
          },
          quiz: {
            question: "Que fait aria-hidden=\"true\" ?",
            options: [
              "Cache l'élément visuellement",
              "Cache l'élément aux lecteurs d'écran",
              "Désactive l'élément",
              "Empêche le focus clavier",
            ],
            correctIndex: 1,
            explanation: "aria-hidden=\"true\" rend l'élément invisible pour les technologies d'assistance, mais visible à l'écran.",
          },
          writing: {
            prompt: "Créez un bouton icône (avec emoji ⚙️) accessible nommé 'Paramètres' via aria-label.",
            starter: "",
            expectedKeywords: ["<button", "aria-label=", "Paramètres", "</button>"],
            solution: `<button aria-label="Paramètres">
  <span aria-hidden="true">⚙️</span>
</button>`,
          },
          keyPoints: [
            "aria-label = nom accessible",
            "aria-hidden = caché aux lecteurs",
            "role = rôle quand non explicite",
          ],
        },
        {
          id: "html-a-3",
          title: "Performance et chargement",
          intro: "HTML moderne permet d'optimiser le chargement des ressources pour un site rapide.",
          explanation: [
            "loading=\"lazy\" sur <img> retarde le chargement des images hors écran (gratuit !).",
            "<link rel=\"preload\"> précharge une ressource critique (police, image hero).",
            "defer sur <script> diffère son exécution après le parsing HTML. async ne garantit pas l'ordre.",
            "Utilisez <picture> et srcset pour servir l'image adaptée à chaque écran.",
          ],
          example: {
            language: "html",
            code: `<!-- Image lazy (ne charge que si visible) -->
<img src="photo.jpg" alt="..." loading="lazy" />

<!-- Précharger une police -->
<link rel="preload" href="font.woff2" as="font" type="font/woff2" crossorigin />

<!-- Script asynchrone -->
<script src="analytics.js" defer></script>

<!-- Image responsive -->
<picture>
  <source srcset="hero-large.webp" media="(min-width: 1024px)" />
  <source srcset="hero-medium.webp" media="(min-width: 640px)" />
  <img src="hero-small.webp" alt="..." />
</picture>`,
          },
          quiz: {
            question: "Quel attribut sur <script> diffère son exécution APRÈS le HTML, en gardant l'ordre des scripts ?",
            options: ["async", "defer", "lazy", "delay"],
            correctIndex: 1,
            explanation: "defer attend que le HTML soit parsé, et exécute les scripts dans l'ordre. async exécute dès que dispo (ordre non garanti).",
          },
          writing: {
            prompt: "Ajoutez loading='lazy' sur une <img> (src='gros-image.jpg', alt='Photo de paysage').",
            starter: `<img src="gros-image.jpg" alt="Photo de paysage" />`,
            expectedKeywords: ["<img", "src=", "loading=\"lazy\"", "alt="],
            solution: `<img src="gros-image.jpg" alt="Photo de paysage" loading="lazy" />`,
          },
          keyPoints: [
            "loading='lazy' = chargement différé",
            "rel='preload' = précharge critique",
            "defer/async sur <script>",
          ],
        },
        {
          id: "html-a-4",
          title: "Données structurées (JSON-LD)",
          intro: "Les données structurées aident Google à comprendre votre contenu (rich snippets, knowledge graph).",
          explanation: [
            "Le format recommandé est JSON-LD dans un <script type=\"application/ld+json\">.",
            "Schema.org définit des types : Organization, Person, Article, Product, Event, Recipe, etc.",
            "Bien implémenté, ça vous donne des étoiles, prix, dates dans les résultats Google.",
          ],
          example: {
            language: "html",
            code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Marie Dupont",
  "jobTitle": "Designer",
  "url": "https://marie.com",
  "sameAs": [
    "https://twitter.com/marie",
    "https://github.com/marie"
  ]
}
</script>`,
          },
          quiz: {
            question: "Quel format est recommandé par Google pour les données structurées ?",
            options: ["XML", "Microdata", "JSON-LD", "RDFa"],
            correctIndex: 2,
            explanation: "JSON-LD est le format recommandé par Google. C'est plus simple à écrire et à maintenir que Microdata ou RDFa.",
          },
          writing: {
            prompt: "Écrivez un JSON-LD de type 'Organization' avec name='Mon Studio' et url='https://studio.com'.",
            starter: `<script type="application/ld+json">

</script>`,
            expectedKeywords: ["Organization", "Mon Studio", "studio.com", "@context", "schema.org"],
            solution: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Mon Studio",
  "url": "https://studio.com"
}
</script>`,
          },
          keyPoints: [
            "JSON-LD dans <script type='application/ld+json'>",
            "Schema.org définit les types",
            "Améliore les rich snippets Google",
          ],
        },
        {
          id: "html-a-5",
          title: "Web Components",
          intro: "Les Web Components permettent de créer vos propres balises HTML réutilisables.",
          explanation: [
            "Un Web Component combine 3 technologies : Custom Elements, Shadow DOM, HTML Templates.",
            "Définissez une classe qui étend HTMLElement, puis enregistrez-la avec customElements.define('mon-element', MaClasse).",
            "Le Shadow DOM isole les styles : le CSS interne ne fuit pas et le CSS externe n'affecte pas le composant.",
          ],
          example: {
            language: "html",
            code: `<script>
class MaCard extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = \`
      <style>
        :host { display: block; padding: 16px;
                border: 1px solid #ddd; border-radius: 8px; }
      </style>
      <slot></slot>
    \`;
  }
}
customElements.define('ma-card', MaCard);
</script>

<ma-card>
  <h2>Salut !</h2>
  <p>Je suis dans une Web Component.</p>
</ma-card>`,
          },
          quiz: {
            question: "Qu'est-ce que le Shadow DOM ?",
            options: [
              "Une copie cachée du DOM",
              "Un DOM isolé pour encapsuler styles et structure",
              "Un mode debug de Chrome",
              "Une API de notification",
            ],
            correctIndex: 1,
            explanation: "Le Shadow DOM est un arbre DOM isolé attaché à un élément. Les styles internes ne fuient pas, et les styles externes ne pénètrent pas.",
          },
          writing: {
            prompt: "Définissez un Web Component <hello-world> qui affiche 'Hello !' dans son shadow DOM (en JavaScript).",
            starter: `<script>
class HelloWorld extends HTMLElement {
  connectedCallback() {
    // Votre code ici
  }
}
customElements.define('hello-world', HelloWorld);
</script>

<hello-world></hello-world>`,
            expectedKeywords: ["attachShadow", "Hello", "innerHTML", "customElements.define"],
            solution: `<script>
class HelloWorld extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = '<p>Hello !</p>';
  }
}
customElements.define('hello-world', HelloWorld);
</script>
<hello-world></hello-world>`,
          },
          keyPoints: [
            "Custom Elements = balises personnalisées",
            "Shadow DOM = isolation des styles",
            "customElements.define('nom', Classe)",
          ],
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════
   CSS — 3 niveaux × 5 étapes
   ════════════════════════════════════════════════════════════ */

const CSS_TUTORIAL: TutorialLanguage = {
  id: "css",
  name: "CSS",
  icon: "🎨",
  color: "#06B6D4",
  gradient: "from-cyan-500 to-blue-600",
  description: "Le langage qui rend les pages web belles.",
  category: "frontend",
  heroImage: "https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Pixabay — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "Apprenez à colorer, espacer et mettre en forme.",
      steps: [
        {
          id: "css-b-1",
          title: "Qu'est-ce que CSS ?",
          intro: "CSS (Cascading Style Sheets) contrôle l'apparence : couleurs, polices, espacements, animations.",
          explanation: [
            "HTML structure, CSS embellit. Une règle CSS = un sélecteur + un bloc de propriétés.",
            "On lie un fichier CSS au HTML avec <link rel=\"stylesheet\" href=\"style.css\" />.",
            "Chaque propriété s'écrit propriété: valeur; (point-virgule à la fin).",
          ],
          example: {
            language: "css",
            code: `h1 {
  color: tomato;
  font-size: 32px;
  text-align: center;
}`,
          },
          quiz: {
            question: "Que signifie CSS ?",
            options: [
              "Computer Style Sheets",
              "Creative Style System",
              "Cascading Style Sheets",
              "Custom Site Styles",
            ],
            correctIndex: 2,
            explanation: "CSS = Cascading Style Sheets. 'Cascading' fait référence à la cascade : plusieurs règles peuvent s'appliquer, avec un ordre de priorité.",
          },
          writing: {
            prompt: "Écrivez une règle CSS qui rend tous les <p> rouges (color: red).",
            starter: ``,
            expectedKeywords: ["p", "{", "color", "red", "}"],
            solution: `p {
  color: red;
}`,
          },
          keyPoints: [
            "CSS = Cascading Style Sheets",
            "Une règle : sélecteur { propriété: valeur; }",
            "Liée au HTML via <link rel='stylesheet'>",
          ],
        },
        {
          id: "css-b-2",
          title: "Sélecteurs de base",
          intro: "Un sélecteur cible des éléments HTML pour leur appliquer des styles.",
          explanation: [
            "Sélecteur d'élément : `p` cible tous les <p>.",
            "Sélecteur de classe : `.btn` cible les éléments avec class=\"btn\".",
            "Sélecteur d'identifiant : `#logo` cible l'élément avec id=\"logo\" (unique).",
            "Sélecteur descendant : `article p` cible les <p> à l'intérieur d'un <article>.",
          ],
          example: {
            language: "css",
            code: `/* Tous les paragraphes */
p { line-height: 1.6; }

/* Les éléments avec class="card" */
.card { background: white; padding: 20px; }

/* L'élément avec id="header" */
#header { background: navy; }

/* Les <a> à l'intérieur d'une nav */
nav a { color: white; }`,
          },
          quiz: {
            question: "Quel caractère désigne une classe en CSS ?",
            options: ["#", "@", ".", "&"],
            correctIndex: 2,
            explanation: ". (point) pour une classe, # pour un id, @ pour les règles @media/@keyframes.",
          },
          writing: {
            prompt: "Écrivez une règle qui donne un fond bleu (#3b82f6) à tous les éléments avec la classe 'btn'.",
            starter: ``,
            expectedKeywords: [".btn", "background", "#3b82f6"],
            solution: `.btn {
  background: #3b82f6;
}`,
          },
          keyPoints: [
            ". = classe, # = id, sans préfixe = balise",
            "Espace entre sélecteurs = descendant",
            "Plusieurs sélecteurs séparés par virgule",
          ],
        },
        {
          id: "css-b-3",
          title: "Couleurs et fonds",
          intro: "Le web utilise plusieurs formats de couleurs et une propriété puissante : background.",
          explanation: [
            "Formats : nom (red), HEX (#ff0000), RGB (rgb(255,0,0)), RGBA (avec alpha pour la transparence), HSL.",
            "background-color : couleur de fond. background-image : image de fond. background : raccourci pour tout.",
            "Les dégradés s'écrivent avec linear-gradient() ou radial-gradient().",
          ],
          example: {
            language: "css",
            code: `.card {
  background-color: #fff5e6;
  color: #1a1a1a;
}

.button {
  background: linear-gradient(135deg, #22d3ee, #a855f7);
  color: white;
}

.banner {
  background-image: url('photo.jpg');
  background-size: cover;
  background-position: center;
}`,
          },
          quiz: {
            question: "Quel format permet d'avoir une couleur transparente ?",
            options: ["#ff0000", "rgb(255,0,0)", "rgba(255,0,0,0.5)", "red"],
            correctIndex: 2,
            explanation: "RGBA ajoute un canal alpha (0 = transparent, 1 = opaque). HSLA fait la même chose en HSL.",
          },
          writing: {
            prompt: "Créez une classe .hero avec un dégradé linéaire de cyan (#22d3ee) à violet (#a855f7) à 135°.",
            starter: ``,
            expectedKeywords: [".hero", "linear-gradient", "135deg", "#22d3ee", "#a855f7"],
            solution: `.hero {
  background: linear-gradient(135deg, #22d3ee, #a855f7);
}`,
          },
          keyPoints: [
            "Formats : nom, HEX, RGB, RGBA, HSL",
            "RGBA = avec transparence",
            "linear-gradient() pour les dégradés",
          ],
        },
        {
          id: "css-b-4",
          title: "Box model (modèle de boîte)",
          intro: "Chaque élément HTML est une boîte composée de 4 zones : content, padding, border, margin.",
          explanation: [
            "padding = espace INTÉRIEUR (entre le contenu et la bordure).",
            "border = la bordure elle-même.",
            "margin = espace EXTÉRIEUR (entre la bordure et les autres éléments).",
            "Avec box-sizing: border-box, padding et border sont inclus dans width/height. C'est plus intuitif.",
          ],
          example: {
            language: "css",
            code: `.card {
  width: 300px;
  padding: 20px;          /* intérieur */
  border: 2px solid #ccc;
  margin: 16px auto;      /* extérieur, centré horizontalement */

  box-sizing: border-box; /* width inclut padding + border */
}`,
          },
          quiz: {
            question: "Quelle propriété crée un espace EXTÉRIEUR à la bordure ?",
            options: ["padding", "border-spacing", "margin", "outline"],
            correctIndex: 2,
            explanation: "margin = espace extérieur. padding = espace intérieur. Astuce mnémonique : padding 'rembourre' l'intérieur.",
          },
          writing: {
            prompt: "Créez une classe .box avec : padding 16px, bordure 1px solid black, et margin 8px.",
            starter: ``,
            expectedKeywords: [".box", "padding", "16px", "border", "solid", "margin", "8px"],
            solution: `.box {
  padding: 16px;
  border: 1px solid black;
  margin: 8px;
}`,
          },
          keyPoints: [
            "padding = intérieur, margin = extérieur",
            "border entre les deux",
            "box-sizing: border-box recommandé",
          ],
        },
        {
          id: "css-b-5",
          title: "Typographie",
          intro: "Une bonne typographie rend votre site agréable à lire.",
          explanation: [
            "font-family : la police. Liste plusieurs en cas d'indisponibilité : 'Inter', sans-serif.",
            "font-size : taille (px, em, rem). rem = relatif à la racine, recommandé pour l'accessibilité.",
            "font-weight : graisse (400 normal, 700 bold). line-height : hauteur de ligne (1.6 confortable).",
            "Importez Google Fonts via <link> dans le <head>.",
          ],
          example: {
            language: "css",
            code: `body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #1a1a1a;
}

h1 {
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}`,
          },
          quiz: {
            question: "Quelle valeur de line-height est confortable pour la lecture ?",
            options: ["1.0", "1.2", "1.6", "3.0"],
            correctIndex: 2,
            explanation: "1.5-1.7 est l'idéal pour la lecture longue. 1.0 = lignes collées, 3.0 = trop espacé.",
          },
          writing: {
            prompt: "Stylisez le body avec font-family 'Inter, sans-serif', font-size 16px, line-height 1.6.",
            starter: ``,
            expectedKeywords: ["body", "font-family", "Inter", "font-size", "16px", "line-height", "1.6"],
            solution: `body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.6;
}`,
          },
          keyPoints: [
            "font-family avec fallback",
            "rem > em > px pour l'accessibilité",
            "line-height: 1.6 confortable",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "Flexbox, Grid, animations et responsive design.",
      steps: [
        {
          id: "css-i-1",
          title: "Flexbox (en 5 minutes)",
          intro: "Flexbox aligne et distribue les éléments d'une seule dimension (ligne OU colonne).",
          explanation: [
            "Sur le PARENT : display: flex; ses enfants deviennent des items.",
            "justify-content gère l'axe principal (horizontal par défaut).",
            "align-items gère l'axe perpendiculaire.",
            "gap ajoute des espaces entre les items (plus besoin de margin !).",
          ],
          example: {
            language: "css",
            code: `.navbar {
  display: flex;
  justify-content: space-between; /* logo à gauche, menu à droite */
  align-items: center;            /* alignés verticalement */
  gap: 16px;
  padding: 16px 32px;
}`,
          },
          quiz: {
            question: "Quelle propriété centre des items horizontalement dans un flex container (direction row) ?",
            options: ["align-items: center", "justify-content: center", "text-align: center", "place-items: center"],
            correctIndex: 1,
            explanation: "justify-content gère l'axe principal (horizontal en row). align-items gère l'axe perpendiculaire.",
          },
          writing: {
            prompt: "Faites un container flex qui centre ses enfants horizontalement et verticalement, avec un gap de 12px.",
            starter: `.container {
  display: flex;

}`,
            expectedKeywords: ["display: flex", "justify-content: center", "align-items: center", "gap: 12px"],
            solution: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}`,
          },
          keyPoints: [
            "display: flex sur le parent",
            "justify-content = axe principal",
            "align-items = axe perpendiculaire",
          ],
        },
        {
          id: "css-i-2",
          title: "CSS Grid",
          intro: "Grid gère la mise en page en 2 dimensions (lignes ET colonnes). Plus puissant que Flexbox pour les grilles.",
          explanation: [
            "display: grid sur le parent. Puis grid-template-columns pour définir les colonnes.",
            "fr = fraction de l'espace disponible. repeat() évite la répétition.",
            "minmax(min, max) définit une taille flexible. auto-fit + minmax = responsive sans media queries !",
            "gap = espace entre les cellules (lignes ET colonnes).",
          ],
          example: {
            language: "css",
            code: `/* Grille fixe 3 colonnes égales */
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}

/* Responsive magique */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}`,
          },
          quiz: {
            question: "Que fait repeat(auto-fit, minmax(200px, 1fr)) ?",
            options: [
              "Crée 200 colonnes",
              "Crée autant de colonnes que possible, chacune min 200px",
              "Crée une seule colonne de 200px",
              "Crée 2 colonnes de 200px",
            ],
            correctIndex: 1,
            explanation: "auto-fit ajoute autant de colonnes que possible, chacune entre 200px (min) et 1fr (max). C'est LA recette responsive.",
          },
          writing: {
            prompt: "Créez .grid avec display grid, 4 colonnes égales (repeat 4 1fr), gap 16px.",
            starter: `.grid {

}`,
            expectedKeywords: ["display: grid", "grid-template-columns", "repeat(4", "1fr", "gap: 16px"],
            solution: `.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}`,
          },
          keyPoints: [
            "display: grid pour le parent",
            "grid-template-columns définit les colonnes",
            "auto-fit + minmax = responsive magique",
          ],
        },
        {
          id: "css-i-3",
          title: "Transitions et animations",
          intro: "Les transitions rendent vos interactions fluides et agréables.",
          explanation: [
            "transition anime un changement de propriété : transition: all 0.3s ease;",
            "Sur :hover, :focus ou autre état, le navigateur anime le changement automatiquement.",
            "Pour des animations plus complexes (boucles, étapes), utilisez @keyframes + animation.",
          ],
          example: {
            language: "css",
            code: `/* Transition simple */
.btn {
  background: blue;
  transition: all 0.3s ease;
}
.btn:hover {
  background: navy;
  transform: scale(1.05);
}

/* Animation en boucle */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.1); }
}
.icon {
  animation: pulse 2s ease-in-out infinite;
}`,
          },
          quiz: {
            question: "Quelle propriété définit la durée d'une transition ?",
            options: ["duration", "timing", "transition-duration", "speed"],
            correctIndex: 2,
            explanation: "transition-duration définit la durée (ou directement transition: all 0.3s ease en raccourci).",
          },
          writing: {
            prompt: "Créez .card avec transition all 0.3s ease, puis .card:hover qui transform: translateY(-5px).",
            starter: ``,
            expectedKeywords: [".card", "transition", "0.3s", "ease", ":hover", "transform", "translateY", "-5px"],
            solution: `.card {
  transition: all 0.3s ease;
}
.card:hover {
  transform: translateY(-5px);
}`,
          },
          keyPoints: [
            "transition: propriété durée easing;",
            "@keyframes + animation pour boucles",
            "transform > top/left pour la performance",
          ],
        },
        {
          id: "css-i-4",
          title: "Responsive design",
          intro: "Un site moderne doit être beau sur mobile, tablette et desktop.",
          explanation: [
            "Approche mobile-first : écrire les styles pour mobile, puis adapter avec @media (min-width: ...) pour les écrans plus grands.",
            "Breakpoints courants : 640px (sm), 768px (md), 1024px (lg), 1280px (xl).",
            "Toujours ajouter <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /> dans le <head>.",
            "Utilisez des unités relatives (rem, %, vw/vh) plutôt que px pour la fluidité.",
          ],
          example: {
            language: "css",
            code: `/* Mobile par défaut */
.container { padding: 16px; }
.grid { grid-template-columns: 1fr; }

/* Tablette */
@media (min-width: 768px) {
  .container { padding: 32px; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}`,
          },
          quiz: {
            question: "Quelle est la philosophie 'mobile-first' ?",
            options: [
              "Tester sur mobile en premier",
              "Écrire d'abord les styles mobiles, puis adapter pour grands écrans",
              "Cacher les éléments sur desktop",
              "Faire des sites uniquement pour mobile",
            ],
            correctIndex: 1,
            explanation: "Mobile-first signifie partir du plus contraint (mobile) puis ajouter avec @media (min-width:...). C'est plus simple et plus performant.",
          },
          writing: {
            prompt: "Écrivez une media query qui passe .grid à 2 colonnes (repeat 2 1fr) à partir de 768px.",
            starter: ``,
            expectedKeywords: ["@media", "min-width", "768px", ".grid", "grid-template-columns", "repeat(2", "1fr"],
            solution: `@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}`,
          },
          keyPoints: [
            "Mobile-first avec min-width",
            "Toujours meta viewport",
            "Unités relatives (rem, %)",
          ],
        },
        {
          id: "css-i-5",
          title: "Variables CSS (custom properties)",
          intro: "Les variables CSS rendent votre code maintenable et permettent un theming dynamique.",
          explanation: [
            "Définissez vos variables dans :root pour qu'elles soient globales : --color-primary: #22d3ee;",
            "Utilisez-les avec var() : color: var(--color-primary);",
            "Avantage majeur : modifiables en JavaScript (parfait pour un dark mode) !",
            "Vous pouvez aussi définir des variables sur n'importe quel sélecteur, héritées par les enfants.",
          ],
          example: {
            language: "css",
            code: `:root {
  --color-primary: #22d3ee;
  --color-text: #1a1410;
  --space-md: 16px;
  --radius: 12px;
}

.btn {
  background: var(--color-primary);
  color: white;
  padding: var(--space-md);
  border-radius: var(--radius);
}

/* Dark mode */
[data-theme="dark"] {
  --color-text: #f5f5f5;
}`,
          },
          quiz: {
            question: "Comment utilise-t-on une variable CSS appelée --main-color ?",
            options: [
              "$main-color",
              "@main-color",
              "var(--main-color)",
              "@var(main-color)",
            ],
            correctIndex: 2,
            explanation: "var(--main-color) — la fonction var() lit la valeur de la variable CSS.",
          },
          writing: {
            prompt: "Définissez dans :root une variable --brand: #ec4899, puis utilisez-la pour la couleur du .title.",
            starter: ``,
            expectedKeywords: [":root", "--brand", "#ec4899", ".title", "color", "var(--brand)"],
            solution: `:root {
  --brand: #ec4899;
}
.title {
  color: var(--brand);
}`,
          },
          keyPoints: [
            "Variables dans :root pour global",
            "Utilisation avec var(--nom)",
            "Modifiables en JS = parfait pour dark mode",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "Techniques modernes : container queries, :has(), subgrid, fluid type.",
      steps: [
        {
          id: "css-a-1",
          title: "Sélecteur :has() (le 'parent selector')",
          intro: ":has() permet de styliser un élément selon ses enfants. C'est révolutionnaire !",
          explanation: [
            "Pendant 25 ans, CSS ne permettait pas de cibler un parent selon ses enfants. :has() change tout.",
            ".card:has(img) cible les .card qui contiennent une <img>.",
            "form:has(input:invalid) cible les formulaires contenant un champ invalide.",
            "Supporté par Chrome, Safari, Firefox depuis 2023.",
          ],
          example: {
            language: "css",
            code: `/* Une card qui contient une image a un fond différent */
.card:has(img) {
  background: #f5f5f5;
}

/* Un body sans .modal ouverte autorise le scroll */
body:not(:has(.modal-open)) {
  overflow: auto;
}

/* Form qui contient un champ vérifié */
form:has(input:checked) .submit {
  opacity: 1;
}`,
          },
          quiz: {
            question: "Que fait .card:has(img) ?",
            options: [
              "Cible les images dans .card",
              "Cible les .card qui contiennent au moins une image",
              "Cible les images comme cards",
              "Ne fait rien",
            ],
            correctIndex: 1,
            explanation: ":has() inverse la relation : on cible le parent en fonction des enfants. .card:has(img) = les .card contenant une img.",
          },
          writing: {
            prompt: "Écrivez un sélecteur qui cible les <article> contenant un <h2>, et donne padding 24px.",
            starter: ``,
            expectedKeywords: ["article", ":has(", "h2", "padding", "24px"],
            solution: `article:has(h2) {
  padding: 24px;
}`,
          },
          keyPoints: [
            ":has() = sélectionner un parent",
            "Supporté par tous les navigateurs modernes",
            "Combinez avec :not() pour de la logique",
          ],
        },
        {
          id: "css-a-2",
          title: "Container queries",
          intro: "Au lieu de regarder la taille de l'écran, regardez la taille du conteneur. C'est la révolution responsive.",
          explanation: [
            "Les media queries réagissent au viewport. Les container queries réagissent au PARENT de l'élément.",
            "Étape 1 : déclarer un container avec container-type: inline-size sur le parent.",
            "Étape 2 : utiliser @container (min-width: ...) pour appliquer des styles.",
            "Permet de créer des composants vraiment réutilisables, qui s'adaptent à leur contexte.",
          ],
          example: {
            language: "css",
            code: `/* Déclarer le container */
.card {
  container-type: inline-size;
  container-name: card;
}

/* Adapter selon la LARGEUR DU CONTAINER */
@container card (min-width: 400px) {
  .card-content {
    display: grid;
    grid-template-columns: 100px 1fr;
    gap: 16px;
  }
}`,
          },
          quiz: {
            question: "Pourquoi utiliser des container queries plutôt que des media queries ?",
            options: [
              "C'est plus rapide",
              "Pour faire des composants qui s'adaptent à leur conteneur, pas au viewport",
              "Pour mieux SEO",
              "Les media queries sont obsolètes",
            ],
            correctIndex: 1,
            explanation: "Les container queries permettent à un composant de s'adapter à la place qu'il a (sidebar, full-width, etc.), pas seulement à la taille de l'écran.",
          },
          writing: {
            prompt: "Déclarez .panel comme container (inline-size), puis @container (min-width: 600px) qui passe .panel-title à font-size 2rem.",
            starter: ``,
            expectedKeywords: [".panel", "container-type", "inline-size", "@container", "min-width", "600px", "font-size", "2rem"],
            solution: `.panel {
  container-type: inline-size;
}
@container (min-width: 600px) {
  .panel-title {
    font-size: 2rem;
  }
}`,
          },
          keyPoints: [
            "container-type: inline-size sur le parent",
            "@container pour les règles",
            "Composants vraiment réutilisables",
          ],
        },
        {
          id: "css-a-3",
          title: "Typographie fluide avec clamp()",
          intro: "Une seule règle pour une taille de texte qui s'adapte à toutes les tailles d'écran.",
          explanation: [
            "clamp(min, preferred, max) retourne preferred, sauf si < min ou > max.",
            "Combiné avec vw (1% du viewport width), on obtient une taille fluide sans media queries.",
            "Exemple : clamp(1.5rem, 2vw + 1rem, 3rem) = entre 1.5 et 3 rem, s'adapte selon l'écran.",
          ],
          example: {
            language: "css",
            code: `h1 {
  /* Fluide entre 2rem (mobile) et 4rem (desktop) */
  font-size: clamp(2rem, 1rem + 4vw, 4rem);
  line-height: 1.1;
}

.container {
  /* Padding fluide entre 16px et 64px */
  padding: clamp(1rem, 5vw, 4rem);
}`,
          },
          quiz: {
            question: "Que retourne clamp(10px, 20px, 30px) ?",
            options: ["10px", "20px", "30px", "60px"],
            correctIndex: 1,
            explanation: "clamp() retourne la valeur centrale (preferred) sauf si elle dépasse les bornes. 20px est entre 10 et 30, donc retourné.",
          },
          writing: {
            prompt: "Définissez .hero-title avec font-size fluide clamp(2rem, 5vw, 5rem) et line-height 1.1.",
            starter: ``,
            expectedKeywords: [".hero-title", "font-size", "clamp(", "2rem", "5vw", "5rem", "line-height"],
            solution: `.hero-title {
  font-size: clamp(2rem, 5vw, 5rem);
  line-height: 1.1;
}`,
          },
          keyPoints: [
            "clamp(min, preferred, max)",
            "Combiné avec vw = fluide sans media queries",
            "Idéal pour titres et paddings",
          ],
        },
        {
          id: "css-a-4",
          title: "Subgrid",
          intro: "Subgrid permet à un enfant d'hériter de la grille de son parent. Indispensable pour les designs alignés.",
          explanation: [
            "Avant subgrid, si on imbriquait des grilles, les enfants ne pouvaient pas s'aligner avec les colonnes du parent.",
            "grid-template-columns: subgrid; sur un enfant lui dit : utilise les colonnes du parent.",
            "Parfait pour des grilles de cards où le titre, le sous-titre et le bouton sont alignés horizontalement entre cards.",
          ],
          example: {
            language: "css",
            code: `.parent-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  display: grid;
  /* Hérite des colonnes du parent */
  grid-template-rows: subgrid;
  grid-row: span 3;
}

/* Ainsi tous les titres seront alignés
   entre les différentes cards */`,
          },
          quiz: {
            question: "À quoi sert subgrid ?",
            options: [
              "Créer une grille dans une grille",
              "Permettre à un enfant d'utiliser les pistes (colonnes/lignes) du parent",
              "Diviser une cellule en sous-cellules",
              "Optimiser les performances",
            ],
            correctIndex: 1,
            explanation: "subgrid permet à un grid imbriqué d'hériter des colonnes (ou lignes) du parent, pour aligner les éléments à travers différentes 'sous-grilles'.",
          },
          writing: {
            prompt: "Déclarez .card en display grid avec grid-template-rows: subgrid et grid-row: span 3.",
            starter: `.card {

}`,
            expectedKeywords: [".card", "display: grid", "grid-template-rows", "subgrid", "grid-row", "span 3"],
            solution: `.card {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 3;
}`,
          },
          keyPoints: [
            "subgrid hérite des pistes du parent",
            "Sur grid-template-rows ou columns",
            "Aligne les éléments entre cards",
          ],
        },
        {
          id: "css-a-5",
          title: "View Transitions API",
          intro: "Une nouvelle API CSS native pour des transitions de page magiques (comme dans les apps mobiles).",
          explanation: [
            "L'API View Transitions permet d'animer le passage d'un état du DOM à un autre, en JavaScript ou via la nav.",
            "On marque des éléments avec view-transition-name pour qu'ils soient 'partagés' entre les états.",
            "Le navigateur capture des snapshots et anime automatiquement entre les deux.",
          ],
          example: {
            language: "css",
            code: `/* Marquer un élément comme partagé entre vues */
.hero-image {
  view-transition-name: hero;
}

/* Personnaliser l'animation */
::view-transition-old(hero),
::view-transition-new(hero) {
  animation-duration: 0.5s;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* En JS */
/* document.startViewTransition(() => updateDOM()); */`,
          },
          quiz: {
            question: "À quoi sert view-transition-name ?",
            options: [
              "Nommer la transition pour la debugger",
              "Marquer un élément comme partagé entre deux vues",
              "Définir la durée",
              "Désactiver les transitions",
            ],
            correctIndex: 1,
            explanation: "view-transition-name identifie un élément à animer entre deux vues. Le même nom sur ancienne et nouvelle vue crée la transition.",
          },
          writing: {
            prompt: "Donnez à .product-image le nom de transition 'product'.",
            starter: `.product-image {

}`,
            expectedKeywords: [".product-image", "view-transition-name", "product"],
            solution: `.product-image {
  view-transition-name: product;
}`,
          },
          keyPoints: [
            "view-transition-name marque les éléments",
            "::view-transition-old/new pour customiser",
            "API moderne (Chrome, Safari)",
          ],
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════
   JavaScript — 3 niveaux × 5 étapes
   ════════════════════════════════════════════════════════════ */

const JS_TUTORIAL: TutorialLanguage = {
  id: "javascript",
  name: "JavaScript",
  icon: "⚡",
  color: "#F7DF1E",
  gradient: "from-yellow-400 to-amber-600",
  description: "Le langage qui donne vie à vos pages web.",
  category: "frontend",
  heroImage: "https://images.pexels.com/photos/4218883/pexels-photo-4218883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Paras Katwal — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "Variables, fonctions, conditions : les fondamentaux.",
      steps: [
        {
          id: "js-b-1",
          title: "Variables : let, const, var",
          intro: "Une variable, c'est un nom pour stocker une valeur. JavaScript en a 3 types de déclaration.",
          explanation: [
            "const : variable constante, ne peut pas être réassignée. C'est le choix par défaut moderne.",
            "let : variable modifiable. À utiliser quand vous savez que la valeur va changer.",
            "var : ancien mot-clé, à éviter aujourd'hui (problèmes de portée).",
            "Un nom de variable doit commencer par une lettre, _ ou $. Pas d'espace ni de caractères spéciaux.",
          ],
          example: {
            language: "javascript",
            code: `const PI = 3.14;           // ne change jamais
let score = 0;             // peut changer
score = 10;                // OK
// PI = 4;                 // ❌ Erreur : Assignment to constant

const name = "Marie";
console.log(\`Bonjour \${name} !\`); // Template string`,
          },
          quiz: {
            question: "Quelle déclaration utiliser pour une valeur qui ne changera jamais ?",
            options: ["var", "let", "const", "static"],
            correctIndex: 2,
            explanation: "const = constante. À utiliser par défaut. Ne réassignez à let que si vous savez que la valeur va changer.",
          },
          writing: {
            prompt: "Créez une constante `firstName` avec votre prénom, puis affichez-la dans la console.",
            starter: ``,
            expectedKeywords: ["const", "firstName", "console.log"],
            solution: `const firstName = "Marie";
console.log(firstName);`,
          },
          keyPoints: [
            "const par défaut, let si modifiable",
            "var = à éviter",
            "Templates strings avec backticks et ${...}",
          ],
        },
        {
          id: "js-b-2",
          title: "Types de données",
          intro: "JavaScript a 7 types primitifs : string, number, boolean, null, undefined, bigint, symbol.",
          explanation: [
            "string : chaîne de caractères. Entre guillemets simples ', doubles \" ou backticks `.",
            "number : tous les nombres (entiers, décimaux, négatifs). Pas de int/float séparés.",
            "boolean : true ou false.",
            "undefined : variable déclarée mais sans valeur. null : valeur intentionnelle = 'rien'.",
            "typeof permet de vérifier le type d'une valeur.",
          ],
          example: {
            language: "javascript",
            code: `const name = "Marie";          // string
const age = 28;                // number
const isActive = true;         // boolean
let nickname;                  // undefined
const empty = null;            // null

console.log(typeof name);     // "string"
console.log(typeof age);      // "number"
console.log(typeof isActive); // "boolean"`,
          },
          quiz: {
            question: "Quel sera le résultat de typeof 42 ?",
            options: ["'integer'", "'number'", "'float'", "'numeric'"],
            correctIndex: 1,
            explanation: "JavaScript n'a qu'un type pour les nombres : 'number'. Pas de distinction int/float.",
          },
          writing: {
            prompt: "Déclarez 3 constantes : pseudo (string), age (number), isPremium (boolean), puis affichez leurs types avec typeof.",
            starter: ``,
            expectedKeywords: ["const", "pseudo", "age", "isPremium", "typeof", "console.log"],
            solution: `const pseudo = "marie_dev";
const age = 28;
const isPremium = true;
console.log(typeof pseudo);    // "string"
console.log(typeof age);       // "number"
console.log(typeof isPremium); // "boolean"`,
          },
          keyPoints: [
            "string, number, boolean, null, undefined",
            "typeof pour vérifier le type",
            "Pas de distinction int/float",
          ],
        },
        {
          id: "js-b-3",
          title: "Conditions : if / else / else if",
          intro: "Les conditions permettent à votre programme de prendre des décisions.",
          explanation: [
            "if (condition) { ... } : exécute le bloc si la condition est vraie.",
            "else { ... } : exécute si la condition est fausse.",
            "else if (condition2) : pour tester plusieurs cas.",
            "Opérateur ternaire : `condition ? siVrai : siFaux` pour une expression courte.",
            "=== compare strictement (valeur ET type), == est plus laxiste (à éviter).",
          ],
          example: {
            language: "javascript",
            code: `const age = 18;

if (age >= 18) {
  console.log("Majeur");
} else if (age >= 13) {
  console.log("Adolescent");
} else {
  console.log("Enfant");
}

// Ternaire équivalent (court)
const statut = age >= 18 ? "majeur" : "mineur";`,
          },
          quiz: {
            question: "Quel opérateur de comparaison est le plus strict ?",
            options: ["=", "==", "===", "!="],
            correctIndex: 2,
            explanation: "=== compare valeur ET type (1 === '1' est false). == convertit avant comparaison (1 == '1' est true). Préférez toujours ===.",
          },
          writing: {
            prompt: "Écrivez un if/else : si la variable `note` >= 10, affiche 'Validé', sinon 'À retravailler'.",
            starter: `const note = 12;

`,
            expectedKeywords: ["if", "note", ">=", "10", "console.log", "Validé", "else", "À retravailler"],
            solution: `const note = 12;
if (note >= 10) {
  console.log("Validé");
} else {
  console.log("À retravailler");
}`,
          },
          keyPoints: [
            "if/else if/else pour les décisions",
            "Toujours préférer === à ==",
            "Ternaire = forme courte",
          ],
        },
        {
          id: "js-b-4",
          title: "Boucles : for et while",
          intro: "Les boucles permettent de répéter une action plusieurs fois.",
          explanation: [
            "for (init; condition; incrément) : la boucle classique, pour un nombre connu de répétitions.",
            "while (condition) : tant que la condition est vraie. Attention aux boucles infinies !",
            "for...of : pour parcourir un tableau ou itérable.",
            "break sort de la boucle. continue passe à l'itération suivante.",
          ],
          example: {
            language: "javascript",
            code: `// Boucle for classique
for (let i = 1; i <= 5; i++) {
  console.log(\`Tour \${i}\`);
}

// for...of pour les tableaux
const fruits = ["pomme", "banane", "cerise"];
for (const fruit of fruits) {
  console.log(fruit);
}

// while
let count = 0;
while (count < 3) {
  console.log("Encore !");
  count++;
}`,
          },
          quiz: {
            question: "Quel mot-clé sort immédiatement d'une boucle ?",
            options: ["exit", "stop", "break", "return"],
            correctIndex: 2,
            explanation: "break sort de la boucle. continue saute à l'itération suivante. return sort de la fonction entière.",
          },
          writing: {
            prompt: "Écrivez une boucle for qui affiche les nombres de 1 à 5.",
            starter: ``,
            expectedKeywords: ["for", "let i", "i <= 5", "i++", "console.log"],
            solution: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
          },
          keyPoints: [
            "for pour itérations comptées",
            "while pour conditions",
            "for...of pour les tableaux",
          ],
        },
        {
          id: "js-b-5",
          title: "Fonctions",
          intro: "Une fonction est un bloc de code réutilisable qui peut prendre des paramètres et retourner une valeur.",
          explanation: [
            "function nom(params) { ... return valeur; } : déclaration classique.",
            "Arrow function : const nom = (params) => valeur; — syntaxe moderne plus concise.",
            "Une fonction peut avoir 0, 1 ou plusieurs paramètres.",
            "return renvoie une valeur. Sans return explicite, la fonction retourne undefined.",
          ],
          example: {
            language: "javascript",
            code: `// Déclaration classique
function greet(name) {
  return \`Bonjour \${name} !\`;
}

// Arrow function (équivalent)
const greetArrow = (name) => \`Bonjour \${name} !\`;

console.log(greet("Marie"));      // "Bonjour Marie !"
console.log(greetArrow("Tom"));   // "Bonjour Tom !"

// Plusieurs paramètres
const add = (a, b) => a + b;
console.log(add(2, 3)); // 5`,
          },
          quiz: {
            question: "Que retourne une fonction sans instruction return ?",
            options: ["null", "0", "undefined", "Une erreur"],
            correctIndex: 2,
            explanation: "Sans return explicite, toute fonction retourne undefined par défaut.",
          },
          writing: {
            prompt: "Écrivez une arrow function `double(n)` qui retourne n × 2. Testez-la avec 5.",
            starter: ``,
            expectedKeywords: ["const double", "=>", "return", "* 2", "console.log", "double(5)"],
            solution: `const double = (n) => n * 2;
console.log(double(5)); // 10`,
          },
          keyPoints: [
            "function ou arrow function",
            "return = valeur de sortie",
            "Sans return = undefined",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "Tableaux, objets, DOM et événements.",
      steps: [
        {
          id: "js-i-1",
          title: "Tableaux et méthodes",
          intro: "Un tableau stocke une liste ordonnée de valeurs. JS a des méthodes super puissantes pour les manipuler.",
          explanation: [
            "Création : const nums = [1, 2, 3]; — index commence à 0.",
            ".push() ajoute à la fin, .pop() retire le dernier, .shift()/.unshift() pour le début.",
            ".map() transforme chaque élément, .filter() garde ceux qui passent un test, .reduce() agrège en une valeur.",
            "Ces méthodes ne modifient pas l'original (immuables) : elles retournent un nouveau tableau.",
          ],
          example: {
            language: "javascript",
            code: `const nums = [1, 2, 3, 4, 5];

// map : transforme chaque élément
const doubled = nums.map((n) => n * 2);
// [2, 4, 6, 8, 10]

// filter : garde ceux qui passent le test
const evens = nums.filter((n) => n % 2 === 0);
// [2, 4]

// reduce : réduit à une seule valeur
const sum = nums.reduce((total, n) => total + n, 0);
// 15`,
          },
          quiz: {
            question: "Que retourne [1, 2, 3].map(n => n * 10) ?",
            options: ["[1, 2, 3]", "[10, 20, 30]", "60", "30"],
            correctIndex: 1,
            explanation: ".map() applique la fonction à chaque élément et retourne un NOUVEAU tableau avec les résultats. Original inchangé.",
          },
          writing: {
            prompt: "À partir de `const prices = [10, 25, 30]`, créez `total` avec reduce qui additionne tous les prix.",
            starter: `const prices = [10, 25, 30];
const total = `,
            expectedKeywords: ["prices.reduce", "(total", "+", "0"],
            solution: `const prices = [10, 25, 30];
const total = prices.reduce((sum, p) => sum + p, 0);
console.log(total); // 65`,
          },
          keyPoints: [
            "Index commence à 0",
            ".map() transforme, .filter() sélectionne, .reduce() agrège",
            "Méthodes immuables (nouveau tableau)",
          ],
        },
        {
          id: "js-i-2",
          title: "Objets",
          intro: "Un objet est une collection de paires clé/valeur. C'est la structure de données la plus utilisée en JS.",
          explanation: [
            "Création : const user = { name: 'Marie', age: 28 };",
            "Accès : user.name ou user['name'].",
            "Ajout/modification : user.email = 'marie@x.com'.",
            "Méthodes : ce sont des fonctions stockées dans un objet. Utilisez this pour accéder aux autres propriétés.",
          ],
          example: {
            language: "javascript",
            code: `const user = {
  name: "Marie",
  age: 28,
  hobbies: ["dessin", "voyage"],
  greet() {
    return \`Salut, je suis \${this.name}\`;
  },
};

console.log(user.name);        // "Marie"
console.log(user.hobbies[0]);  // "dessin"
console.log(user.greet());     // "Salut, je suis Marie"

// Ajout / modif
user.email = "marie@example.com";
user.age = 29;`,
          },
          quiz: {
            question: "Dans une méthode d'objet, à quoi fait référence `this` ?",
            options: [
              "À la variable globale",
              "À l'objet contenant la méthode",
              "À undefined",
              "Au paramètre",
            ],
            correctIndex: 1,
            explanation: "Dans une méthode, this fait référence à l'objet qui contient la méthode. Permet d'accéder aux autres propriétés.",
          },
          writing: {
            prompt: "Créez un objet `book` avec title='1984', author='Orwell', et une méthode info() qui retourne `${title} par ${author}`.",
            starter: ``,
            expectedKeywords: ["const book", "title", "1984", "author", "Orwell", "info", "this.title", "this.author"],
            solution: `const book = {
  title: "1984",
  author: "Orwell",
  info() {
    return \`\${this.title} par \${this.author}\`;
  },
};
console.log(book.info());`,
          },
          keyPoints: [
            "{ clé: valeur, clé2: valeur2 }",
            "Accès via . ou []",
            "this dans une méthode = l'objet",
          ],
        },
        {
          id: "js-i-3",
          title: "Le DOM",
          intro: "Le DOM (Document Object Model) est la représentation programmable de votre page HTML.",
          explanation: [
            "document.querySelector(selector) renvoie le PREMIER élément qui matche un sélecteur CSS.",
            "document.querySelectorAll(selector) renvoie TOUS les éléments (en NodeList, itérable).",
            ".textContent change le texte. .innerHTML change le HTML (attention XSS !).",
            ".classList.add/remove/toggle pour manipuler les classes CSS.",
          ],
          example: {
            language: "javascript",
            code: `// Sélection
const title = document.querySelector("h1");
const items = document.querySelectorAll(".item");

// Modification
title.textContent = "Nouveau titre";
title.style.color = "tomato";

// Classes
title.classList.add("highlight");
title.classList.toggle("dark-mode");

// Création d'élément
const newItem = document.createElement("li");
newItem.textContent = "Nouvel élément";
document.querySelector("ul").appendChild(newItem);`,
          },
          quiz: {
            question: "Quelle méthode sélectionne le PREMIER élément matchant un sélecteur ?",
            options: [
              "document.querySelectorAll",
              "document.getElementByClass",
              "document.querySelector",
              "document.find",
            ],
            correctIndex: 2,
            explanation: "querySelector() renvoie le premier match. querySelectorAll() renvoie tous les matches en NodeList.",
          },
          writing: {
            prompt: "Sélectionnez le premier <h1>, et changez son texte en 'Bienvenue'.",
            starter: `const title = `,
            expectedKeywords: ["document.querySelector", "h1", "textContent", "Bienvenue"],
            solution: `const title = document.querySelector("h1");
title.textContent = "Bienvenue";`,
          },
          keyPoints: [
            "querySelector / querySelectorAll",
            "textContent ≠ innerHTML (sécurité)",
            "classList.add/remove/toggle",
          ],
        },
        {
          id: "js-i-4",
          title: "Événements",
          intro: "Réagissez aux actions de l'utilisateur : clic, frappe au clavier, soumission de formulaire…",
          explanation: [
            "addEventListener('event', callback) attache un écouteur d'événement.",
            "Événements courants : 'click', 'submit', 'input', 'keydown', 'scroll', 'mouseover'.",
            "Le callback reçoit un objet event. event.target = l'élément qui a déclenché.",
            "event.preventDefault() empêche le comportement par défaut (ex: soumission de form qui recharge la page).",
          ],
          example: {
            language: "javascript",
            code: `const btn = document.querySelector("button");

btn.addEventListener("click", (event) => {
  console.log("Cliqué !");
  console.log(event.target); // le bouton
});

// Formulaire
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // empêche le rechargement
  const input = document.querySelector("input");
  console.log("Valeur :", input.value);
});`,
          },
          quiz: {
            question: "Que fait event.preventDefault() dans un submit de formulaire ?",
            options: [
              "Soumet le formulaire",
              "Empêche le rechargement de la page",
              "Vide le formulaire",
              "Affiche une erreur",
            ],
            correctIndex: 1,
            explanation: "Par défaut, soumettre un form recharge la page. preventDefault() empêche ce comportement pour gérer en JS.",
          },
          writing: {
            prompt: "Ajoutez un écouteur 'click' sur le bouton sélectionné, qui affiche 'Hello' dans la console.",
            starter: `const btn = document.querySelector("button");
btn.addEventListener(`,
            expectedKeywords: ["addEventListener", "click", "() =>", "console.log", "Hello"],
            solution: `const btn = document.querySelector("button");
btn.addEventListener("click", () => {
  console.log("Hello");
});`,
          },
          keyPoints: [
            "addEventListener('event', callback)",
            "event.target = élément déclencheur",
            "preventDefault() = empêcher le comportement par défaut",
          ],
        },
        {
          id: "js-i-5",
          title: "Destructuring et spread",
          intro: "Deux syntaxes modernes qui rendent votre code plus lisible et expressif.",
          explanation: [
            "Destructuring extrait des valeurs d'un objet ou tableau : const { name, age } = user;",
            "Spread (...) étale les éléments : const newArr = [...oldArr, newItem];",
            "Rest dans une fonction : function sum(...nums) { return nums.reduce(...) }.",
            "Spread sur objet : { ...user, age: 30 } crée une copie avec age modifié.",
          ],
          example: {
            language: "javascript",
            code: `// Destructuring d'objet
const user = { name: "Marie", age: 28, city: "Paris" };
const { name, city } = user;
console.log(name, city); // "Marie" "Paris"

// Destructuring de tableau
const [first, second] = [10, 20, 30];
console.log(first, second); // 10 20

// Spread sur tableau
const nums = [1, 2, 3];
const more = [...nums, 4, 5]; // [1, 2, 3, 4, 5]

// Spread sur objet (copie + modif)
const updated = { ...user, age: 29 };`,
          },
          quiz: {
            question: "Que fait const { name } = user ?",
            options: [
              "Crée une copie de user",
              "Crée une variable name avec la valeur de user.name",
              "Renomme user en name",
              "Supprime name de user",
            ],
            correctIndex: 1,
            explanation: "Le destructuring crée une variable du même nom que la propriété, avec sa valeur. Équivalent à const name = user.name.",
          },
          writing: {
            prompt: "À partir de `const point = { x: 10, y: 20 }`, extrayez x et y avec destructuring.",
            starter: `const point = { x: 10, y: 20 };
const `,
            expectedKeywords: ["const", "{ x, y }", "point"],
            solution: `const point = { x: 10, y: 20 };
const { x, y } = point;
console.log(x, y); // 10 20`,
          },
          keyPoints: [
            "Destructuring extrait des valeurs",
            "Spread (...) étale les éléments",
            "Très utile pour copies / merges",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "async/await, classes, modules ES6, fetch API.",
      steps: [
        {
          id: "js-a-1",
          title: "Promesses et async/await",
          intro: "Le code asynchrone permet d'attendre des opérations longues (API, fichiers) sans bloquer l'app.",
          explanation: [
            "Une Promise est un objet qui représente une opération qui finira plus tard (succès ou échec).",
            ".then() pour gérer le succès, .catch() pour les erreurs.",
            "async / await est la syntaxe moderne, qui rend le code asynchrone aussi lisible que du synchrone.",
            "Une fonction async retourne toujours une Promise. await suspend l'exécution jusqu'au résultat.",
          ],
          example: {
            language: "javascript",
            code: `// Avec .then()
fetch("/api/users")
  .then((res) => res.json())
  .then((users) => console.log(users))
  .catch((err) => console.error(err));

// Équivalent avec async/await
async function loadUsers() {
  try {
    const res = await fetch("/api/users");
    const users = await res.json();
    console.log(users);
  } catch (err) {
    console.error(err);
  }
}

loadUsers();`,
          },
          quiz: {
            question: "Que retourne une fonction déclarée avec `async` ?",
            options: ["Une valeur normale", "Une Promise", "Une erreur", "undefined"],
            correctIndex: 1,
            explanation: "Une fonction async retourne TOUJOURS une Promise, même si vous retournez une valeur simple : elle est automatiquement enveloppée.",
          },
          writing: {
            prompt: "Écrivez une fonction async `getUser()` qui fait fetch('/api/me') et retourne le JSON.",
            starter: ``,
            expectedKeywords: ["async function", "await fetch", "/api/me", "return", ".json()"],
            solution: `async function getUser() {
  const res = await fetch("/api/me");
  return await res.json();
}`,
          },
          keyPoints: [
            "Promise = opération asynchrone",
            "async/await = syntaxe moderne lisible",
            "try/catch pour gérer les erreurs",
          ],
        },
        {
          id: "js-a-2",
          title: "Fetch API",
          intro: "fetch() est l'API native du navigateur pour faire des requêtes HTTP.",
          explanation: [
            "fetch(url) fait un GET par défaut, retourne une Promise.",
            "La réponse a .json(), .text(), .blob() selon le format reçu.",
            "Toujours vérifier res.ok avant de parser, sinon vous traitez une erreur comme un succès.",
            "Pour POST/PUT/DELETE : passez un objet options avec method et body.",
          ],
          example: {
            language: "javascript",
            code: `// GET
async function getPosts() {
  const res = await fetch("https://api.example.com/posts");
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const posts = await res.json();
  return posts;
}

// POST avec JSON
async function createPost(data) {
  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}`,
          },
          quiz: {
            question: "Pourquoi vérifier res.ok après un fetch ?",
            options: [
              "Pour vérifier que le serveur est en ligne",
              "Parce que fetch ne rejette pas sur erreur HTTP (404, 500)",
              "Pour des questions de performance",
              "Ce n'est pas nécessaire",
            ],
            correctIndex: 1,
            explanation: "fetch ne rejette QUE sur erreur réseau. Un 404 ou 500 est considéré comme 'succès' (la requête a abouti). Toujours vérifier res.ok !",
          },
          writing: {
            prompt: "Faites un fetch POST vers '/api/users' avec body { name: 'Marie' } en JSON.",
            starter: `await fetch("/api/users", {

})`,
            expectedKeywords: ["method", "POST", "headers", "Content-Type", "application/json", "body", "JSON.stringify"],
            solution: `await fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Marie" }),
});`,
          },
          keyPoints: [
            "fetch retourne une Promise",
            "res.ok pour vérifier le statut HTTP",
            "method, headers, body pour POST",
          ],
        },
        {
          id: "js-a-3",
          title: "Classes ES6",
          intro: "Les classes JS sont une syntaxe plus claire pour la programmation orientée objet.",
          explanation: [
            "class NomClasse { constructor(params) { ... } } pour définir.",
            "this dans le constructor et les méthodes fait référence à l'instance.",
            "extends pour l'héritage. super() pour appeler le constructeur parent.",
            "static définit des méthodes/propriétés de la classe (pas des instances).",
          ],
          example: {
            language: "javascript",
            code: `class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return \`\${this.name} fait du bruit\`;
  }
}

class Dog extends Animal {
  speak() {
    return \`\${this.name} aboie !\`;
  }
  static species() {
    return "Canis familiaris";
  }
}

const rex = new Dog("Rex");
console.log(rex.speak());       // "Rex aboie !"
console.log(Dog.species());     // "Canis familiaris"`,
          },
          quiz: {
            question: "À quoi sert le mot-clé `extends` ?",
            options: [
              "Ajouter des méthodes",
              "Hériter d'une autre classe",
              "Étendre un objet",
              "Importer une classe",
            ],
            correctIndex: 1,
            explanation: "extends permet à une classe d'hériter des propriétés et méthodes d'une autre. La sous-classe peut surcharger ou ajouter.",
          },
          writing: {
            prompt: "Créez une classe `Counter` avec constructor (start=0), méthode increment() qui ajoute 1, et value().",
            starter: `class Counter {

}`,
            expectedKeywords: ["class Counter", "constructor", "this.count", "increment", "value", "this.count++"],
            solution: `class Counter {
  constructor(start = 0) {
    this.count = start;
  }
  increment() {
    this.count++;
  }
  value() {
    return this.count;
  }
}

const c = new Counter();
c.increment();
console.log(c.value()); // 1`,
          },
          keyPoints: [
            "class + constructor pour POO",
            "extends pour l'héritage",
            "static pour méthodes de classe",
          ],
        },
        {
          id: "js-a-4",
          title: "Modules ES6",
          intro: "Les modules permettent de séparer votre code en plusieurs fichiers réutilisables.",
          explanation: [
            "export devant une fonction, classe ou variable la rend disponible.",
            "export default pour exporter UN seul élément principal (importé sans accolades).",
            "import { name } from './file.js' pour les exports nommés. import name from './file.js' pour le default.",
            "Dans le navigateur, utilisez <script type=\"module\">.",
          ],
          example: {
            language: "javascript",
            code: `// math.js
export const PI = 3.14;
export function add(a, b) { return a + b; }
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { PI, add } from './math.js';

console.log(PI);              // 3.14
console.log(add(2, 3));       // 5
console.log(multiply(4, 5));  // 20`,
          },
          quiz: {
            question: "Comment importe-t-on un export `default` ?",
            options: [
              "import { default } from '...'",
              "import name from '...'",
              "import * from '...'",
              "import default name from '...'",
            ],
            correctIndex: 1,
            explanation: "Un export default s'importe SANS accolades : `import nameQueVousChoisissez from '...'`. Les autres exports nommés utilisent { }.",
          },
          writing: {
            prompt: "Dans utils.js, exportez par défaut une fonction `double(n) => n * 2`.",
            starter: `// utils.js

`,
            expectedKeywords: ["export default", "double", "=>", "* 2"],
            solution: `// utils.js
export default function double(n) {
  return n * 2;
}

// ou
// export default (n) => n * 2;`,
          },
          keyPoints: [
            "export = rendre disponible",
            "export default = export principal",
            "import { x } from '...' ou import name from '...'",
          ],
        },
        {
          id: "js-a-5",
          title: "LocalStorage et persistance",
          intro: "Le localStorage permet de stocker des données qui persistent même après fermeture du navigateur.",
          explanation: [
            "localStorage.setItem('key', 'value') pour stocker. localStorage.getItem('key') pour lire.",
            "Seules des STRINGS sont acceptées. Pour des objets : utilisez JSON.stringify / JSON.parse.",
            "localStorage.removeItem('key') pour supprimer. localStorage.clear() pour tout effacer.",
            "Capacité ~5-10 Mo. Données accessibles que sur le même domaine (sécurité).",
          ],
          example: {
            language: "javascript",
            code: `// Sauvegarder
localStorage.setItem("theme", "dark");
localStorage.setItem("user", JSON.stringify({ name: "Marie", age: 28 }));

// Lire
const theme = localStorage.getItem("theme"); // "dark"
const user = JSON.parse(localStorage.getItem("user"));
console.log(user.name); // "Marie"

// Supprimer
localStorage.removeItem("theme");

// Tout effacer
// localStorage.clear();`,
          },
          quiz: {
            question: "Pourquoi utiliser JSON.stringify avant de stocker un objet ?",
            options: [
              "Pour le sécuriser",
              "Parce que localStorage n'accepte que des strings",
              "Pour le compresser",
              "Pour la performance",
            ],
            correctIndex: 1,
            explanation: "localStorage ne stocke que des strings. JSON.stringify convertit l'objet en string, JSON.parse fait l'inverse.",
          },
          writing: {
            prompt: "Stockez `const settings = { lang: 'fr' }` dans localStorage sous la clé 'settings'.",
            starter: `const settings = { lang: "fr" };
`,
            expectedKeywords: ["localStorage.setItem", "settings", "JSON.stringify"],
            solution: `const settings = { lang: "fr" };
localStorage.setItem("settings", JSON.stringify(settings));`,
          },
          keyPoints: [
            "setItem / getItem / removeItem",
            "Toujours stringify les objets",
            "Persiste après fermeture du navigateur",
          ],
        },
      ],
    },
  ],
};

/* ─────────── Export ─────────── */

import { MORE_TUTORIALS } from "./tutorialsMore";

export const TUTORIALS: TutorialLanguage[] = [
  HTML_TUTORIAL,
  CSS_TUTORIAL,
  JS_TUTORIAL,
  ...MORE_TUTORIALS,
];

export function getTutorial(langId: string): TutorialLanguage | undefined {
  return TUTORIALS.find((t) => t.id === langId);
}

export function getLevel(langId: string, levelId: string): TutorialLevel | undefined {
  return getTutorial(langId)?.levels.find((l) => l.id === levelId);
}

export function getStep(
  langId: string,
  levelId: string,
  stepIndex: number
): TutorialStep | undefined {
  return getLevel(langId, levelId)?.steps[stepIndex];
}
