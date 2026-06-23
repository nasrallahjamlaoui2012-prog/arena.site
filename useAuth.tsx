/**
 * Questions de quiz SUPPLÉMENTAIRES par étape de tutoriel.
 * Clé = step.id (depuis tutorials.ts)
 * Chaque étape a déjà 1 question native dans tutorials.ts.
 * On y ajoute ici 2 à 5 questions supplémentaires.
 */

import { QuizQuestion } from "./tutorials";

export const QUIZ_EXTRAS: Record<string, QuizQuestion[]> = {

  /* ──────────── HTML BEGINNER ──────────── */
  "html-b-1": [
    {
      question: "Quel symbole entoure une balise HTML ?",
      options: ["[ ]", "{ }", "< >", "( )"],
      correctIndex: 2,
      explanation: "Les balises HTML sont entourées de chevrons < >. Exemple : <p>Texte</p>.",
    },
    {
      question: "Comment ferme-t-on la balise <p> ?",
      options: ["<p/>", "</p>", "<end-p>", "[p]"],
      correctIndex: 1,
      explanation: "On utilise </p> avec un slash devant le nom. La plupart des balises s'écrivent : <p>contenu</p>.",
    },
    {
      question: "HTML est-il sensible à la casse (majuscules/minuscules) ?",
      options: ["Oui, strictement", "Non, mais on utilise les minuscules par convention", "Seulement pour les attributs", "Uniquement en XHTML"],
      correctIndex: 1,
      explanation: "HTML5 n'est pas sensible à la casse, mais la convention est d'utiliser les minuscules : <div> est préféré à <DIV>.",
    },
  ],

  "html-b-2": [
    {
      question: "Quelle balise indique au navigateur que c'est du HTML5 ?",
      options: ["<html5>", "<!DOCTYPE html>", "<doctype html5>", "<meta html5>"],
      correctIndex: 1,
      explanation: "<!DOCTYPE html> doit être la TOUTE première ligne. Sans ça, le navigateur entre en 'quirks mode'.",
    },
    {
      question: "Où met-on le <title> de la page ?",
      options: ["Dans <body>", "Dans <head>", "Avant <html>", "Dans <header>"],
      correctIndex: 1,
      explanation: "Le <title> va dans <head>. C'est ce qui s'affiche dans l'onglet du navigateur et les résultats Google.",
    },
    {
      question: "À quoi sert l'attribut lang=\"fr\" sur <html> ?",
      options: ["Définir la langue pour Google et les lecteurs d'écran", "Charger les traductions", "Activer le français dans le navigateur", "Inutile en 2026"],
      correctIndex: 0,
      explanation: "lang=\"fr\" indique la langue principale de la page. Important pour le SEO et les outils d'accessibilité.",
    },
    {
      question: "Quelle balise <meta> définit l'encodage des caractères ?",
      options: ["<meta encoding=\"UTF-8\">", "<meta charset=\"UTF-8\">", "<meta type=\"UTF-8\">", "<meta lang=\"UTF-8\">"],
      correctIndex: 1,
      explanation: "<meta charset=\"UTF-8\" /> permet d'afficher correctement les accents et caractères spéciaux.",
    },
  ],

  "html-b-3": [
    {
      question: "Combien de niveaux de titres existe-t-il en HTML ?",
      options: ["3 (h1 à h3)", "6 (h1 à h6)", "10 (h1 à h10)", "Illimité"],
      correctIndex: 1,
      explanation: "HTML a 6 niveaux : <h1> (le plus important) à <h6>. Au-delà, il faut repenser la structure.",
    },
    {
      question: "Quelle balise met du texte en italique ?",
      options: ["<i>", "<em>", "Les deux", "<italic>"],
      correctIndex: 2,
      explanation: "<i> et <em> affichent en italique. Mais <em> a un sens sémantique (emphase), <i> est purement visuel.",
    },
    {
      question: "Comment forcer un saut de ligne sans changer de paragraphe ?",
      options: ["<newline />", "<br />", "<lf />", "<line />"],
      correctIndex: 1,
      explanation: "<br /> insère un saut de ligne. À utiliser avec parcimonie : préférez des paragraphes <p> séparés.",
    },
  ],

  "html-b-4": [
    {
      question: "Comment ouvrir un lien dans un nouvel onglet ?",
      options: ["<a new>", "target=\"_blank\"", "open=\"new\"", "tab=\"new\""],
      correctIndex: 1,
      explanation: "target=\"_blank\" ouvre dans un nouvel onglet. Ajoutez rel=\"noopener\" pour la sécurité.",
    },
    {
      question: "Pourquoi l'attribut alt est-il obligatoire sur <img> ?",
      options: ["Pour le SEO uniquement", "Pour l'accessibilité (lecteurs d'écran)", "Pour le cache", "Pour la performance"],
      correctIndex: 1,
      explanation: "alt décrit l'image pour les malvoyants. C'est aussi utile pour le SEO et quand l'image ne charge pas.",
    },
    {
      question: "Comment crée-t-on un lien vers une section de la même page ?",
      options: ["href=\"#section-id\"", "href=\"section\"", "href=\"@section\"", "href=\"~section\""],
      correctIndex: 0,
      explanation: "Le # suivi d'un id permet de naviguer dans la même page : <a href=\"#contact\">Contact</a>.",
    },
    {
      question: "Quel format d'image moderne offre le meilleur ratio qualité/poids ?",
      options: ["JPG", "PNG", "GIF", "WebP"],
      correctIndex: 3,
      explanation: "WebP (Google) est ~30% plus léger qu'un JPG à qualité égale. AVIF est encore meilleur mais moins supporté.",
    },
  ],

  "html-b-5": [
    {
      question: "Quelle balise indique un élément d'une liste ?",
      options: ["<item>", "<li>", "<element>", "<list-item>"],
      correctIndex: 1,
      explanation: "<li> (List Item) s'utilise à l'intérieur de <ul> ou <ol>.",
    },
    {
      question: "Comment imbriquer une sous-liste à puces ?",
      options: ["Mettre un <ul> à l'intérieur d'un <li>", "Mettre un <ul> dans un autre <ul>", "Utiliser <sublist>", "Impossible en HTML"],
      correctIndex: 0,
      explanation: "Une sous-liste doit être à l'intérieur d'un <li> du parent : <ul><li>Texte<ul>...</ul></li></ul>.",
    },
    {
      question: "Comment changer le style de puces (carré, romain...) ?",
      options: ["Avec un attribut HTML", "Avec CSS (list-style)", "Avec JavaScript", "Impossible"],
      correctIndex: 1,
      explanation: "Le CSS list-style-type contrôle les puces : disc, circle, square, decimal, lower-roman, etc.",
    },
  ],

  /* ──────────── HTML INTERMEDIATE ──────────── */
  "html-i-1": [
    {
      question: "Quelle méthode HTTP envoie les données dans l'URL ?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correctIndex: 0,
      explanation: "GET envoie via la query string (?nom=Marie). POST envoie dans le corps (plus sûr pour les mots de passe).",
    },
    {
      question: "À quoi sert l'attribut required ?",
      options: ["Rendre le champ obligatoire", "Rendre le champ rouge", "Valider automatiquement", "Activer le champ"],
      correctIndex: 0,
      explanation: "required empêche la soumission tant que le champ est vide. Validation native du navigateur.",
    },
    {
      question: "Quel type d'input pour une date ?",
      options: ["type=\"date\"", "type=\"time\"", "type=\"calendar\"", "type=\"text\""],
      correctIndex: 0,
      explanation: "type=\"date\" affiche un date picker natif. Il existe aussi type=\"time\", \"datetime-local\", \"month\", \"week\".",
    },
    {
      question: "Comment lier un <label> à un <input> ?",
      options: ["<label name=\"...\">", "<label for=\"id-de-input\">", "<label link=\"...\">", "Pas besoin de lien"],
      correctIndex: 1,
      explanation: "L'attribut for du <label> doit correspondre à l'id de l'<input>. Au clic sur le label, l'input prend le focus.",
    },
  ],

  "html-i-2": [
    {
      question: "Combien de <main> peut-on avoir par page ?",
      options: ["Un seul", "Deux maximum", "Autant qu'on veut", "Aucun, c'est obsolète"],
      correctIndex: 0,
      explanation: "<main> représente le contenu principal et unique de la page. Un seul par page est la règle.",
    },
    {
      question: "Quelle est la différence entre <section> et <article> ?",
      options: [
        "Aucune, synonymes",
        "<article> = contenu autonome (réutilisable), <section> = section thématique de la page",
        "<section> est plus moderne",
        "<article> est pour les blogs uniquement",
      ],
      correctIndex: 1,
      explanation: "<article> peut être extrait et republié ailleurs (un post, un commentaire). <section> est juste un regroupement thématique.",
    },
    {
      question: "À quoi sert <aside> ?",
      options: ["Cacher du contenu", "Contenu connexe (sidebar, encart, glossaire)", "Note de bas de page", "Tag interne"],
      correctIndex: 1,
      explanation: "<aside> représente du contenu connexe ou tangentiel : pub, sidebar, citations, encart 'à lire aussi'.",
    },
  ],

  "html-i-3": [
    {
      question: "Quelle balise permet de fusionner des cellules horizontalement ?",
      options: ["colspan", "rowspan", "merge", "join"],
      correctIndex: 0,
      explanation: "colspan=\"2\" fait que la cellule s'étend sur 2 colonnes. rowspan fait pareil verticalement.",
    },
    {
      question: "<caption> sert à...",
      options: ["Légender une image", "Légender un tableau", "Sous-titrer une vidéo", "Commenter le code"],
      correctIndex: 1,
      explanation: "<caption> est le titre du tableau. Se place comme premier enfant de <table>, important pour l'accessibilité.",
    },
  ],

  "html-i-4": [
    {
      question: "Quelle longueur idéale pour une meta description ?",
      options: ["Moins de 50 caractères", "Entre 120 et 160 caractères", "Plus de 300 caractères", "Pas de limite"],
      correctIndex: 1,
      explanation: "Google tronque vers 155-160 caractères sur desktop. Visez 120-160 pour un affichage optimal.",
    },
    {
      question: "L'attribut id doit être...",
      options: ["Court (max 8 caractères)", "Unique dans la page", "En majuscules", "Optionnel"],
      correctIndex: 1,
      explanation: "Un id doit être UNIQUE dans toute la page. Pour répéter, utilisez class.",
    },
    {
      question: "À quoi sert l'attribut data-* (ex: data-user-id) ?",
      options: ["Stocker des données personnalisées accessibles en JS", "Sauvegarder en base de données", "Faire du SEO", "Rien, c'est invalide"],
      correctIndex: 0,
      explanation: "Les attributs data-* permettent de stocker des données sur un élément, lues en JS via dataset.userId.",
    },
  ],

  "html-i-5": [
    {
      question: "Quel attribut iframe désactive l'exécution de scripts pour la sécurité ?",
      options: ["safe", "secure", "sandbox", "block"],
      correctIndex: 2,
      explanation: "sandbox restreint ce que l'iframe peut faire (scripts, formulaires, popups...). À utiliser pour embarquer du contenu non fiable.",
    },
    {
      question: "Quel format audio est le plus universellement supporté ?",
      options: ["FLAC", "WAV", "MP3", "OGG"],
      correctIndex: 2,
      explanation: "MP3 est supporté par tous les navigateurs. Pour la qualité maximale, proposez plusieurs formats avec <source>.",
    },
  ],

  /* ──────────── HTML ADVANCED ──────────── */
  "html-a-1": [
    {
      question: "Quelle pratique nuit le plus à l'accessibilité ?",
      options: ["Trop de couleurs", "Texte qui clignote ou s'anime sans pouvoir l'arrêter", "Trop de paragraphes", "Polices serif"],
      correctIndex: 1,
      explanation: "Le contenu qui bouge sans pouvoir être mis en pause peut déclencher des crises d'épilepsie. Toujours fournir un contrôle.",
    },
    {
      question: "Quel ratio de contraste WCAG AA minimum pour le texte normal ?",
      options: ["1.5:1", "3:1", "4.5:1", "7:1"],
      correctIndex: 2,
      explanation: "WCAG AA exige 4.5:1 pour le texte normal et 3:1 pour le grand texte. AAA exige 7:1.",
    },
    {
      question: "Quelle balise est meilleure qu'<i> pour signaler un texte important ?",
      options: ["<b>", "<strong>", "<bold>", "<important>"],
      correctIndex: 1,
      explanation: "<strong> a un sens sémantique (importance), <b> est purement visuel. Préférez <strong> pour les lecteurs d'écran.",
    },
  ],

  "html-a-2": [
    {
      question: "Quel attribut ARIA indique qu'un élément est masqué visuellement mais visible aux assistants ?",
      options: ["aria-hidden", "aria-visible", "sr-only (CSS)", "aria-screenreader"],
      correctIndex: 2,
      explanation: "Pour cacher visuellement mais garder accessible : classe CSS sr-only (clip-path, position absolute, etc.). aria-hidden cache aux assistants !",
    },
    {
      question: "À quoi sert role=\"button\" ?",
      options: [
        "Créer un nouveau type de bouton",
        "Indiquer qu'un élément non-button (div...) se comporte comme un bouton",
        "Désactiver le bouton",
        "Rien",
      ],
      correctIndex: 1,
      explanation: "Si vous DEVEZ utiliser un div cliquable, role=\"button\" indique son rôle aux lecteurs. Mais préférez <button> nativement !",
    },
  ],

  "html-a-3": [
    {
      question: "Que fait <link rel=\"dns-prefetch\" href=\"//cdn.example.com\"> ?",
      options: ["Charge le CSS", "Résout le DNS en avance pour gagner ~50-200ms", "Empêche le DNS", "Bloque le domaine"],
      correctIndex: 1,
      explanation: "dns-prefetch résout le DNS du domaine en avance. Utile pour les ressources externes (fonts, CDN, analytics).",
    },
    {
      question: "Quelle est la différence entre <picture> et srcset sur <img> ?",
      options: [
        "Aucune",
        "<picture> permet plusieurs formats (avif, webp), srcset = différentes résolutions",
        "<picture> est obsolète",
        "srcset est plus moderne",
      ],
      correctIndex: 1,
      explanation: "<picture> + <source> = formats et art direction (image différente par taille). srcset = même image en plusieurs résolutions.",
    },
  ],

  "html-a-4": [
    {
      question: "Schema.org est maintenu par...",
      options: ["W3C uniquement", "Google, Bing, Yahoo, Yandex", "Mozilla", "Microsoft"],
      correctIndex: 1,
      explanation: "Schema.org est un projet collaboratif des 4 grands moteurs de recherche depuis 2011.",
    },
    {
      question: "Quel type Schema.org pour une recette de cuisine ?",
      options: ["Cooking", "Recipe", "Food", "Meal"],
      correctIndex: 1,
      explanation: "Le type 'Recipe' permet d'avoir les étoiles, temps de préparation, calories dans les résultats Google.",
    },
  ],

  "html-a-5": [
    {
      question: "Que fait <slot> dans un Web Component ?",
      options: [
        "Une fente de placement pour le contenu enfant",
        "Réserver une variable",
        "Définir un événement",
        "Importer un module",
      ],
      correctIndex: 0,
      explanation: "<slot> dans le Shadow DOM est remplacé par les enfants du Custom Element. Permet la composition.",
    },
  ],

  /* ──────────── CSS BEGINNER ──────────── */
  "css-b-1": [
    {
      question: "Quel caractère termine une déclaration CSS ?",
      options: [",", ";", ":", "."],
      correctIndex: 1,
      explanation: "Chaque propriété se termine par un point-virgule. Le dernier d'un bloc est optionnel mais recommandé.",
    },
    {
      question: "Combien de fichiers CSS peut-on lier à une page ?",
      options: ["Un seul", "Maximum 3", "Autant qu'on veut", "Aucun"],
      correctIndex: 2,
      explanation: "Aucune limite. Mais en production, on préfère 1 fichier minifié pour la performance.",
    },
    {
      question: "Où peut-on écrire du CSS dans une page HTML ?",
      options: ["Uniquement dans un fichier .css", "Dans <style> ou attribut style=\"\"", "Les 3 méthodes : externe, <style>, et inline", "Dans <head> uniquement"],
      correctIndex: 2,
      explanation: "3 méthodes : fichier externe (recommandé), <style> dans <head>, attribut style=\"\" (à éviter sauf cas particulier).",
    },
  ],

  "css-b-2": [
    {
      question: "Quel sélecteur a la plus forte priorité ?",
      options: ["#mon-id", ".ma-classe", "div", "*"],
      correctIndex: 0,
      explanation: "#id (specificity 100) > .class (10) > élément (1) > * (0). Utiliser !important casse cette logique (à éviter).",
    },
    {
      question: "Comment cibler tous les <p> ET tous les <h2> avec une seule règle ?",
      options: ["p + h2 { }", "p h2 { }", "p, h2 { }", "p & h2 { }"],
      correctIndex: 2,
      explanation: "La virgule combine des sélecteurs : 'p, h2' = tous les <p> ET tous les <h2>.",
    },
    {
      question: "Que fait le sélecteur 'p:hover' ?",
      options: ["Style appliqué au survol", "Style des paragraphes flottants", "Sélection des p actifs", "Désactive le hover"],
      correctIndex: 0,
      explanation: ":hover est une pseudo-classe qui s'applique quand l'utilisateur survole l'élément.",
    },
    {
      question: "Que sélectionne 'ul > li' ?",
      options: ["Tous les li descendants", "Seulement les li DIRECTS enfants de ul", "Le premier li", "Aucun"],
      correctIndex: 1,
      explanation: "> = enfant direct. Donc seulement les <li> qui sont enfants directs de <ul>, pas les <li> imbriqués plus profond.",
    },
  ],

  "css-b-3": [
    {
      question: "rgba(255, 0, 0, 0.5) signifie...",
      options: ["Rouge à 50% d'opacité", "Rouge clair", "Rouge à 50%", "Rouge bordeaux"],
      correctIndex: 0,
      explanation: "Le 4e paramètre 'a' est l'alpha (transparence) entre 0 (transparent) et 1 (opaque). 0.5 = 50%.",
    },
    {
      question: "#fff est la version courte de...",
      options: ["#ffffff (blanc)", "#000fff (bleu)", "#ffffff00", "#ff000f"],
      correctIndex: 0,
      explanation: "#fff = #ffffff = blanc. Tout HEX court ABC = AABBCC.",
    },
    {
      question: "Comment faire un dégradé radial ?",
      options: ["linear-gradient()", "radial-gradient()", "circle-gradient()", "round-gradient()"],
      correctIndex: 1,
      explanation: "radial-gradient(circle, red, blue) crée un dégradé en cercle. linear-gradient() est en ligne droite.",
    },
  ],

  "css-b-4": [
    {
      question: "Quelle est la valeur par défaut de box-sizing ?",
      options: ["border-box", "content-box", "padding-box", "auto"],
      correctIndex: 1,
      explanation: "Par défaut content-box (width = juste le contenu). Mais on met souvent * { box-sizing: border-box } pour inclure padding+border.",
    },
    {
      question: "margin: 10px 20px signifie...",
      options: ["10px partout puis 20px", "10px haut/bas, 20px gauche/droite", "10px gauche, 20px droite", "Tout à 30px"],
      correctIndex: 1,
      explanation: "Quand on a 2 valeurs : 1ère = vertical (haut/bas), 2ème = horizontal (gauche/droite).",
    },
    {
      question: "Comment centrer un bloc horizontalement avec margin ?",
      options: ["margin: 0", "margin: auto", "margin: center", "margin: 50%"],
      correctIndex: 1,
      explanation: "margin: 0 auto centre horizontalement un bloc avec une width définie. auto = répartit l'espace restant.",
    },
  ],

  "css-b-5": [
    {
      question: "Quelle unité est relative à la taille de la police racine ?",
      options: ["em", "rem", "px", "pt"],
      correctIndex: 1,
      explanation: "rem = root em, relatif à <html>. em est relatif au parent. px est fixe.",
    },
    {
      question: "Pour aligner un texte au centre :",
      options: ["align: center", "text-align: center", "center: true", "horizontal: center"],
      correctIndex: 1,
      explanation: "text-align: center centre le texte. Pour centrer une boîte, utilisez Flexbox ou margin: auto.",
    },
  ],

  /* ──────────── CSS INTERMEDIATE ──────────── */
  "css-i-1": [
    {
      question: "Comment faire passer un flex container en colonne ?",
      options: ["direction: column", "flex-direction: column", "vertical: true", "orientation: vertical"],
      correctIndex: 1,
      explanation: "flex-direction: column. Les valeurs : row (défaut), row-reverse, column, column-reverse.",
    },
    {
      question: "Que fait flex: 1 sur un item ?",
      options: ["Met l'item en premier", "L'item prend tout l'espace disponible", "Cache l'item", "Le centre"],
      correctIndex: 1,
      explanation: "flex: 1 = flex: 1 1 0%. L'item peut grandir, rétrécir, et a une base de 0. Il prend tout l'espace dispo.",
    },
    {
      question: "Quelle propriété aligne UN SEUL item d'un flex container ?",
      options: ["justify-self", "align-self", "self-align", "item-align"],
      correctIndex: 1,
      explanation: "align-self sur un item écrase align-items du parent pour cet item seul.",
    },
  ],

  "css-i-2": [
    {
      question: "grid-column: 1 / 3 signifie...",
      options: ["Colonne 1 ou 3", "De la ligne de colonne 1 à 3 (2 colonnes)", "Colonne 13", "1 colonne sur 3"],
      correctIndex: 1,
      explanation: "C'est la position : commence à la ligne 1, se termine avant la ligne 3 = prend 2 colonnes.",
    },
    {
      question: "À quoi sert grid-area ?",
      options: ["Définir une zone nommée pour un item", "Calculer l'aire", "Désigner une grille", "Cacher un item"],
      correctIndex: 0,
      explanation: "grid-area nomme un item. Combiné avec grid-template-areas, on peut faire des layouts très lisibles.",
    },
    {
      question: "Quelle est la différence principale entre Grid et Flexbox ?",
      options: [
        "Aucune",
        "Grid = 2D (lignes + colonnes), Flexbox = 1D",
        "Flexbox est plus récent",
        "Grid est obsolète",
      ],
      correctIndex: 1,
      explanation: "Grid travaille en 2 dimensions, Flexbox en une seule. Souvent combinés : Grid pour le layout général, Flex pour les composants.",
    },
  ],

  "css-i-3": [
    {
      question: "Quelle est la durée recommandée pour une transition UI ?",
      options: ["50ms (très rapide)", "200-400ms (perçue comme fluide)", "1000ms (1 seconde)", "3000ms"],
      correctIndex: 1,
      explanation: "Les recherches UX montrent que 200-400ms est le sweet spot. < 100ms = imperceptible, > 500ms = lent.",
    },
    {
      question: "Quelle propriété est la plus performante à animer ?",
      options: ["width", "left", "transform", "padding"],
      correctIndex: 2,
      explanation: "transform (et opacity) sont accélérés par le GPU. width/left/padding forcent un recalcul du layout (lent).",
    },
    {
      question: "Que fait animation-fill-mode: forwards ?",
      options: ["L'animation tourne en avant", "À la fin, l'élément reste dans l'état final", "Démarre à reculons", "Boucle infiniment"],
      correctIndex: 1,
      explanation: "forwards = l'élément conserve les styles du dernier keyframe à la fin. Très utile pour les animations d'apparition.",
    },
  ],

  "css-i-4": [
    {
      question: "Quel breakpoint est typiquement utilisé pour les tablettes ?",
      options: ["320px", "768px", "1280px", "1920px"],
      correctIndex: 1,
      explanation: "768px est la convention (iPad). Tailwind utilise : sm=640, md=768, lg=1024, xl=1280.",
    },
    {
      question: "Que fait l'unité vh ?",
      options: ["1% de la hauteur viewport", "1px de hauteur", "1 hauteur d'écran", "Hauteur visible"],
      correctIndex: 0,
      explanation: "1vh = 1% de la hauteur du viewport. 100vh = toute la hauteur. Idem vw pour la largeur.",
    },
    {
      question: "@media (prefers-color-scheme: dark) sert à...",
      options: ["Forcer le dark mode", "Détecter si l'utilisateur préfère le dark mode", "Cacher le dark mode", "Rien"],
      correctIndex: 1,
      explanation: "Cette media query détecte le réglage système. Permet d'adapter automatiquement votre site au mode préféré.",
    },
  ],

  "css-i-5": [
    {
      question: "Peut-on modifier une variable CSS en JavaScript ?",
      options: ["Non, jamais", "Oui : element.style.setProperty('--var', 'value')", "Oui mais lent", "Seulement dans :root"],
      correctIndex: 1,
      explanation: "C'est même un superpouvoir ! En JS : el.style.setProperty('--couleur', 'red') change la variable. Parfait pour thèmes dynamiques.",
    },
    {
      question: "Comment donner une valeur de fallback à var() ?",
      options: ["var(--c, red)", "var(--c) || red", "var(--c, fallback: red)", "Impossible"],
      correctIndex: 0,
      explanation: "var(--c, red) utilise red si --c n'est pas défini. Pratique pour la rétrocompatibilité.",
    },
  ],

  /* ──────────── CSS ADVANCED ──────────── */
  "css-a-1": [
    {
      question: "Quels navigateurs supportent :has() ?",
      options: ["Aucun encore", "Chrome uniquement", "Tous les navigateurs modernes depuis 2023", "Seulement Safari"],
      correctIndex: 2,
      explanation: ":has() est supporté par Chrome 105+, Safari 15.4+, Firefox 121+ depuis fin 2023. Largement utilisable.",
    },
    {
      question: "p:not(.highlight) cible...",
      options: ["Les .highlight", "Les <p> qui n'ont PAS la classe highlight", "Rien", "Tous les éléments sauf .highlight"],
      correctIndex: 1,
      explanation: ":not(selector) inverse la sélection. p:not(.highlight) = tous les <p> SAUF ceux ayant la classe highlight.",
    },
  ],

  "css-a-2": [
    {
      question: "Container queries sont supportées depuis...",
      options: ["2010", "2018", "2023", "Pas encore"],
      correctIndex: 2,
      explanation: "Supportées par tous les navigateurs majeurs depuis 2023. Vraie révolution pour les composants réutilisables.",
    },
    {
      question: "Quelle propriété déclare un container ?",
      options: ["container", "container-type", "@container", "is-container"],
      correctIndex: 1,
      explanation: "container-type: inline-size; (ou size, normal). 'container' est aussi un raccourci pour type + name.",
    },
  ],

  "css-a-3": [
    {
      question: "min() et max() acceptent...",
      options: ["Une valeur seulement", "Plusieurs valeurs, retourne le min/max", "Que des px", "Que des %"],
      correctIndex: 1,
      explanation: "min(10vw, 100px, 5em) retourne la plus petite valeur. max() la plus grande. Utiles pour le responsive.",
    },
    {
      question: "Quelle unité représente la hauteur visible (sans la barre d'URL mobile) ?",
      options: ["vh", "svh", "dvh", "Toutes les 3 fonctionnent pareil"],
      correctIndex: 2,
      explanation: "dvh (dynamic viewport height) tient compte de la barre mobile qui bouge. svh = small, lvh = large.",
    },
  ],

  "css-a-4": [
    {
      question: "Subgrid fonctionne sur...",
      options: ["grid-template-columns uniquement", "grid-template-columns ET rows", "Que rows", "Display uniquement"],
      correctIndex: 1,
      explanation: "grid-template-columns: subgrid; ou grid-template-rows: subgrid; ou les deux !",
    },
  ],

  "css-a-5": [
    {
      question: "Pour déclencher une view transition en JS, on utilise...",
      options: ["startTransition()", "document.startViewTransition()", "transition.start()", "view.transition()"],
      correctIndex: 1,
      explanation: "document.startViewTransition(() => updateDOM()) capture l'état avant/après et anime automatiquement.",
    },
    {
      question: "view-transition-name doit être...",
      options: ["Unique par page lors de la transition", "Identique partout", "Sans importance", "Toujours 'main'"],
      correctIndex: 0,
      explanation: "Le nom doit être unique au moment de la transition. Sinon erreur. Pour des listes, générez des noms dynamiques.",
    },
  ],

  /* ──────────── JS BEGINNER ──────────── */
  "js-b-1": [
    {
      question: "Quel symbole sépare les instructions JS ?",
      options: [",", ";", ".", "Aucun (saut de ligne)"],
      correctIndex: 1,
      explanation: "Le ; sépare les instructions. JS a l'ASI (auto semicolon insertion), mais le ; explicite reste recommandé.",
    },
    {
      question: "Comment écrire un commentaire d'une ligne en JS ?",
      options: ["# commentaire", "// commentaire", "<!-- commentaire -->", "/* commentaire */"],
      correctIndex: 1,
      explanation: "// pour une ligne, /* ... */ pour plusieurs lignes. <!-- --> c'est en HTML.",
    },
    {
      question: "Une variable déclarée avec let est accessible...",
      options: ["Partout dans le fichier", "Dans le bloc { } où elle est définie", "Globalement", "Nulle part"],
      correctIndex: 1,
      explanation: "let et const ont une portée de BLOC (entre { }). var avait une portée de fonction (à éviter).",
    },
  ],

  "js-b-2": [
    {
      question: "Que retourne 5 + '3' en JavaScript ?",
      options: ["8", "'53'", "Erreur", "undefined"],
      correctIndex: 1,
      explanation: "Le + avec une string fait une concaténation. Donc 5 + '3' = '53'. Attention aux types !",
    },
    {
      question: "Comment convertir '42' (string) en 42 (number) ?",
      options: ["parseInt('42')", "Number('42')", "+'42'", "Les 3 fonctionnent"],
      correctIndex: 3,
      explanation: "Les trois marchent. Number() est strict (NaN si invalide), parseInt() s'arrête au premier non-chiffre, +'42' = Number('42').",
    },
    {
      question: "NaN signifie...",
      options: ["Not a Number", "No assignment Now", "Null and Negative", "Not allowed Null"],
      correctIndex: 0,
      explanation: "NaN = Not a Number. C'est ironiquement de type 'number'. Survient ex: Number('abc') ou 0/0.",
    },
  ],

  "js-b-3": [
    {
      question: "if (0) { ... } va...",
      options: ["S'exécuter", "Ne pas s'exécuter (0 est falsy)", "Crasher", "Boucler"],
      correctIndex: 1,
      explanation: "0, '', null, undefined, NaN, false sont 'falsy'. Tout le reste est 'truthy'. Ici 0 ne déclenche pas le if.",
    },
    {
      question: "Quel opérateur signifie 'ET logique' ?",
      options: ["&", "&&", "and", "||"],
      correctIndex: 1,
      explanation: "&& = ET. || = OU. ! = NON. Le & seul est un ET binaire (bitwise).",
    },
    {
      question: "1 == '1' renvoie...",
      options: ["true", "false", "undefined", "Erreur"],
      correctIndex: 0,
      explanation: "== convertit avant de comparer, donc true. Avec === (recommandé), ça serait false (types différents).",
    },
  ],

  "js-b-4": [
    {
      question: "Comment écrire une boucle infinie ?",
      options: ["for(;;)", "while(true)", "Les deux fonctionnent", "loop()"],
      correctIndex: 2,
      explanation: "for(;;) et while(true) sont équivalents pour une boucle infinie. Pensez à break pour sortir !",
    },
    {
      question: "for...in itère sur...",
      options: ["Les valeurs d'un tableau", "Les clés d'un objet", "Les caractères d'une string", "Rien"],
      correctIndex: 1,
      explanation: "for...in itère sur les CLÉS (propriétés) d'un objet. Pour les VALEURS, utilisez for...of.",
    },
  ],

  "js-b-5": [
    {
      question: "Une fonction sans nom (anonyme) peut être...",
      options: ["Impossible", "Stockée dans une variable", "Passée en argument", "Les deux dernières"],
      correctIndex: 3,
      explanation: "Une fonction anonyme peut être stockée (const f = function(){}) ou passée en callback. Les arrow functions sont toujours anonymes.",
    },
    {
      question: "function add(a, b = 5) { ... } : que vaut b si non passé ?",
      options: ["undefined", "0", "5", "Erreur"],
      correctIndex: 2,
      explanation: "Les paramètres par défaut (= 5) sont utilisés si l'argument est undefined ou non fourni.",
    },
    {
      question: "Les arrow functions et function classique diffèrent sur...",
      options: ["La syntaxe seulement", "Le this et arguments", "La performance", "Rien"],
      correctIndex: 1,
      explanation: "Les arrow functions n'ont PAS leur propre this (héritent du contexte) ni arguments. Diff majeure !",
    },
  ],

  /* ──────────── JS INTERMEDIATE ──────────── */
  "js-i-1": [
    {
      question: "[1, 2, 3].length retourne...",
      options: ["2", "3", "4", "undefined"],
      correctIndex: 1,
      explanation: ".length retourne le nombre d'éléments. Index commence à 0 mais length compte à partir de 1.",
    },
    {
      question: ".push() retourne...",
      options: ["Le tableau modifié", "La nouvelle longueur du tableau", "undefined", "L'élément ajouté"],
      correctIndex: 1,
      explanation: ".push() modifie le tableau ET retourne la nouvelle longueur (utile pour des boucles).",
    },
    {
      question: "Quelle méthode trouve le PREMIER élément correspondant ?",
      options: [".filter()", ".find()", ".search()", ".match()"],
      correctIndex: 1,
      explanation: ".find() retourne le premier élément qui passe le test, ou undefined. .filter() retourne tous les matches.",
    },
    {
      question: ".forEach() vs .map() : différence ?",
      options: [
        "Aucune",
        ".map() retourne un nouveau tableau, .forEach() retourne undefined",
        ".forEach() est plus rapide",
        ".map() ne marche que sur les nombres",
      ],
      correctIndex: 1,
      explanation: ".forEach() exécute juste une action. .map() transforme et retourne un nouveau tableau. Utilisez map quand vous voulez le résultat.",
    },
  ],

  "js-i-2": [
    {
      question: "Comment vérifier si une clé existe dans un objet ?",
      options: ["obj.key !== undefined", "'key' in obj", "obj.hasOwnProperty('key')", "Les 3 fonctionnent"],
      correctIndex: 3,
      explanation: "Les 3 marchent. 'in' est le plus court. hasOwnProperty ignore les propriétés héritées. !== undefined échoue si la valeur EST undefined.",
    },
    {
      question: "Comment cloner un objet (copie superficielle) ?",
      options: ["Object.assign({}, obj)", "{ ...obj }", "structuredClone(obj) pour deep", "Les 3 sont valides"],
      correctIndex: 3,
      explanation: "{ ...obj } et Object.assign sont superficiels. structuredClone() (2022) fait un clone profond.",
    },
    {
      question: "Object.keys(obj) retourne...",
      options: ["Un tableau des clés", "Un tableau des valeurs", "Le nombre de clés", "L'objet"],
      correctIndex: 0,
      explanation: "Object.keys() = clés, Object.values() = valeurs, Object.entries() = [clé, valeur].",
    },
  ],

  "js-i-3": [
    {
      question: "Quelle est la différence entre textContent et innerHTML ?",
      options: [
        "Aucune",
        "textContent = texte pur (sécurisé), innerHTML interprète le HTML (risque XSS)",
        "innerHTML est plus rapide",
        "textContent ne marche que sur les inputs",
      ],
      correctIndex: 1,
      explanation: "textContent est SAFE. innerHTML interprète les balises (peut exécuter du JS via <img onerror>). Toujours préférer textContent.",
    },
    {
      question: "element.classList.toggle('active') fait...",
      options: [
        "Ajoute toujours 'active'",
        "Retire toujours 'active'",
        "Ajoute si absente, retire si présente",
        "Renvoie une erreur",
      ],
      correctIndex: 2,
      explanation: "toggle() bascule la classe. Parfait pour les menus, modales, dark mode...",
    },
  ],

  "js-i-4": [
    {
      question: "Comment empêcher un événement de remonter aux parents ?",
      options: ["e.preventDefault()", "e.stopPropagation()", "e.stop()", "return false"],
      correctIndex: 1,
      explanation: "stopPropagation() empêche le bubbling. preventDefault() empêche le comportement par défaut (différent).",
    },
    {
      question: "Quel événement se déclenche quand l'utilisateur tape dans un input ?",
      options: ["click", "change", "input", "keydown"],
      correctIndex: 2,
      explanation: "input se déclenche à chaque caractère tapé. change se déclenche au blur. keydown sur chaque touche pressée.",
    },
    {
      question: "Qu'est-ce que la 'délégation d'événement' ?",
      options: [
        "Confier l'événement à un autre dev",
        "Attacher un listener au parent au lieu de chaque enfant (performance)",
        "Annuler un événement",
        "Re-déclencher un événement",
      ],
      correctIndex: 1,
      explanation: "On écoute sur le parent et on regarde event.target pour savoir quel enfant. Beaucoup plus performant que N listeners.",
    },
  ],

  "js-i-5": [
    {
      question: "const { a, b } = { a: 1, b: 2, c: 3 } : que vaut c ?",
      options: ["3", "undefined", "Erreur", "null"],
      correctIndex: 1,
      explanation: "Le destructuring ne crée que les variables nommées. c n'est pas créée. Pour la garder dans un objet, utilisez ...rest.",
    },
    {
      question: "const [a, , b] = [1, 2, 3] : a et b valent ?",
      options: ["1 et 2", "1 et 3", "2 et 3", "Erreur"],
      correctIndex: 1,
      explanation: "La virgule sans nom saute l'index. Ici on saute 2, donc a=1, b=3.",
    },
    {
      question: "Comment renommer pendant le destructuring ?",
      options: ["const { name as n } = obj", "const { name: n } = obj", "const { name -> n } = obj", "Impossible"],
      correctIndex: 1,
      explanation: "const { name: n } = obj crée la variable n avec la valeur de obj.name. Syntaxe trompeuse mais utile.",
    },
  ],

  /* ──────────── JS ADVANCED ──────────── */
  "js-a-1": [
    {
      question: "Une Promise peut être dans 3 états :",
      options: ["start, run, end", "pending, fulfilled, rejected", "open, close, error", "true, false, null"],
      correctIndex: 1,
      explanation: "pending (en cours), fulfilled (succès), rejected (erreur). Une fois 'settled' (fulfilled ou rejected), l'état est immuable.",
    },
    {
      question: "Promise.all([p1, p2, p3]) résout quand...",
      options: ["La première promise réussit", "Toutes les promises sont résolues", "Une promise échoue", "Après 10s"],
      correctIndex: 1,
      explanation: "Promise.all attend TOUTES les promises. Si une échoue, tout rejette. Promise.allSettled attend toutes sans rejet précoce.",
    },
    {
      question: "Que fait await dans une fonction NON-async ?",
      options: ["Marche quand même", "SyntaxError (sauf top-level await dans un module)", "Bloque tout", "Retourne undefined"],
      correctIndex: 1,
      explanation: "await ne peut être utilisé que dans une fonction async, ou au top-level d'un module ES.",
    },
  ],

  "js-a-2": [
    {
      question: "fetch() rejette dans quel cas ?",
      options: ["404 Not Found", "500 Server Error", "Erreur réseau (pas de connexion)", "Tous les codes >= 400"],
      correctIndex: 2,
      explanation: "fetch ne rejette QUE sur erreur réseau. 404, 500 etc. sont considérés comme 'réponse OK', il faut vérifier res.ok !",
    },
    {
      question: "Comment envoyer des cookies avec fetch ?",
      options: [
        "Automatiquement",
        "credentials: 'include' dans les options",
        "headers: { Cookie: '...' }",
        "Impossible",
      ],
      correctIndex: 1,
      explanation: "fetch n'envoie PAS les cookies par défaut (sécurité). credentials: 'include' (cross-origin) ou 'same-origin'.",
    },
  ],

  "js-a-3": [
    {
      question: "Qu'est-ce qu'un getter en JS ?",
      options: [
        "Une variable",
        "Une méthode qui ressemble à une propriété lors de l'accès",
        "Un type d'événement",
        "Une boucle",
      ],
      correctIndex: 1,
      explanation: "get fullName() { return ... } se lit comme obj.fullName (sans parenthèses). Permet d'avoir des propriétés calculées.",
    },
    {
      question: "Une méthode static est appelée sur...",
      options: ["Une instance (new MaClasse().method())", "La classe directement (MaClasse.method())", "Les deux", "Aucun"],
      correctIndex: 1,
      explanation: "Les méthodes static s'appellent sur la classe, pas sur les instances. Idéal pour des fonctions utilitaires (ex: Math.max).",
    },
    {
      question: "Que fait super() dans un constructeur ?",
      options: [
        "Améliore la performance",
        "Appelle le constructeur de la classe parente",
        "Crée un super-utilisateur",
        "Rien",
      ],
      correctIndex: 1,
      explanation: "super() appelle le constructeur du parent. Obligatoire au début d'un constructeur de classe qui extends.",
    },
  ],

  "js-a-4": [
    {
      question: "import * as utils from './utils.js' fait quoi ?",
      options: [
        "Importe TOUS les exports nommés dans un objet 'utils'",
        "Importe le default",
        "Erreur",
        "Importe le premier",
      ],
      correctIndex: 0,
      explanation: "Le * regroupe tous les exports nommés dans un namespace. Accès via utils.fonction1, utils.PI, etc.",
    },
    {
      question: "Peut-on avoir plusieurs export default dans un fichier ?",
      options: ["Oui, sans limite", "Maximum 3", "Non, un seul par fichier", "Oui si on les nomme"],
      correctIndex: 2,
      explanation: "Un seul export default par module. Mais on peut combiner avec plusieurs export nommés (export const x = ...).",
    },
    {
      question: "import dynamique (chargement à la demande) :",
      options: ["import('./module.js') retourne une Promise", "require('./module.js')", "load('./module.js')", "include './module.js'"],
      correctIndex: 0,
      explanation: "import() comme fonction retourne une Promise. Utile pour le lazy-loading : const mod = await import('./heavy.js').",
    },
  ],

  "js-a-5": [
    {
      question: "Quelle est la capacité approximative de localStorage ?",
      options: ["1 Ko", "100 Ko", "5-10 Mo", "Illimité"],
      correctIndex: 2,
      explanation: "~5 Mo par origine (varie selon le navigateur). Pour plus, utilisez IndexedDB.",
    },
    {
      question: "sessionStorage diffère de localStorage car...",
      options: [
        "Plus rapide",
        "Effacé à la fermeture de l'onglet",
        "Crypté",
        "Plus de capacité",
      ],
      correctIndex: 1,
      explanation: "sessionStorage est par-onglet et effacé à la fermeture. localStorage persiste jusqu'à clear() ou suppression manuelle.",
    },
    {
      question: "Que se passe-t-il si vous dépassez la limite de localStorage ?",
      options: [
        "Les anciennes données sont supprimées",
        "setItem() lance une QuotaExceededError",
        "Tout est compressé",
        "Rien",
      ],
      correctIndex: 1,
      explanation: "Une exception QuotaExceededError est levée. Toujours encadrer setItem dans un try/catch en production.",
    },
  ],

  /* ──────────── PYTHON ──────────── */
  "py-b-1": [
    {
      question: "Comment écrire un commentaire d'une ligne en Python ?",
      options: ["// commentaire", "# commentaire", "<!-- commentaire -->", "/* commentaire */"],
      correctIndex: 1,
      explanation: "Le # commence un commentaire d'une ligne. Pour plusieurs lignes : trois guillemets \"\"\".",
    },
    {
      question: "input() retourne quel type ?",
      options: ["int", "str", "any", "object"],
      correctIndex: 1,
      explanation: "input() retourne TOUJOURS une string. Pour un nombre : int(input()) ou float(input()).",
    },
    {
      question: "Que signifie le f dans f\"Bonjour {name}\" ?",
      options: ["function", "format (f-string)", "filter", "free"],
      correctIndex: 1,
      explanation: "f-string permet l'interpolation : f\"{var}\" évalue var et l'insère. Disponible depuis Python 3.6.",
    },
  ],
  "py-b-2": [
    {
      question: "Que retourne range(2, 6) ?",
      options: ["2, 3, 4, 5", "2, 3, 4, 5, 6", "3, 4, 5", "2 à 6 inclus"],
      correctIndex: 0,
      explanation: "range(start, stop) va de start à stop-1. Le stop n'est PAS inclus.",
    },
    {
      question: "Comment écrit-on 'AND' logique en Python ?",
      options: ["&&", "and", "&", "&&&"],
      correctIndex: 1,
      explanation: "Python utilise les mots-clés en anglais : and, or, not (contrairement à JS qui utilise &&, ||, !).",
    },
  ],
  "py-b-3": [
    {
      question: "Quelle valeur retourne une fonction Python sans return explicite ?",
      options: ["null", "void", "None", "0"],
      correctIndex: 2,
      explanation: "None est l'équivalent de null en Python. C'est le retour par défaut.",
    },
    {
      question: "*args dans une fonction signifie...",
      options: [
        "Multiplication des arguments",
        "Un nombre variable d'arguments positionnels (en tuple)",
        "Pointeur",
        "Argument optionnel unique",
      ],
      correctIndex: 1,
      explanation: "*args collecte les arguments positionnels en tuple. **kwargs fait pareil pour les arguments nommés (en dict).",
    },
  ],

  /* ──────────── TYPESCRIPT ──────────── */
  "ts-b-1": [
    {
      question: "TypeScript se transforme en quoi à la compilation ?",
      options: ["WebAssembly", "JavaScript", "Bytecode", "Machine code"],
      correctIndex: 1,
      explanation: "Le compilateur tsc transforme votre code TS en JS standard que tous les navigateurs comprennent.",
    },
    {
      question: "Que fait `let x = 5` en TypeScript ?",
      options: [
        "Erreur, il faut typer",
        "x est inféré comme number",
        "x est de type any",
        "x est de type unknown",
      ],
      correctIndex: 1,
      explanation: "TS infère le type à partir de la valeur. Ici number. Vous n'avez pas besoin d'annoter à chaque fois.",
    },
  ],
  "ts-b-2": [
    {
      question: "any vs unknown : quelle différence ?",
      options: [
        "Aucune",
        "any désactive le typage, unknown force à vérifier avant utilisation",
        "unknown est plus rapide",
        "any est obsolète",
      ],
      correctIndex: 1,
      explanation: "any = je désactive TS pour cette variable (risqué). unknown = je ne sais pas mais je vais vérifier (sûr).",
    },
  ],
  "ts-i-1": [
    {
      question: "Une interface peut-elle être étendue ?",
      options: ["Non", "Oui avec extends", "Oui avec inherits", "Oui avec uses"],
      correctIndex: 1,
      explanation: "interface B extends A étend A. Une interface peut même étendre plusieurs interfaces : extends A, B.",
    },
    {
      question: "Quelle est la syntaxe pour étendre 2 interfaces ?",
      options: ["extends A & B", "extends A, B", "extends [A, B]", "Impossible"],
      correctIndex: 1,
      explanation: "interface C extends A, B {} combine les deux. Pour les types : type C = A & B.",
    },
  ],
  "ts-a-1": [
    {
      question: "Que fait Readonly<T> ?",
      options: [
        "Rend toutes les propriétés readonly",
        "Empêche la lecture",
        "Convertit en string",
        "Crée une copie",
      ],
      correctIndex: 0,
      explanation: "Readonly<T> ajoute readonly devant chaque propriété. Les tentatives de modification donnent une erreur de compilation.",
    },
    {
      question: "Quel utility type rend toutes les propriétés requises ?",
      options: ["Required<T>", "Mandatory<T>", "Strict<T>", "NotPartial<T>"],
      correctIndex: 0,
      explanation: "Required<T> retire le ? optionnel de toutes les propriétés. Inverse de Partial<T>.",
    },
  ],

  /* ──────────── REACT ──────────── */
  "react-b-1": [
    {
      question: "Quel attribut HTML devient quoi en JSX ?",
      options: ["class → className", "for → htmlFor", "Les deux", "Aucun changement"],
      correctIndex: 2,
      explanation: "class est un mot réservé en JS, donc className. for aussi (boucle), donc htmlFor. Le reste reste pareil.",
    },
    {
      question: "Comment intégrer une expression JS dans du JSX ?",
      options: ["${expr}", "{{expr}}", "{expr}", "<%expr%>"],
      correctIndex: 2,
      explanation: "Les accolades simples {} permettent d'évaluer du JS dans du JSX : <p>{name}</p>, <button disabled={isLoading}>.",
    },
  ],
  "react-b-3": [
    {
      question: "Que se passe-t-il quand on appelle un setter useState ?",
      options: [
        "Le composant se re-render avec la nouvelle valeur",
        "La valeur change immédiatement et de manière synchrone",
        "Une erreur",
        "Rien sans appel manuel",
      ],
      correctIndex: 0,
      explanation: "React schedule un re-render. La nouvelle valeur ne sera dispo qu'au prochain rendu (asynchrone).",
    },
    {
      question: "useState peut-il stocker un objet ?",
      options: ["Non, primitives uniquement", "Oui, n'importe quel type", "Seulement avec useReducer", "Seulement des string"],
      correctIndex: 1,
      explanation: "useState accepte n'importe quel type : primitives, objets, tableaux, null, undefined.",
    },
  ],
  "react-i-1": [
    {
      question: "À quel moment se déclenche useEffect avec [] comme deps ?",
      options: [
        "À chaque rendu",
        "Une fois au montage seulement",
        "Au démontage seulement",
        "Jamais",
      ],
      correctIndex: 1,
      explanation: "Avec un tableau de deps vide, l'effect s'exécute une seule fois (après le premier render).",
    },
    {
      question: "Pourquoi retourner une fonction depuis useEffect ?",
      options: [
        "Pour debug",
        "C'est la fonction de cleanup (avant le prochain effect ou au démontage)",
        "Pour la performance",
        "Inutile",
      ],
      correctIndex: 1,
      explanation: "Le return de useEffect = fonction de nettoyage. Idéal pour clearInterval, removeEventListener, abort fetch.",
    },
  ],
  "react-a-3": [
    {
      question: "Faut-il utiliser useMemo partout ?",
      options: [
        "Oui, toujours",
        "Non, seulement quand on a un VRAI problème de performance mesuré",
        "Jamais",
        "Pour les fonctions seulement",
      ],
      correctIndex: 1,
      explanation: "useMemo a un coût (mémorisation, comparaison). Sur du code rapide, ça peut être plus lent que de recalculer.",
    },
  ],

  /* ──────────── PHP ──────────── */
  "php-b-1": [
    {
      question: "Quelle est la différence entre \"...\" et '...' en PHP ?",
      options: [
        "Aucune",
        "Les doubles interprètent $variables, les simples non",
        "Les simples sont plus rapides",
        "Les doubles obligent à échapper",
      ],
      correctIndex: 1,
      explanation: "echo \"Bonjour $nom\" affiche la valeur. echo 'Bonjour $nom' affiche littéralement '$nom'.",
    },
    {
      question: "Que fait <?= ?>",
      options: [
        "Commentaire",
        "Raccourci pour <?php echo ?>",
        "Bloc HTML",
        "Inclure un fichier",
      ],
      correctIndex: 1,
      explanation: "<?= $variable ?> est équivalent à <?php echo $variable; ?>. Pratique dans les templates.",
    },
  ],
  "php-i-2": [
    {
      question: "Pour récupérer une valeur depuis un formulaire HTML method=\"POST\" :",
      options: ["$_GET", "$_POST", "$_REQUEST", "$_FORM"],
      correctIndex: 1,
      explanation: "$_POST récupère les données du corps de la requête POST. $_GET pour les paramètres d'URL.",
    },
    {
      question: "filter_var avec FILTER_VALIDATE_EMAIL retourne :",
      options: [
        "true ou false",
        "L'email si valide, false sinon",
        "Une erreur",
        "L'email transformé",
      ],
      correctIndex: 1,
      explanation: "Retourne l'email original si valide, false sinon. Pratique pour valider et récupérer en une étape.",
    },
  ],
  "php-a-3": [
    {
      question: "Que sont les 'requêtes préparées' en PDO ?",
      options: [
        "Requêtes cachées",
        "Requêtes où les paramètres sont liés séparément du SQL (anti-injection)",
        "Requêtes compilées en avance",
        "Requêtes ordonnées",
      ],
      correctIndex: 1,
      explanation: "Le SQL est compilé, puis on bind les valeurs. Impossible d'injecter du SQL via les paramètres.",
    },
    {
      question: "PDO::FETCH_ASSOC retourne :",
      options: [
        "Un tableau indexé (0, 1, 2...)",
        "Un tableau associatif (clés = noms de colonnes)",
        "Un objet",
        "Une chaîne JSON",
      ],
      correctIndex: 1,
      explanation: "FETCH_ASSOC = clés = noms de colonnes. FETCH_NUM = indices numériques. FETCH_OBJ = objet stdClass.",
    },
  ],

  /* ──────────── SQL ──────────── */
  "sql-b-1": [
    {
      question: "SQL est-il sensible à la casse ?",
      options: [
        "Oui, strictement",
        "Les mots-clés non, les valeurs oui (selon la BD)",
        "Toujours en majuscules",
        "Toujours en minuscules",
      ],
      correctIndex: 1,
      explanation: "SELECT, select, Select fonctionnent. Mais 'Marie' != 'marie' pour les VALEURS dans la plupart des BD.",
    },
    {
      question: "Comment renommer une colonne dans le résultat ?",
      options: ["RENAME", "AS", "INTO", "->"],
      correctIndex: 1,
      explanation: "SELECT name AS nom FROM users. AS est même optionnel : SELECT name nom FROM users marche aussi.",
    },
  ],
  "sql-b-2": [
    {
      question: "Quel caractère est le joker pour 'n'importe quelle suite de caractères' avec LIKE ?",
      options: ["*", "?", "%", "_"],
      correctIndex: 2,
      explanation: "% = 0 ou plusieurs caractères. _ = exactement 1 caractère. * est utilisé ailleurs (SELECT *).",
    },
    {
      question: "Pour combiner WHERE age > 18 ET name = 'Marie' :",
      options: ["WHERE age > 18 + name = 'Marie'", "WHERE age > 18 AND name = 'Marie'", "WHERE age > 18 & name = 'Marie'", "WHERE age > 18, name = 'Marie'"],
      correctIndex: 1,
      explanation: "AND combine plusieurs conditions. OR pour 'ou'. Parenthèses pour grouper.",
    },
  ],
  "sql-i-1": [
    {
      question: "Combien y a-t-il de types de JOIN principaux ?",
      options: ["1", "2", "4 (INNER, LEFT, RIGHT, FULL OUTER)", "Illimité"],
      correctIndex: 2,
      explanation: "INNER (intersection), LEFT (tout à gauche), RIGHT (tout à droite), FULL OUTER (tout). Il y a aussi CROSS JOIN (produit cartésien).",
    },
    {
      question: "Que se passe-t-il si on oublie la condition ON ?",
      options: [
        "Erreur",
        "Produit cartésien (chaque ligne de A avec chaque ligne de B) — explosion de données",
        "JOIN ignoré",
        "Rien",
      ],
      correctIndex: 1,
      explanation: "Sans ON, c'est un CROSS JOIN implicite. 1000 × 1000 = 1M de lignes. Très dangereux.",
    },
  ],
  "sql-a-2": [
    {
      question: "Combien d'index conseiller sur une grande table ?",
      options: [
        "Aucun",
        "Sur toutes les colonnes",
        "Sur les colonnes utilisées dans WHERE/JOIN/ORDER BY uniquement",
        "Au moins 10",
      ],
      correctIndex: 2,
      explanation: "Trop d'index = INSERT/UPDATE lents et stockage gaspillé. Indexez seulement ce qui est interrogé.",
    },
  ],
  "sql-a-3": [
    {
      question: "Que signifie l'acronyme ACID ?",
      options: [
        "Atomic, Consistent, Isolated, Durable",
        "Add, Create, Insert, Delete",
        "All, Cache, Index, Data",
        "Async, Concurrent, Indexed, Distributed",
      ],
      correctIndex: 0,
      explanation: "ACID = propriétés d'une transaction fiable. Toutes les BD relationnelles respectent ACID.",
    },
  ],
};

