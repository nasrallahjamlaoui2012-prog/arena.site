/**
 * Contenu PÉDAGOGIQUE réel des leçons, créé par CodeCraft Studio.
 * Chaque leçon contient : intro, sections (texte + code), exercice, récap.
 */

export type LessonSection = {
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    snippet: string;
    filename?: string;
  };
};

export type LessonExercise = {
  prompt: string;
  hint?: string;
  solution: {
    language: string;
    snippet: string;
  };
};

/** Practice exercise by level (Débutant / Intermédiaire / Avancé) */
export type PracticeLevel = "beginner" | "intermediate" | "advanced";

export type PracticeChallenge = {
  level: PracticeLevel;
  title: string;
  prompt: string;
  starterCode: string;       // pré-rempli dans l'éditeur
  language: string;
  expectedHint?: string;     // ce que la solution doit contenir (mots-clés)
  solution: string;
};

export type LessonContent = {
  day: number;
  intro: string;
  objectives: string[];        // 3-4 learning objectives
  sections: LessonSection[];
  exercise: LessonExercise;
  practice?: PracticeChallenge[]; // optional : 3 multi-level practice challenges
  recap: string[];             // bullet recap
};

/* ============================================================
   Course content map. Key = course.id (from courses.ts)
   ============================================================ */

export const COURSE_CONTENT: Record<string, LessonContent[]> = {

  /* ─────────── 1. HTML & CSS Responsive Web Design ─────────── */
  "fcc-responsive-web": [
    {
      day: 1,
      intro: "Bienvenue ! Aujourd'hui vous écrirez votre toute première page HTML. HTML est le langage qui structure toutes les pages web.",
      objectives: [
        "Comprendre ce qu'est HTML et son rôle",
        "Créer un fichier .html valide",
        "Utiliser les balises essentielles (titres, paragraphes, listes)",
      ],
      sections: [
        {
          heading: "Qu'est-ce que HTML ?",
          paragraphs: [
            "HTML (HyperText Markup Language) est le langage de balisage qui structure le contenu d'une page web. Une balise s'écrit entre chevrons : <p> pour un paragraphe, <h1> pour un grand titre, etc.",
            "Une page HTML est composée d'un en-tête (<head>) et d'un corps (<body>). Le navigateur lit ce fichier et affiche le résultat visuellement.",
          ],
        },
        {
          heading: "Structure minimale d'une page",
          paragraphs: [
            "Voici la structure de base que toute page HTML doit respecter en 2026 :",
          ],
          code: {
            language: "html",
            filename: "index.html",
            snippet: `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <title>Ma première page</title>
  </head>
  <body>
    <h1>Bonjour le monde !</h1>
    <p>Voici mon tout premier paragraphe.</p>
  </body>
</html>`,
          },
        },
        {
          heading: "Les balises essentielles",
          paragraphs: [
            "Quelques balises à connaître absolument :",
            "• <h1> à <h6> : titres du plus grand au plus petit",
            "• <p> : paragraphe de texte",
            "• <ul> + <li> : liste à puces",
            "• <ol> + <li> : liste numérotée",
            "• <a href=\"...\"> : lien hypertexte",
            "• <img src=\"...\" alt=\"...\"> : image",
          ],
        },
      ],
      exercise: {
        prompt: "Créez une page HTML qui présente votre couleur préférée avec un titre, un paragraphe d'explication, et une liste de 3 raisons pour lesquelles vous l'aimez.",
        hint: "Utilisez <h1> pour le titre, <p> pour l'explication et <ul><li>...</li></ul> pour la liste.",
        solution: {
          language: "html",
          snippet: `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <title>Ma couleur préférée</title>
  </head>
  <body>
    <h1>Ma couleur préférée : le bleu</h1>
    <p>J'adore le bleu car il évoque le ciel et l'océan.</p>
    <ul>
      <li>Apaisant</li>
      <li>Intemporel</li>
      <li>Va avec tout</li>
    </ul>
  </body>
</html>`,
        },
      },
      recap: [
        "HTML structure le contenu d'une page web",
        "Toute page commence par <!DOCTYPE html>",
        "Les balises essentielles : h1-h6, p, ul/li, a, img",
      ],
      practice: [
        {
          level: "beginner",
          title: "Carte de visite",
          prompt: "Créez une page HTML qui affiche votre nom dans un <h1> et votre métier dans un <p>.",
          language: "html",
          expectedHint: "h1,p",
          starterCode: `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <title>Ma carte</title>
  </head>
  <body>
    <!-- Écrivez votre code ici -->

  </body>
</html>`,
          solution: `<h1>Marie Dupont</h1>
<p>Développeuse Web Junior</p>`,
        },
        {
          level: "intermediate",
          title: "Profil complet",
          prompt: "Créez une page avec : un titre, une image (utilisez une URL), un paragraphe de présentation, et une liste de 3 hobbies.",
          language: "html",
          expectedHint: "img,ul,li",
          starterCode: `<!DOCTYPE html>
<html lang="fr">
  <head><meta charset="UTF-8" /><title>Profil</title></head>
  <body>
    <!-- À vous ! -->

  </body>
</html>`,
          solution: `<h1>Profil de Marie</h1>
<img src="https://i.pravatar.cc/150" alt="Photo de Marie" />
<p>Développeuse passionnée par le design et le code.</p>
<ul>
  <li>Photographie</li>
  <li>Randonnée</li>
  <li>Cuisine</li>
</ul>`,
        },
        {
          level: "advanced",
          title: "Page sémantique complète",
          prompt: "Construisez une mini-page avec <header>, <main>, <article> et <footer>. L'article doit contenir un titre, une date, et 2 paragraphes.",
          language: "html",
          expectedHint: "header,main,article,footer",
          starterCode: `<!DOCTYPE html>
<html lang="fr">
  <head><meta charset="UTF-8" /><title>Mon blog</title></head>
  <body>
    <!-- Utilisez les balises sémantiques HTML5 -->

  </body>
</html>`,
          solution: `<header>
  <h1>Mon blog tech</h1>
  <nav><a href="#">Accueil</a> | <a href="#">À propos</a></nav>
</header>
<main>
  <article>
    <h2>Mon premier article</h2>
    <time datetime="2026-01-15">15 janvier 2026</time>
    <p>Voici mon tout premier article sur ce blog.</p>
    <p>J'y partagerai mes apprentissages en développement web.</p>
  </article>
</main>
<footer>
  <p>© 2026 Marie Dupont</p>
</footer>`,
        },
      ],
    },
    {
      day: 2,
      intro: "Aujourd'hui, nous allons donner du style à notre HTML avec CSS. CSS (Cascading Style Sheets) contrôle l'apparence : couleurs, polices, espacements, etc.",
      objectives: [
        "Lier une feuille de style à un fichier HTML",
        "Maîtriser les sélecteurs CSS de base",
        "Comprendre le modèle de boîte (box model)",
      ],
      sections: [
        {
          heading: "Inclure du CSS",
          paragraphs: [
            "On peut écrire du CSS dans une balise <style>, en attribut style=\"...\", ou dans un fichier externe lié avec <link>. La méthode recommandée est le fichier externe.",
          ],
          code: {
            language: "html",
            filename: "index.html",
            snippet: `<head>
  <link rel="stylesheet" href="style.css" />
</head>`,
          },
        },
        {
          heading: "Sélecteurs de base",
          paragraphs: [
            "Un sélecteur cible des éléments HTML pour leur appliquer des styles :",
          ],
          code: {
            language: "css",
            filename: "style.css",
            snippet: `/* Sélecteur d'élément */
h1 { color: tomato; }

/* Sélecteur de classe (.) */
.bouton { background: #22d3ee; padding: 10px; }

/* Sélecteur d'identifiant (#) */
#logo { width: 120px; }

/* Combinaison */
article p { line-height: 1.6; }`,
          },
        },
        {
          heading: "Le modèle de boîte",
          paragraphs: [
            "Chaque élément HTML est une boîte composée de 4 zones de l'intérieur vers l'extérieur : content → padding → border → margin. Comprendre ce modèle est essentiel pour bien gérer les espacements.",
          ],
          code: {
            language: "css",
            snippet: `.card {
  padding: 20px;       /* espace intérieur */
  border: 2px solid #ccc;
  margin: 16px;        /* espace extérieur */
  background: white;
}`,
          },
        },
      ],
      exercise: {
        prompt: "Stylisez votre page du jour 1 : titre en bleu foncé, paragraphe avec interligne 1.6, et liste avec une bordure gauche colorée.",
        hint: "Utilisez color, line-height et border-left.",
        solution: {
          language: "css",
          snippet: `h1 {
  color: #1e3a8a;
  font-family: sans-serif;
}
p {
  line-height: 1.6;
  color: #374151;
}
ul {
  border-left: 4px solid #22d3ee;
  padding-left: 16px;
}`,
        },
      },
      recap: [
        "CSS contrôle l'apparence du HTML",
        "Sélecteurs : élément, .classe, #id",
        "Box model : content, padding, border, margin",
      ],
      practice: [
        {
          level: "beginner",
          title: "Couleur de titre",
          prompt: "Stylisez l'élément <h1> pour qu'il soit en couleur bleue (#3b82f6) et centré.",
          language: "css",
          expectedHint: "h1,color,text-align",
          starterCode: `/* Stylisez le h1 ci-dessous */
h1 {

}`,
          solution: `h1 {
  color: #3b82f6;
  text-align: center;
}`,
        },
        {
          level: "intermediate",
          title: "Carte stylisée",
          prompt: "Créez une classe .card avec : fond blanc, padding 24px, bordure arrondie 12px, et ombre légère.",
          language: "css",
          expectedHint: "padding,border-radius,box-shadow",
          starterCode: `.card {
  /* Votre style ici */

}`,
          solution: `.card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}`,
        },
        {
          level: "advanced",
          title: "Bouton interactif",
          prompt: "Créez un bouton avec : gradient cyan→violet, padding, coins arrondis, et un effet hover qui inverse le gradient et agrandit légèrement (scale).",
          language: "css",
          expectedHint: "linear-gradient,transition,hover,transform",
          starterCode: `.btn {
  /* Bouton de base */

}
.btn:hover {
  /* Effet au survol */

}`,
          solution: `.btn {
  background: linear-gradient(135deg, #22d3ee, #a855f7);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn:hover {
  background: linear-gradient(135deg, #a855f7, #22d3ee);
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(168, 85, 247, 0.4);
}`,
        },
      ],
    },
    {
      day: 3,
      intro: "Les couleurs et les typographies sont au cœur d'un beau design. Aujourd'hui, on explore les variables CSS pour créer une palette cohérente.",
      objectives: [
        "Utiliser les formats de couleur HEX, RGB, HSL",
        "Créer des variables CSS personnalisées",
        "Choisir et charger une police Google Fonts",
      ],
      sections: [
        {
          heading: "Formats de couleur",
          paragraphs: [
            "CSS accepte plusieurs formats : noms (red), hexadécimal (#ff0000), RGB (rgb(255,0,0)), HSL (hsl(0,100%,50%)). HSL est particulièrement pratique pour créer des nuances.",
          ],
          code: {
            language: "css",
            snippet: `.primary { color: #22d3ee; }
.secondary { color: rgb(168, 85, 247); }
.accent { color: hsl(310, 88%, 60%); }
.translucent { background: rgba(0, 0, 0, 0.5); }`,
          },
        },
        {
          heading: "Variables CSS (custom properties)",
          paragraphs: [
            "Les variables CSS rendent votre code maintenable. Définies dans :root, elles sont accessibles partout.",
          ],
          code: {
            language: "css",
            filename: "style.css",
            snippet: `:root {
  --color-primary: #22d3ee;
  --color-text: #1a1410;
  --space-md: 16px;
}
.bouton {
  background: var(--color-primary);
  padding: var(--space-md);
  color: white;
}`,
          },
        },
        {
          heading: "Google Fonts",
          paragraphs: [
            "Pour utiliser une police personnalisée gratuite, ajoutez un <link> Google Fonts dans le <head>, puis utilisez font-family.",
          ],
          code: {
            language: "html",
            snippet: `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" />

<style>
  body { font-family: 'Inter', sans-serif; }
</style>`,
          },
        },
      ],
      exercise: {
        prompt: "Créez une palette de 3 variables CSS (primary, secondary, text) et utilisez-les sur vos h1, p et liens.",
        solution: {
          language: "css",
          snippet: `:root {
  --c-primary: #6366f1;
  --c-secondary: #ec4899;
  --c-text: #1f2937;
}
body { color: var(--c-text); }
h1 { color: var(--c-primary); }
a { color: var(--c-secondary); }`,
        },
      },
      recap: [
        "HSL = pratique pour des nuances",
        "Variables CSS = code maintenable",
        "Google Fonts = polices gratuites simples à inclure",
      ],
    },
    {
      day: 4,
      intro: "Flexbox révolutionne la mise en page. En quelques propriétés, vous alignez parfaitement vos éléments horizontalement ou verticalement.",
      objectives: [
        "Activer Flexbox avec display: flex",
        "Maîtriser justify-content et align-items",
        "Construire une barre de navigation moderne",
      ],
      sections: [
        {
          heading: "Le conteneur Flex",
          paragraphs: [
            "Un parent en display: flex devient un conteneur Flexbox. Ses enfants directs deviennent des items que vous pouvez aligner, espacer et redimensionner facilement.",
          ],
          code: {
            language: "css",
            snippet: `.container {
  display: flex;
  justify-content: space-between; /* horizontal */
  align-items: center;            /* vertical */
  gap: 16px;
}`,
          },
        },
        {
          heading: "Propriétés clés",
          paragraphs: [
            "• flex-direction : row (défaut) | column",
            "• justify-content : flex-start | center | space-between | space-around",
            "• align-items : stretch | center | flex-start | flex-end",
            "• gap : espace entre les items",
            "• flex-wrap : passe à la ligne si nécessaire",
          ],
        },
        {
          heading: "Exemple : navbar",
          paragraphs: ["Une navbar classique avec logo à gauche et liens à droite :"],
          code: {
            language: "html",
            snippet: `<nav class="navbar">
  <div class="logo">MonSite</div>
  <ul class="links">
    <li><a href="#">Accueil</a></li>
    <li><a href="#">À propos</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
</nav>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
}
.links { display: flex; gap: 24px; list-style: none; }
</style>`,
          },
        },
      ],
      exercise: {
        prompt: "Créez une carte centrée à l'écran avec Flexbox (le parent occupe toute la hauteur de l'écran).",
        hint: "Utilisez min-height: 100vh sur le parent et center sur justify et align.",
        solution: {
          language: "css",
          snippet: `.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
}
.card {
  padding: 32px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}`,
        },
      },
      recap: [
        "display: flex active Flexbox",
        "justify-content gère l'horizontal, align-items le vertical",
        "Flexbox est parfait pour les navbars et l'alignement centré",
      ],
    },
    {
      day: 5,
      intro: "CSS Grid est le système de mise en page le plus puissant du web. Idéal pour les grilles complexes (galleries, dashboards, magazines).",
      objectives: [
        "Créer une grille avec grid-template-columns",
        "Comprendre fr, repeat() et minmax()",
        "Construire une galerie photo responsive",
      ],
      sections: [
        {
          heading: "Première grille",
          paragraphs: [
            "Activez Grid avec display: grid, puis définissez les colonnes et leur taille. L'unité fr représente une fraction de l'espace restant.",
          ],
          code: {
            language: "css",
            snippet: `.gallery {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr; /* 3 colonnes */
  gap: 16px;
}`,
          },
        },
        {
          heading: "repeat() et minmax()",
          paragraphs: [
            "Pour répéter des colonnes identiques, utilisez repeat(). Pour des colonnes qui s'adaptent (responsive sans media queries !), combinez avec minmax() et auto-fit.",
          ],
          code: {
            language: "css",
            snippet: `/* 4 colonnes égales */
.grid { grid-template-columns: repeat(4, 1fr); }

/* Responsive magique : autant de colonnes que possible,
   chacune fait au minimum 220px et au maximum 1fr */
.responsive {
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}`,
          },
        },
        {
          heading: "Items spéciaux",
          paragraphs: [
            "Un item peut s'étendre sur plusieurs colonnes ou lignes avec grid-column et grid-row.",
          ],
          code: {
            language: "css",
            snippet: `.featured {
  grid-column: span 2;  /* prend 2 colonnes */
  grid-row: span 2;     /* prend 2 lignes */
}`,
          },
        },
      ],
      exercise: {
        prompt: "Créez une galerie photo responsive : minimum 250px par image, gap de 16px, qui s'adapte automatiquement.",
        solution: {
          language: "css",
          snippet: `.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}
.gallery img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}`,
        },
      },
      recap: [
        "Grid = grilles 2D, Flexbox = 1D",
        "fr = fraction de l'espace restant",
        "auto-fit + minmax = responsive sans media queries",
      ],
    },
    {
      day: 6,
      intro: "Un site moderne doit s'afficher parfaitement sur mobile, tablette et desktop. Aujourd'hui, on apprend le responsive design avec une approche mobile-first.",
      objectives: [
        "Comprendre le mobile-first",
        "Écrire des media queries efficaces",
        "Tester sur différentes tailles d'écran",
      ],
      sections: [
        {
          heading: "Le mobile-first",
          paragraphs: [
            "Concevez d'abord pour mobile (le plus contraint), puis ajoutez des règles pour les écrans plus grands avec @media (min-width: ...). C'est la pratique recommandée.",
          ],
        },
        {
          heading: "Media queries",
          paragraphs: [
            "Une media query applique des styles uniquement quand certaines conditions sont remplies (largeur, hauteur, orientation, etc.).",
          ],
          code: {
            language: "css",
            snippet: `/* Mobile : par défaut */
.container { padding: 16px; }
.grid { grid-template-columns: 1fr; }

/* Tablette à partir de 768px */
@media (min-width: 768px) {
  .container { padding: 32px; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop à partir de 1024px */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}`,
          },
        },
        {
          heading: "Le meta viewport",
          paragraphs: [
            "N'oubliez jamais cette balise dans le <head>, sans elle votre site ne sera pas responsive sur mobile.",
          ],
          code: {
            language: "html",
            snippet: `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`,
          },
        },
      ],
      exercise: {
        prompt: "Rendez votre navbar responsive : en mobile, les liens passent en-dessous du logo. En desktop, ils restent à droite.",
        solution: {
          language: "css",
          snippet: `.navbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}
@media (min-width: 768px) {
  .navbar {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}`,
        },
      },
      recap: [
        "Mobile-first = écrire pour mobile, puis étendre",
        "@media (min-width: ...) pour les breakpoints",
        "Ne jamais oublier le meta viewport",
      ],
    },
    {
      day: 7,
      intro: "Projet final ! Vous allez assembler tout ce que vous avez appris pour construire un formulaire d'inscription élégant et responsive.",
      objectives: [
        "Combiner HTML, CSS et Flexbox/Grid",
        "Styliser un formulaire de A à Z",
        "Déployer votre site en ligne",
      ],
      sections: [
        {
          heading: "Structure HTML du formulaire",
          paragraphs: ["Utilisez les balises sémantiques : <form>, <label>, <input>, <button>."],
          code: {
            language: "html",
            filename: "index.html",
            snippet: `<form class="card">
  <h2>Inscription</h2>
  <label>
    Nom
    <input type="text" required />
  </label>
  <label>
    Email
    <input type="email" required />
  </label>
  <label>
    Mot de passe
    <input type="password" minlength="8" required />
  </label>
  <button type="submit">Créer mon compte</button>
</form>`,
          },
        },
        {
          heading: "Style du formulaire",
          paragraphs: ["On utilise Flexbox en colonne pour espacer joliment les champs."],
          code: {
            language: "css",
            filename: "style.css",
            snippet: `.card {
  max-width: 400px;
  margin: 60px auto;
  padding: 32px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  color: #4b5563;
}
input {
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}
input:focus { outline: 2px solid #6366f1; }
button {
  padding: 12px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
button:hover { background: #4f46e5; }`,
          },
        },
        {
          heading: "Déployer gratuitement",
          paragraphs: [
            "Glissez-déposez votre dossier sur netlify.app/drop pour le publier en 30 secondes avec une URL gratuite. Aucun compte requis pour les sites statiques !",
          ],
        },
      ],
      exercise: {
        prompt: "Ajoutez un message de succès affiché après soumission, et adaptez la carte pour qu'elle reste lisible sur mobile (max-width: 90vw).",
        solution: {
          language: "css",
          snippet: `.card {
  max-width: min(400px, 90vw);
}
.success {
  background: #d1fae5;
  color: #065f46;
  padding: 12px;
  border-radius: 8px;
  text-align: center;
}`,
        },
      },
      recap: [
        "Vous savez maintenant construire un site complet HTML + CSS",
        "Formulaires sémantiques avec <label> + <input>",
        "Déploiement gratuit sur Netlify",
      ],
    },
  ],

  /* ─────────── 2. JavaScript Algorithms ─────────── */
  "fcc-javascript": [
    {
      day: 1,
      intro: "JavaScript donne vie à vos pages web. Aujourd'hui, vous écrirez votre premier code JS et apprendrez les bases du langage.",
      objectives: [
        "Comprendre où s'exécute JavaScript",
        "Déclarer des variables avec let et const",
        "Manipuler les types primitifs",
      ],
      sections: [
        {
          heading: "Où écrire du JavaScript ?",
          paragraphs: [
            "JavaScript s'exécute dans le navigateur (côté client) ou avec Node.js (côté serveur). Pour démarrer, créez un fichier app.js et incluez-le dans votre HTML.",
          ],
          code: {
            language: "html",
            snippet: `<script src="app.js"></script>`,
          },
        },
        {
          heading: "Variables et types",
          paragraphs: [
            "let permet de déclarer une variable modifiable, const une constante. JavaScript a des types primitifs : string, number, boolean, null, undefined.",
          ],
          code: {
            language: "javascript",
            filename: "app.js",
            snippet: `let age = 25;
const name = "Marie";
const isStudent = true;

console.log(\`Bonjour \${name}, tu as \${age} ans.\`);
// → Bonjour Marie, tu as 25 ans.`,
          },
        },
        {
          heading: "Opérateurs",
          paragraphs: [
            "Les opérateurs mathématiques (+, -, *, /, %), de comparaison (===, !==, <, >) et logiques (&&, ||, !) sont vos outils du quotidien.",
          ],
          code: {
            language: "javascript",
            snippet: `const a = 10;
const b = 3;
console.log(a + b);   // 13
console.log(a % b);   // 1 (modulo)
console.log(a === 10); // true
console.log(a > b && b > 0); // true`,
          },
        },
      ],
      exercise: {
        prompt: "Créez deux constantes `firstName` et `lastName`, puis une variable `fullName` qui les concatène. Affichez-la avec une template string.",
        solution: {
          language: "javascript",
          snippet: `const firstName = "Léa";
const lastName = "Marchand";
const fullName = \`\${firstName} \${lastName}\`;
console.log(\`Bienvenue \${fullName} !\`);`,
        },
      },
      recap: [
        "let = variable, const = constante",
        "Template strings avec backticks : `Hello ${name}`",
        "=== compare strictement (valeur + type)",
      ],
      practice: [
        {
          level: "beginner",
          title: "Calcul simple",
          prompt: "Créez deux variables `a` et `b` avec les valeurs 7 et 3. Affichez leur somme dans la console.",
          language: "javascript",
          expectedHint: "let,console.log",
          starterCode: `// Déclarez vos variables ici


// Affichez la somme
`,
          solution: `const a = 7;
const b = 3;
console.log(a + b); // 10`,
        },
        {
          level: "intermediate",
          title: "Message personnalisé",
          prompt: "Créez une constante `user` avec votre nom, et `age` avec votre âge. Affichez une phrase qui dit si vous êtes majeur ou mineur.",
          language: "javascript",
          expectedHint: "const,template,majeur",
          starterCode: `const user = "";
const age = 0;

// Affichez le message en utilisant un template string
`,
          solution: `const user = "Marie";
const age = 22;
const statut = age >= 18 ? "majeur" : "mineur";
console.log(\`\${user} est \${statut} (\${age} ans)\`);`,
        },
        {
          level: "advanced",
          title: "Convertisseur de température",
          prompt: "Écrivez une fonction `celsiusToFahrenheit(c)` qui convertit des degrés Celsius en Fahrenheit. Formule : (C × 9/5) + 32. Testez avec 0°C, 25°C et 100°C.",
          language: "javascript",
          expectedHint: "function,return,*",
          starterCode: `function celsiusToFahrenheit(c) {
  // Votre code ici

}

// Tests
console.log(celsiusToFahrenheit(0));   // doit afficher 32
console.log(celsiusToFahrenheit(25));  // doit afficher 77
console.log(celsiusToFahrenheit(100)); // doit afficher 212`,
          solution: `function celsiusToFahrenheit(c) {
  return (c * 9 / 5) + 32;
}

console.log(celsiusToFahrenheit(0));   // 32
console.log(celsiusToFahrenheit(25));  // 77
console.log(celsiusToFahrenheit(100)); // 212`,
        },
      ],
    },
    {
      day: 2,
      intro: "Les conditions et boucles permettent à votre programme de prendre des décisions et de répéter des actions.",
      objectives: [
        "Écrire des conditions if/else",
        "Utiliser les boucles for et while",
        "Comprendre l'opérateur ternaire",
      ],
      sections: [
        {
          heading: "if / else / else if",
          paragraphs: ["Exécutez du code selon une condition :"],
          code: {
            language: "javascript",
            snippet: `const age = 18;
if (age >= 18) {
  console.log("Majeur");
} else if (age >= 13) {
  console.log("Adolescent");
} else {
  console.log("Enfant");
}`,
          },
        },
        {
          heading: "Opérateur ternaire",
          paragraphs: ["Une syntaxe courte pour les conditions simples :"],
          code: {
            language: "javascript",
            snippet: `const age = 20;
const status = age >= 18 ? "majeur" : "mineur";
console.log(status); // "majeur"`,
          },
        },
        {
          heading: "Boucles for et while",
          paragraphs: ["Pour répéter une action plusieurs fois :"],
          code: {
            language: "javascript",
            snippet: `// Boucle for classique
for (let i = 1; i <= 5; i++) {
  console.log(\`Itération \${i}\`);
}

// Boucle while
let count = 0;
while (count < 3) {
  console.log("Bonjour");
  count++;
}

// Boucle for...of pour les tableaux
const fruits = ["pomme", "banane", "cerise"];
for (const fruit of fruits) {
  console.log(fruit);
}`,
          },
        },
      ],
      exercise: {
        prompt: "Écrivez un programme qui affiche FizzBuzz pour les nombres de 1 à 15 : 'Fizz' si divisible par 3, 'Buzz' par 5, 'FizzBuzz' par les deux, sinon le nombre.",
        hint: "Utilisez % et plusieurs if/else.",
        solution: {
          language: "javascript",
          snippet: `for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}`,
        },
      },
      recap: [
        "if/else pour les décisions",
        "for/while pour répéter du code",
        "Ternaire = condition ? valeurSiVrai : valeurSiFaux",
      ],
      practice: [
        {
          level: "beginner",
          title: "Pair ou impair",
          prompt: "Écrivez une condition qui affiche 'Pair' si la variable `n` est paire, sinon 'Impair'.",
          language: "javascript",
          expectedHint: "if,%",
          starterCode: `const n = 7;
// Votre condition ici

`,
          solution: `const n = 7;
if (n % 2 === 0) {
  console.log("Pair");
} else {
  console.log("Impair");
}`,
        },
        {
          level: "intermediate",
          title: "Table de multiplication",
          prompt: "Affichez la table de multiplication de 7 (de 7×1 à 7×10) en utilisant une boucle for.",
          language: "javascript",
          expectedHint: "for,7",
          starterCode: `const number = 7;

// Boucle for ici
`,
          solution: `const number = 7;
for (let i = 1; i <= 10; i++) {
  console.log(\`\${number} x \${i} = \${number * i}\`);
}`,
        },
        {
          level: "advanced",
          title: "Compter les voyelles",
          prompt: "Écrivez une fonction `countVowels(str)` qui retourne le nombre de voyelles (a, e, i, o, u) dans une chaîne.",
          language: "javascript",
          expectedHint: "function,for,voyelles",
          starterCode: `function countVowels(str) {
  // Votre code ici

}

console.log(countVowels("Bonjour")); // 3
console.log(countVowels("Programming")); // 3`,
          solution: `function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (const char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

console.log(countVowels("Bonjour"));      // 3
console.log(countVowels("Programming"));  // 3`,
        },
      ],
    },
    {
      day: 3,
      intro: "Les fonctions sont des blocs de code réutilisables. Elles sont au cœur de toute application JavaScript.",
      objectives: [
        "Déclarer des fonctions classiques et arrow",
        "Comprendre paramètres et valeur de retour",
        "Saisir le concept de closure",
      ],
      sections: [
        {
          heading: "Fonctions classiques",
          paragraphs: ["Déclarez une fonction avec le mot-clé function :"],
          code: {
            language: "javascript",
            snippet: `function greet(name) {
  return \`Bonjour \${name} !\`;
}
console.log(greet("Marie")); // "Bonjour Marie !"`,
          },
        },
        {
          heading: "Arrow functions (ES6)",
          paragraphs: ["Syntaxe moderne plus concise, surtout pour les callbacks :"],
          code: {
            language: "javascript",
            snippet: `const add = (a, b) => a + b;
const square = (x) => x * x;
const sayHi = () => console.log("Hi!");

console.log(add(2, 3));   // 5
console.log(square(4));   // 16`,
          },
        },
        {
          heading: "Closures",
          paragraphs: [
            "Une closure est une fonction qui se souvient des variables de son contexte de création. Pratique pour créer des compteurs ou des fonctions privées.",
          ],
          code: {
            language: "javascript",
            snippet: `function createCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`,
          },
        },
      ],
      exercise: {
        prompt: "Écrivez une fonction `isPalindrome(str)` qui renvoie true si la chaîne est un palindrome.",
        hint: "Utilisez .split(''), .reverse() et .join('').",
        solution: {
          language: "javascript",
          snippet: `const isPalindrome = (str) => {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
};

console.log(isPalindrome("Kayak"));      // true
console.log(isPalindrome("Hello"));      // false
console.log(isPalindrome("A man a plan a canal Panama")); // true`,
        },
      },
      recap: [
        "function vs arrow function : choisissez selon le contexte",
        "Les paramètres rendent les fonctions réutilisables",
        "Closures = fonctions à mémoire",
      ],
    },
    {
      day: 4,
      intro: "Les tableaux et objets permettent de structurer vos données. Maîtrisez map, filter, reduce pour devenir efficace.",
      objectives: [
        "Manipuler les tableaux et objets",
        "Utiliser map, filter, reduce",
        "Comprendre le destructuring",
      ],
      sections: [
        {
          heading: "Tableaux et méthodes essentielles",
          paragraphs: ["Les méthodes immuables (qui retournent un nouveau tableau) sont à privilégier :"],
          code: {
            language: "javascript",
            snippet: `const nums = [1, 2, 3, 4, 5];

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
        },
        {
          heading: "Objets",
          paragraphs: ["Un objet stocke des données nommées (clé/valeur) :"],
          code: {
            language: "javascript",
            snippet: `const user = {
  name: "Léa",
  age: 28,
  hobbies: ["dessin", "voyage"],
  greet() {
    return \`Salut, je suis \${this.name}\`;
  },
};

console.log(user.name);      // "Léa"
console.log(user.greet());   // "Salut, je suis Léa"`,
          },
        },
        {
          heading: "Destructuring",
          paragraphs: ["Extrayez des propriétés en une ligne :"],
          code: {
            language: "javascript",
            snippet: `const { name, age } = user;
console.log(name); // "Léa"

const [first, second] = [10, 20];
console.log(first); // 10`,
          },
        },
      ],
      exercise: {
        prompt: "À partir d'un tableau de produits [{name, price}], calculez le prix total des produits dont le prix > 10€.",
        solution: {
          language: "javascript",
          snippet: `const products = [
  { name: "Stylo", price: 2 },
  { name: "Cahier", price: 15 },
  { name: "Livre", price: 25 },
  { name: "Gomme", price: 1 },
];

const total = products
  .filter((p) => p.price > 10)
  .reduce((sum, p) => sum + p.price, 0);

console.log(total); // 40`,
        },
      },
      recap: [
        "map transforme, filter sélectionne, reduce agrège",
        "Préférez les méthodes immuables",
        "Destructuring = code lisible et concis",
      ],
    },
    {
      day: 5,
      intro: "Le DOM (Document Object Model) est la représentation programmable de votre page HTML. Avec JS, vous pouvez la modifier dynamiquement.",
      objectives: [
        "Sélectionner des éléments avec querySelector",
        "Modifier le contenu et les styles",
        "Réagir aux événements utilisateur",
      ],
      sections: [
        {
          heading: "Sélectionner des éléments",
          paragraphs: ["querySelector accepte n'importe quel sélecteur CSS :"],
          code: {
            language: "javascript",
            snippet: `const title = document.querySelector("h1");
const all = document.querySelectorAll(".item");
const byId = document.getElementById("logo");`,
          },
        },
        {
          heading: "Modifier le DOM",
          paragraphs: ["Changez texte, HTML, classes et styles :"],
          code: {
            language: "javascript",
            snippet: `const btn = document.querySelector(".bouton");
btn.textContent = "Cliquez ici";
btn.classList.add("active");
btn.style.background = "tomato";
btn.setAttribute("disabled", "true");`,
          },
        },
        {
          heading: "Événements",
          paragraphs: ["addEventListener écoute les interactions utilisateur :"],
          code: {
            language: "javascript",
            snippet: `const btn = document.querySelector(".bouton");

btn.addEventListener("click", (e) => {
  e.preventDefault(); // si nécessaire
  console.log("Cliqué !");
  btn.classList.toggle("active");
});

// Autres événements utiles : input, submit, mouseover, keydown
const input = document.querySelector("input");
input.addEventListener("input", (e) => {
  console.log(e.target.value);
});`,
          },
        },
      ],
      exercise: {
        prompt: "Créez un bouton qui change la couleur de fond du <body> aléatoirement à chaque clic.",
        solution: {
          language: "javascript",
          snippet: `const btn = document.querySelector("button");
const colors = ["tomato", "skyblue", "gold", "lightgreen", "violet"];

btn.addEventListener("click", () => {
  const random = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.background = random;
});`,
        },
      },
      recap: [
        "querySelector sélectionne, classList modifie les classes",
        "addEventListener pour réagir aux clics, saisies, etc.",
        "e.preventDefault() empêche le comportement par défaut",
      ],
    },
    {
      day: 6,
      intro: "Les API et le code asynchrone permettent à votre site de communiquer avec des serveurs distants. Indispensable en 2026.",
      objectives: [
        "Comprendre async / await",
        "Faire des appels fetch",
        "Gérer les erreurs avec try/catch",
      ],
      sections: [
        {
          heading: "Promesses et async/await",
          paragraphs: [
            "Une promesse représente une opération asynchrone. async/await permet de l'écrire comme du code synchrone, en plus lisible.",
          ],
          code: {
            language: "javascript",
            snippet: `// Fonction asynchrone
async function loadUser(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  const data = await response.json();
  return data;
}

loadUser(42).then((user) => console.log(user));`,
          },
        },
        {
          heading: "fetch()",
          paragraphs: ["L'API native du navigateur pour faire des requêtes HTTP :"],
          code: {
            language: "javascript",
            snippet: `async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  if (!res.ok) throw new Error("Erreur réseau");
  const posts = await res.json();

  posts.forEach((post) => {
    console.log(post.title);
  });
}

getPosts();`,
          },
        },
        {
          heading: "Gestion d'erreurs",
          paragraphs: ["try/catch capture les erreurs pour éviter les crashs :"],
          code: {
            language: "javascript",
            snippet: `async function safeFetch(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error("Échec:", err.message);
    return null;
  }
}`,
          },
        },
      ],
      exercise: {
        prompt: "Récupérez 3 utilisateurs depuis https://jsonplaceholder.typicode.com/users et affichez leurs noms dans une <ul>.",
        solution: {
          language: "javascript",
          snippet: `async function showUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=3");
  const users = await res.json();

  const ul = document.querySelector("ul");
  users.forEach((u) => {
    const li = document.createElement("li");
    li.textContent = u.name;
    ul.appendChild(li);
  });
}

showUsers();`,
        },
      },
      recap: [
        "async/await rend l'asynchrone lisible",
        "fetch() pour les requêtes HTTP",
        "Toujours try/catch + vérifier res.ok",
      ],
    },
    {
      day: 7,
      intro: "Projet final ! Construisez une vraie to-do list avec stockage local. Vous mettrez en pratique tout ce que vous avez appris.",
      objectives: [
        "Architecture d'une mini-application JS",
        "Utiliser localStorage pour persister les données",
        "Polish UX (animations, validation)",
      ],
      sections: [
        {
          heading: "HTML de base",
          paragraphs: ["Un formulaire et une liste vide :"],
          code: {
            language: "html",
            filename: "index.html",
            snippet: `<div class="app">
  <h1>Mes tâches</h1>
  <form id="form">
    <input id="input" placeholder="Nouvelle tâche..." required />
    <button>Ajouter</button>
  </form>
  <ul id="list"></ul>
</div>
<script src="app.js"></script>`,
          },
        },
        {
          heading: "Logique JavaScript",
          paragraphs: ["On charge depuis localStorage, on affiche, on gère ajout/suppression :"],
          code: {
            language: "javascript",
            filename: "app.js",
            snippet: `const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function render() {
  list.innerHTML = "";
  todos.forEach((todo, i) => {
    const li = document.createElement("li");
    li.innerHTML = \`
      <span class="\${todo.done ? 'done' : ''}">\${todo.text}</span>
      <button data-i="\${i}" class="toggle">✓</button>
      <button data-i="\${i}" class="delete">✕</button>
    \`;
    list.appendChild(li);
  });
}

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  todos.push({ text: input.value, done: false });
  input.value = "";
  save();
  render();
});

list.addEventListener("click", (e) => {
  const i = e.target.dataset.i;
  if (e.target.classList.contains("toggle")) {
    todos[i].done = !todos[i].done;
  } else if (e.target.classList.contains("delete")) {
    todos.splice(i, 1);
  }
  save();
  render();
});

render();`,
          },
        },
      ],
      exercise: {
        prompt: "Ajoutez un compteur du nombre de tâches non terminées, affiché en haut.",
        solution: {
          language: "javascript",
          snippet: `function render() {
  list.innerHTML = "";
  const remaining = todos.filter((t) => !t.done).length;
  document.querySelector("h1").textContent =
    \`Mes tâches (\${remaining} à faire)\`;
  // ... reste du code render
}`,
        },
      },
      recap: [
        "Vous savez construire une app JS complète",
        "localStorage persiste les données dans le navigateur",
        "Bravo, vous êtes maintenant un développeur JavaScript !",
      ],
    },
  ],
};

/* ─────────── Generic fallback content for other courses ───────── */

const GENERIC_CONTENT: LessonContent = {
  day: 0,
  intro:
    "Cette leçon est en cours de production par nos équipes pédagogiques. En attendant, nous avons préparé un point de départ structuré pour que vous puissiez commencer à pratiquer dès maintenant.",
  objectives: [
    "Comprendre la structure de la leçon du jour",
    "Pratiquer avec un exercice guidé",
    "Préparer la leçon suivante",
  ],
  sections: [
    {
      heading: "À propos de cette leçon",
      paragraphs: [
        "Nous écrivons actuellement le contenu complet de cette leçon avec des exemples de code testés et des exercices progressifs.",
        "En attendant, voici un mini-exercice pour commencer dès aujourd'hui à pratiquer le sujet du jour.",
      ],
    },
    {
      heading: "Conseils pour bien apprendre",
      paragraphs: [
        "• Codez en même temps que vous lisez (ne copiez-collez pas).",
        "• Cassez volontairement le code pour comprendre les erreurs.",
        "• Reprenez la leçon précédente si nécessaire.",
        "• Notez vos questions pour la prochaine séance.",
      ],
    },
  ],
  exercise: {
    prompt: "Mettez en application le concept du jour avec un mini-projet personnel de votre choix lié au sujet de la leçon.",
    hint: "Commencez petit : un simple exemple fonctionnel vaut mieux qu'un grand projet inachevé.",
    solution: {
      language: "text",
      snippet: "La solution complète sera publiée prochainement avec la leçon détaillée.",
    },
  },
  recap: [
    "Continuez à pratiquer chaque jour, même 20 minutes",
    "La répétition est la clé de l'apprentissage",
    "À demain pour la leçon suivante !",
  ],
};

export function getLessonContent(courseId: string, day: number): LessonContent {
  const course = COURSE_CONTENT[courseId];
  if (course) {
    const found = course.find((l) => l.day === day);
    if (found) return found;
  }
  return { ...GENERIC_CONTENT, day };
}

export function hasFullContent(courseId: string): boolean {
  return Boolean(COURSE_CONTENT[courseId]);
}