import { QUIZ_EXTRAS_V2 } from "./quizExtras2";
import { getPoolQuestions } from "./quizPools";
import { getGlobalQuestions } from "./quizGlobalPool";

/** Minimum de questions garanti par étape */
const MIN_QUESTIONS_PER_STEP = 40;

/**
 * Retourne toutes les questions pour une étape :
 *  1. Question native (depuis tutorials.ts)
 *  2. Questions spécifiques (QUIZ_EXTRAS + QUIZ_EXTRAS_V2)
 *  3. Complète depuis le pool partagé du langage
 *  4. Complète depuis le pool global pour atteindre 40+ questions
 */
export function getAllQuizzes(stepId: string, nativeQuiz: QuizQuestion): QuizQuestion[] {
  const extras = QUIZ_EXTRAS[stepId] || [];
  const extras2 = QUIZ_EXTRAS_V2[stepId] || [];
  const specific = [nativeQuiz, ...extras, ...extras2];

  const languageRemaining = Math.max(0, MIN_QUESTIONS_PER_STEP - specific.length);
  const poolQuestions = languageRemaining > 0 ? getPoolQuestions(stepId, languageRemaining) : [];

  // Dedupe by question text from the language pool first
  const seen = new Set(specific.map((q) => q.question));
  const uniquePool = poolQuestions.filter((q) => !seen.has(q.question));

  const withLanguagePool = [...specific, ...uniquePool];
  const globalRemaining = Math.max(0, MIN_QUESTIONS_PER_STEP - withLanguagePool.length);
  const globalQuestions = globalRemaining > 0 ? getGlobalQuestions(stepId, globalRemaining) : [];

  const seenAll = new Set(withLanguagePool.map((q) => q.question));
  const uniqueGlobal = globalQuestions.filter((q) => !seenAll.has(q.question));

  return [...withLanguagePool, ...uniqueGlobal];
}
