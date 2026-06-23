/**
 * Pools de questions PARTAGÉES par langage.
 * Quand une étape a moins de 20 questions, on complète depuis ce pool.
 * Chaque pool contient des questions générales sur le langage.
 */

import { QuizQuestion } from "./tutorials";

/* ════════════════════════ HTML POOL ════════════════════════ */
export const HTML_POOL: QuizQuestion[] = [
  { question: "Quelle balise HTML représente le pied de page d'une section ?", options: ["<bottom>", "<footer>", "<aside>", "<end>"], correctIndex: 1, explanation: "<footer> représente le pied de page (de la page ou d'une section)." },
  { question: "Quelle est la signification de l'attribut 'rel' dans <link rel='stylesheet'> ?", options: ["Relative path", "Relationship (relation entre les ressources)", "Reload", "Release"], correctIndex: 1, explanation: "rel = relationship. Indique le type de relation : stylesheet, icon, preload, etc." },
  { question: "Quelle balise affiche du texte préformaté (espaces et sauts de ligne conservés) ?", options: ["<code>", "<pre>", "<text>", "<raw>"], correctIndex: 1, explanation: "<pre> conserve les espaces et la mise en forme. Souvent combinée avec <code>." },
  { question: "Quel attribut HTML5 permet la validation native d'un email ?", options: ["validate='email'", "type='email'", "format='email'", "check='email'"], correctIndex: 1, explanation: "<input type='email'> active la validation native du navigateur." },
  { question: "Quelle est la différence entre <em> et <i> ?", options: ["Aucune", "<em> a un sens sémantique (emphase), <i> est purement visuel", "<i> est obsolète", "<em> est obsolète"], correctIndex: 1, explanation: "<em> = sens (emphase). <i> = juste italique. Préférer <em> pour le sens." },
  { question: "À quoi sert l'attribut 'tabindex' ?", options: ["Définir l'ordre de tabulation au clavier", "Espacer du texte", "Indenter", "Marquer un onglet"], correctIndex: 0, explanation: "tabindex contrôle l'ordre de focus avec Tab. 0 = ordre naturel, -1 = pas dans le flow, >0 = ordre prioritaire (à éviter)." },
  { question: "Quelle balise est meilleure pour un menu de navigation ?", options: ["<menu>", "<nav>", "<list>", "<div>"], correctIndex: 1, explanation: "<nav> est sémantique. Indique aux lecteurs d'écran 'voici la navigation principale'." },
  { question: "Que fait l'attribut 'download' sur un <a> ?", options: ["Télécharge le site", "Force le téléchargement du fichier au lieu de l'ouvrir", "Active une animation", "Rien"], correctIndex: 1, explanation: "download='nom.pdf' télécharge au lieu d'ouvrir. Le nom est optionnel (utilise le nom du fichier)." },
  { question: "L'attribut 'placeholder' sur un input :", options: ["Le rend obligatoire", "Affiche un texte d'aide qui disparaît à la saisie", "Sauvegarde la valeur", "Limite les caractères"], correctIndex: 1, explanation: "placeholder='Votre email' affiche un texte grisé qui disparaît dès qu'on tape. N'est PAS une valeur par défaut." },
  { question: "Que représente la balise <dfn> ?", options: ["Définition d'un terme", "Default", "Désactivation", "Dossier"], correctIndex: 0, explanation: "<dfn> marque la définition d'un terme. Souvent en italique par défaut, utile pour les glossaires." },
  { question: "Pour insérer une vidéo YouTube :", options: ["<video src='youtube...'>", "<iframe src='youtube.com/embed/...'>", "<youtube>", "<embed src='...'>"], correctIndex: 1, explanation: "YouTube fournit du code <iframe> dans 'Partager > Intégrer'." },
  { question: "Quelle est la BONNE structure d'un formulaire d'inscription ?", options: ["<form><div>...</div></form>", "<form><label>...<input></label></form>", "<form><input/></form>", "<input form='register'>"], correctIndex: 1, explanation: "Toujours associer <label> à chaque <input>, idéalement avec for='id' ou en imbriquant l'input dans le label." },
  { question: "Que fait <meta name='viewport' content='width=device-width, initial-scale=1.0'> ?", options: ["Rien", "Rend le site responsive sur mobile", "Définit la résolution", "Cache la barre d'URL"], correctIndex: 1, explanation: "INDISPENSABLE. Sans cette balise, votre site sera zoomé dézoomé sur mobile." },
  { question: "L'élément <output> est utilisé pour :", options: ["Afficher le résultat d'un calcul", "Logs serveur", "Console", "Sortie standard"], correctIndex: 0, explanation: "<output> affiche le résultat d'une opération (calcul, formulaire). Sémantique." },
  { question: "Pour grouper des options d'un <select> :", options: ["<group>", "<optgroup>", "<options>", "<menu>"], correctIndex: 1, explanation: "<optgroup label='Europe'><option>France</option>...</optgroup> regroupe les options." },
  { question: "Combien de balises <h1> par page selon les bonnes pratiques SEO ?", options: ["Aucune limite", "1 seule (idéalement)", "Maximum 3", "Au moins 5"], correctIndex: 1, explanation: "Une seule <h1> par page (titre principal). Sinon, Google a du mal à identifier le sujet principal." },
  { question: "Que représente la balise <time> ?", options: ["Un compteur", "Une date ou heure (sémantique)", "Une animation", "Un timer JS"], correctIndex: 1, explanation: "<time datetime='2026-01-15'>15 janvier</time> aide les moteurs de recherche à comprendre les dates." },
  { question: "Quel attribut sur <a> améliore la sécurité avec target='_blank' ?", options: ["rel='noopener'", "rel='secure'", "secure='true'", "Aucun nécessaire"], correctIndex: 0, explanation: "rel='noopener noreferrer' empêche la page ouverte d'accéder à window.opener (sécurité)." },
  { question: "L'attribut 'spellcheck' :", options: ["Active/désactive la vérification orthographique", "Lance un correcteur", "Inutile", "Crypte le contenu"], correctIndex: 0, explanation: "spellcheck='true' ou 'false' sur un input/textarea contrôle la vérification du navigateur." },
  { question: "Une balise vide se termine par :", options: ["</balise>", "/>", "Les deux fonctionnent", "Rien"], correctIndex: 2, explanation: "En HTML5, <img /> et <img> sont tous deux valides. Le / final est optionnel mais courant pour la lisibilité." },
  { question: "Quel attribut empêche un input d'être modifié mais permet sa lecture ?", options: ["disabled", "readonly", "frozen", "locked"], correctIndex: 1, explanation: "readonly affiche normalement et est envoyé au submit. disabled est grisé et NON envoyé au submit." },
  { question: "L'attribut 'accept' sur input type='file' :", options: ["Accepte tous les fichiers", "Filtre les types de fichiers (ex: 'image/*')", "Auto-upload", "Compression"], correctIndex: 1, explanation: "accept='.pdf,.docx' ou 'image/*' restreint les types proposés dans le file picker." },
  { question: "Le format de date HTML5 attendu par type='date' :", options: ["DD/MM/YYYY", "YYYY-MM-DD", "MM-DD-YYYY", "Timestamp"], correctIndex: 1, explanation: "Format ISO 8601 : YYYY-MM-DD. L'affichage est localisé automatiquement." },
];

/* ════════════════════════ CSS POOL ════════════════════════ */
export const CSS_POOL: QuizQuestion[] = [
  { question: "Quelle propriété CSS rend un élément invisible mais conserve sa place ?", options: ["display: none", "visibility: hidden", "opacity: 0", "Les 2 dernières"], correctIndex: 3, explanation: "visibility:hidden et opacity:0 cachent visuellement mais gardent l'espace. display:none retire complètement du flow." },
  { question: "Comment centrer verticalement avec Flexbox ?", options: ["vertical-align: middle", "align-items: center (sur le parent)", "margin: auto", "center: true"], correctIndex: 1, explanation: "Le parent en display:flex + align-items:center centre verticalement les enfants." },
  { question: "Que fait position: sticky ?", options: ["Reste fixe", "Comportement normal puis fixe quand on scroll au seuil défini", "Identique à fixed", "Erreur"], correctIndex: 1, explanation: "sticky combine relative + fixed. L'élément 'colle' en haut (top:0) quand on atteint sa position." },
  { question: "z-index ne fonctionne QUE sur :", options: ["Tous les éléments", "Les éléments positionnés (relative, absolute, fixed, sticky)", "Display block uniquement", "Les images"], correctIndex: 1, explanation: "z-index est ignoré si position est 'static' (défaut). Toujours préciser une position." },
  { question: "Quelle propriété active l'accélération GPU ?", options: ["gpu: true", "transform: translateZ(0) ou will-change", "speed: high", "accelerate: true"], correctIndex: 1, explanation: "transform:translateZ(0) force la création d'une couche GPU. will-change indique au navigateur quoi optimiser." },
  { question: "Comment cacher uniquement aux lecteurs d'écran ?", options: ["display:none", "visibility:hidden", "aria-hidden='true'", "hidden='screen-reader'"], correctIndex: 2, explanation: "aria-hidden='true' cache aux assistants mais reste visible. display:none cache aux deux." },
  { question: "object-fit: cover sur une <img> :", options: ["Étire l'image", "Couvre tout le conteneur en gardant les proportions (crop si besoin)", "Réduit", "Affiche en miniature"], correctIndex: 1, explanation: "cover : remplit tout sans déformer (crop si besoin). contain : tient dedans (peut laisser du vide)." },
  { question: "calc(100% - 20px) :", options: ["Erreur", "Calcule 100% moins 20px (utile en mélange d'unités)", "Pas supporté", "Identique à 80%"], correctIndex: 1, explanation: "calc() permet de mélanger les unités. Espaces autour des opérateurs OBLIGATOIRES." },
  { question: "Pour un texte qui ne dépasse pas et finit par '…' :", options: ["text-overflow: ellipsis", "overflow: hidden seul", "Les deux + white-space:nowrap + width", "Impossible"], correctIndex: 2, explanation: "Recette : overflow:hidden + text-overflow:ellipsis + white-space:nowrap + width définie." },
  { question: "Quelle unité de couleur permet 16M de couleurs ?", options: ["RGB", "HEX", "HSL", "Les 3"], correctIndex: 3, explanation: "Toutes ces unités couvrent les 16M (24 bits) de couleurs. Avec alpha (RGBA, HSLA), ajoute la transparence." },
  { question: "Quelle propriété arrondit les coins ?", options: ["border-radius", "corner-radius", "round-corners", "border-curve"], correctIndex: 0, explanation: "border-radius. Valeur unique pour tous les coins, ou 4 valeurs (top-left, top-right, bottom-right, bottom-left)." },
  { question: "background-attachment: fixed fait :", options: ["Le fond reste fixe au scroll", "Le fond bouge", "Erreur", "Cache le fond"], correctIndex: 0, explanation: "Le fond reste à la même position lors du scroll. Effet parallax basique." },
  { question: "Quelle pseudo-classe stylise un input invalide ?", options: [":invalid", ":wrong", ":error", ":fail"], correctIndex: 0, explanation: "input:invalid s'applique aux champs qui échouent la validation HTML5. input:valid pour l'inverse." },
  { question: "cursor: pointer :", options: ["Affiche un curseur main (cliquable)", "Cache le curseur", "Le rend rouge", "Désactive le clic"], correctIndex: 0, explanation: "Standard pour signaler qu'un élément est cliquable. À ajouter sur les éléments interactifs non-natifs." },
  { question: "white-space: nowrap fait :", options: ["Empêche les sauts de ligne automatiques", "Supprime les espaces", "Ajoute des espaces", "Rien"], correctIndex: 0, explanation: "Le texte reste sur une seule ligne, même s'il dépasse. Utile pour les boutons, labels courts." },
  { question: "Pour un dégradé conique :", options: ["linear-gradient()", "radial-gradient()", "conic-gradient()", "round-gradient()"], correctIndex: 2, explanation: "conic-gradient(from 0deg, red, blue, green) crée un dégradé en arc de cercle. Utile pour les pie charts." },
  { question: "filter: blur(5px) sur une image :", options: ["Flou de 5px", "Rotation", "Inverse les couleurs", "Erreur"], correctIndex: 0, explanation: "filter accepte blur, brightness, contrast, grayscale, hue-rotate, saturate, sepia, drop-shadow." },
  { question: "Quelle propriété définit la couleur du texte ?", options: ["color", "text-color", "font-color", "foreground"], correctIndex: 0, explanation: "color (pas font-color !). C'est l'une des propriétés les plus utilisées." },
  { question: "Pour un texte souligné non-cliquable :", options: ["text-decoration: underline", "border-bottom: 1px solid", "Les deux marchent", "Aucune"], correctIndex: 2, explanation: "Les deux. border-bottom permet plus de contrôle (espacement, couleur différente)." },
  { question: "all: unset fait :", options: ["Réinitialise TOUTES les propriétés CSS de l'élément", "Cache", "Tout en gris", "Bug"], correctIndex: 0, explanation: "Reset complet (utile pour buttons, links qui héritent de styles indésirables)." },
  { question: "Pour cibler le 3e enfant d'un type :", options: [":nth-of-type(3)", ":third-child", ":child(3)", ":3"], correctIndex: 0, explanation: ":nth-of-type(3) = 3e enfant du même type. :nth-child(3) = 3e enfant tout court (peu importe le type)." },
  { question: "Quelle propriété limite la largeur maximale ?", options: ["width: 100%", "max-width", "limit-width", "max: width"], correctIndex: 1, explanation: "max-width permet de ne pas dépasser une certaine valeur (responsive friendly). Combiner avec width: 100%." },
  { question: "::placeholder permet de styliser :", options: ["L'input lui-même", "Le texte du placeholder", "Le label", "Rien"], correctIndex: 1, explanation: "input::placeholder { color: red; } change la couleur du texte d'indication. Pseudo-élément." },
];

/* ════════════════════════ JAVASCRIPT POOL ════════════════════════ */
export const JS_POOL: QuizQuestion[] = [
  { question: "Quel est le résultat de [] + [] ?", options: ["[]", "''", "0", "Erreur"], correctIndex: 1, explanation: "Bizarrerie JS : [] + [] = '' (string vide). [] est converti en string vide via toString()." },
  { question: "Quel est le résultat de 0.1 + 0.2 ?", options: ["0.3", "0.30000000000000004", "0", "Erreur"], correctIndex: 1, explanation: "Erreur de précision IEEE 754 (commune à tous les langages). Utilisez .toFixed(1) ou des bibliothèques pour la précision." },
  { question: "Comment obtenir un nombre aléatoire entre 0 et 9 ?", options: ["Math.random()", "Math.floor(Math.random() * 10)", "Math.round(Math.random())", "random(10)"], correctIndex: 1, explanation: "Math.random() = 0 à 1 (exclu). × 10 = 0 à 10. Math.floor = entier (0 à 9)." },
  { question: "JSON.parse(JSON.stringify(obj)) sert à :", options: ["Logger", "Cloner profondément un objet simple", "Crypter", "Comparer"], correctIndex: 1, explanation: "Cloning profond rapide pour objets sans fonctions/dates/Map/Set. Sinon utilisez structuredClone()." },
  { question: "Quelle méthode convertit '42' en 42 (number) ?", options: ["parseInt('42')", "Number('42')", "+'42'", "Les 3 fonctionnent"], correctIndex: 3, explanation: "Les trois marchent. Number() est strict, parseInt() s'arrête au premier non-chiffre." },
  { question: "Quel opérateur est l'opérateur de coalescence des null ?", options: ["||", "??", "&&", "?."], correctIndex: 1, explanation: "?? retourne le 2e opérande SI le 1er est null/undefined. || considère aussi 0, '', false comme falsy." },
  { question: "user?.address?.city signifie :", options: [
    "Erreur si user existe pas",
    "Retourne undefined si user ou address est null/undefined",
    "Affiche city",
    "Crée city"
  ], correctIndex: 1, explanation: "Optional chaining (?.) évite les erreurs en cascade. Retourne undefined si une partie est null/undefined." },
  { question: "setTimeout(fn, 0) :", options: [
    "Exécute immédiatement",
    "Exécute après la pile actuelle (async, plus tard que 0ms)",
    "Erreur",
    "N'exécute jamais"
  ], correctIndex: 1, explanation: "Met en queue. Sera exécuté APRÈS le code synchrone actuel, et même APRÈS les microtâches (Promise.then)." },
  { question: "Promise.resolve(1).then(v => v + 1) :", options: [
    "Retourne 2",
    "Retourne Promise<2>",
    "Erreur",
    "Retourne 1"
  ], correctIndex: 1, explanation: ".then() retourne TOUJOURS une nouvelle Promise. await la dépile pour avoir la valeur." },
  { question: "const obj = { a: 1 }; obj.a = 2 :", options: [
    "Erreur (const)",
    "Marche : on modifie la propriété, pas la référence",
    "obj devient null",
    "Crée une copie"
  ], correctIndex: 1, explanation: "const empêche de REASSIGNER obj. Mais on peut modifier ses propriétés. Pour vrai readonly, Object.freeze()." },
  { question: "Comment vérifier qu'une valeur est un tableau ?", options: ["typeof === 'array'", "Array.isArray(x)", "x instanceof Array", "Les 2 dernières"], correctIndex: 3, explanation: "Array.isArray() est le plus sûr. instanceof échoue à travers les frames/iframes. typeof retourne 'object' pour un tableau." },
  { question: "[1, 2, 3].includes(2) retourne :", options: ["true", "false", "1", "2"], correctIndex: 0, explanation: ".includes() retourne un booléen. .indexOf() retournerait 1 (l'index)." },
  { question: "JSON.stringify({a: undefined}) retourne :", options: ["'{\"a\": undefined}'", "'{}'", "Erreur", "'{a: null}'"], correctIndex: 1, explanation: "undefined est ignoré par JSON.stringify pour les objets. Pour les tableaux, devient 'null'." },
  { question: "Que fait Array.from({length: 3}) ?", options: ["[]", "[undefined, undefined, undefined]", "[0, 1, 2]", "Erreur"], correctIndex: 1, explanation: "Crée un tableau de 3 éléments undefined. Avec mapping : Array.from({length:3}, (_,i)=>i) = [0,1,2]." },
  { question: "Quelle méthode boucle SANS retourner de valeur ?", options: [".map()", ".filter()", ".forEach()", ".reduce()"], correctIndex: 2, explanation: ".forEach() exécute une action mais retourne undefined. Utilisez .map() si vous voulez un nouveau tableau." },
  { question: "function* fait :", options: ["Génère une fonction", "Définit un generator (yield)", "Erreur", "Multiplication"], correctIndex: 1, explanation: "Generator function : peut être pausée avec yield et reprise. Itérable avec for...of." },
  { question: "x ||= 5 :", options: ["Toujours assigne 5", "Assigne 5 si x est falsy", "Erreur", "Compare"], correctIndex: 1, explanation: "Opérateur d'assignation logique (ES2021). Équivalent à x = x || 5. Similaire : ??=, &&=." },
  { question: "Symbol.for('key') :", options: ["Crée un symbol unique", "Crée/récupère un symbol dans le registre global", "Erreur", "Trouve une clé"], correctIndex: 1, explanation: "Symbol('a') !== Symbol('a') (toujours uniques). Symbol.for('a') === Symbol.for('a') (registre partagé)." },
  { question: "Un Set peut contenir :", options: ["Valeurs uniques seulement", "Doublons", "Que des strings", "Que des nombres"], correctIndex: 0, explanation: "new Set([1,1,2,3,3]) = Set {1, 2, 3}. Pratique pour dédupliquer un tableau : [...new Set(arr)]." },
  { question: "Une Map différencie de Object par :", options: ["Aucune différence", "Clés peuvent être de n'importe quel type, ordre garanti", "Plus rapide", "Pas d'API"], correctIndex: 1, explanation: "Map autorise des clés objets, garde l'ordre d'insertion, a .size et est itérable nativement." },
  { question: "(function(){})() est :", options: ["Erreur", "IIFE (fonction auto-exécutée)", "Sans effet", "Hoisting"], correctIndex: 1, explanation: "Immediately Invoked Function Expression. Crée un scope isolé. Moins utile avec les modules ES6." },
  { question: "globalThis est :", options: [
    "Inutile",
    "Référence universelle à l'objet global (window, global, self)",
    "Une variable",
    "Erreur"
  ], correctIndex: 1, explanation: "globalThis est compatible navigateur (window), Node.js (global), worker (self). Standard moderne." },
  { question: "Le mode strict s'active avec :", options: ["'use strict'", "strict: true", "@strict", "Aucun moyen"], correctIndex: 0, explanation: "'use strict' en haut du fichier ou de la fonction. Active une syntaxe plus stricte. Implicite dans les modules ES." },
];

/* ════════════════════════ PYTHON POOL ════════════════════════ */
export const PYTHON_POOL: QuizQuestion[] = [
  { question: "Quelle est la version Python recommandée en 2026 ?", options: ["Python 2.7", "Python 3.8+", "Python 3.11+", "Python 4"], correctIndex: 2, explanation: "Python 2 est mort depuis 2020. Préférer 3.11+ pour les améliorations de performance et nouvelles features." },
  { question: "Comment installer une bibliothèque ?", options: ["python install", "pip install nom", "import nom", "py add nom"], correctIndex: 1, explanation: "pip install nom-de-la-lib. Pour un projet : utilisez un environnement virtuel (venv)." },
  { question: "type('hello') retourne :", options: ["'string'", "<class 'str'>", "'str'", "Erreur"], correctIndex: 1, explanation: "type() retourne la classe de l'objet. type('hello').__name__ pour juste 'str'." },
  { question: "len('Python') :", options: ["5", "6", "Erreur", "1"], correctIndex: 1, explanation: "len() retourne le nombre de caractères pour une string, d'éléments pour une liste/dict/set." },
  { question: "'Python'[1:4] :", options: ["'Pyt'", "'yth'", "'ytho'", "Erreur"], correctIndex: 1, explanation: "Slicing [start:stop] : indices 1, 2, 3 (stop exclu). Donc 'yth'." },
  { question: "'-'.join(['a', 'b', 'c']) :", options: ["'abc'", "'a-b-c'", "'-a-b-c-'", "Erreur"], correctIndex: 1, explanation: "join() concatène les éléments avec le séparateur entre eux." },
  { question: "5 // 2 en Python retourne :", options: ["2.5", "2", "3", "Erreur"], correctIndex: 1, explanation: "// = division ENTIÈRE. 5 / 2 = 2.5 (division normale). 5 % 2 = 1 (modulo)." },
  { question: "Comment vérifier qu'un élément est dans une liste ?", options: [".contains(x)", "x in liste", ".has(x)", ".find(x)"], correctIndex: 1, explanation: "5 in [1, 2, 3] = False. Marche aussi pour string : 'h' in 'hello'." },
  { question: "Pour copier une liste sans référence partagée :", options: ["b = a", "b = a.copy() ou b = a[:]", "b = a.clone()", "b = list(a)"], correctIndex: 1, explanation: "b = a partage la référence. .copy() ou [:] crée une copie superficielle. copy.deepcopy() pour profonde." },
  { question: "Un tuple se déclare avec :", options: ["[]", "()", "{}", "<>"], correctIndex: 1, explanation: "(1, 2, 3) crée un tuple (immutable). Tuple d'un seul élément : (1,) avec la virgule." },
  { question: "Comment fusionner 2 dictionnaires (Python 3.9+) ?", options: ["d1 + d2", "d1 | d2", "d1.merge(d2)", "Impossible"], correctIndex: 1, explanation: "| (pipe) fusionne deux dicts depuis Python 3.9. {**d1, **d2} marche aussi." },
  { question: "any([False, True, False]) :", options: ["True", "False", "Erreur", "1"], correctIndex: 0, explanation: "any() = True si au moins un élément est truthy. all() = True si TOUS sont truthy." },
  { question: "zip([1,2], ['a','b']) produit :", options: ["[1, 'a', 2, 'b']", "[(1, 'a'), (2, 'b')]", "Erreur", "[1, 2, 'a', 'b']"], correctIndex: 1, explanation: "zip combine plusieurs itérables. dict(zip(keys, values)) = recette pour créer un dict." },
  { question: "enumerate(['a', 'b']) génère :", options: ["[(0, 'a'), (1, 'b')]", "['a', 'b']", "[0, 1]", "Erreur"], correctIndex: 0, explanation: "enumerate() ajoute l'index. for i, item in enumerate(liste): est très idiomatique." },
  { question: "isinstance(5, int) :", options: ["True", "False", "5", "Erreur"], correctIndex: 0, explanation: "isinstance(obj, type) vérifie le type. Mieux que type(obj) == int car gère l'héritage." },
  { question: "Pour la valeur absolue :", options: ["absolute(x)", "abs(x)", "x.abs()", "Math.abs(x)"], correctIndex: 1, explanation: "abs(-5) = 5. Builtin Python. Marche pour int, float, complex." },
  { question: "Le walrus operator := permet :", options: ["Comparaison", "Assigner DANS une expression (Python 3.8+)", "Multiplication", "Inversion"], correctIndex: 1, explanation: "if (n := len(a)) > 10: ... assigne ET teste en même temps. Pratique mais à utiliser modérément." },
  { question: "Les dataclass (Python 3.7+) :", options: [
    "Inutile",
    "Génèrent __init__, __repr__, __eq__ automatiquement",
    "Plus rapides",
    "Obsolète"
  ], correctIndex: 1, explanation: "@dataclass au-dessus d'une classe = beaucoup de code en moins pour les classes 'data containers'." },
  { question: "f'{x:.2f}' formate :", options: ["x en string", "x avec 2 décimales", "x × 2", "Erreur"], correctIndex: 1, explanation: "Format spec : .2f = 2 décimales. .0f = entier. ,.2f = avec séparateur de milliers." },
  { question: "Le module pathlib remplace :", options: ["os.path (moderne, OO)", "json", "datetime", "math"], correctIndex: 0, explanation: "from pathlib import Path; Path('a/b/c.txt') est plus pythonique que os.path.join('a','b','c.txt')." },
];

/* ════════════════════════ TYPESCRIPT POOL ════════════════════════ */
export const TS_POOL: QuizQuestion[] = [
  { question: "Le type 'any' devrait être :", options: ["Toujours utilisé", "Évité au maximum", "Identique à unknown", "Plus rapide"], correctIndex: 1, explanation: "any désactive le typage. À éviter sauf migration depuis JS. Préférez unknown si vous ne savez pas." },
  { question: "as string fait :", options: ["Convertit en string", "Assertion de type (force TS à considérer comme string)", "Crée une copie", "Erreur"], correctIndex: 1, explanation: "as = type assertion. Force TS à TRAITER la valeur comme un type. À utiliser avec parcimonie." },
  { question: "satisfies vs as :", options: ["Identiques", "satisfies VÉRIFIE la conformité sans élargir le type", "satisfies est obsolète", "as est obsolète"], correctIndex: 1, explanation: "TS 4.9+ : `obj satisfies Type` vérifie la conformité tout en préservant le type littéral exact." },
  { question: "namespace est :", options: ["Recommandé en 2026", "Obsolète, utilisez les modules ES6", "Indispensable", "Identique à module"], correctIndex: 1, explanation: "namespace était utile avant les modules ES. Aujourd'hui, préférez import/export." },
  { question: "Le type Record<K, V> :", options: ["Crée un objet avec clés K et valeurs V", "Enregistre une valeur", "Logger", "Erreur"], correctIndex: 0, explanation: "type Roles = Record<'admin'|'user', string[]> = { admin: string[], user: string[] }." },
  { question: "infer permet :", options: ["Inférer un type DANS un conditional type", "Ignorer un type", "Comparer", "Importer"], correctIndex: 0, explanation: "T extends Array<infer U> ? U : never extrait le type des éléments d'un tableau." },
  { question: "keyof T retourne :", options: [
    "Les valeurs de T",
    "Une union des clés de T",
    "Le type T",
    "Erreur"
  ], correctIndex: 1, explanation: "keyof { a: string, b: number } = 'a' | 'b'. Très utile pour les fonctions génériques." },
  { question: "typeof en TypeScript :", options: [
    "Identique à JS",
    "S'utilise aussi comme opérateur de type",
    "Renommé",
    "Obsolète"
  ], correctIndex: 1, explanation: "type T = typeof maVariable. Récupère le type de la variable, pratique pour réutiliser." },
  { question: "Pour ignorer une erreur TS sur une ligne :", options: ["// @ts-ignore", "// ignore", "/* ts:off */", "// noerror"], correctIndex: 0, explanation: "// @ts-ignore (à éviter !) ou mieux // @ts-expect-error qui signale si l'erreur disparaît." },
  { question: "Type discriminant :", options: [
    "type Result = {ok: true; data} | {ok: false; error}",
    "Erreur",
    "Inutile",
    "Toujours en classes"
  ], correctIndex: 0, explanation: "Union avec une propriété commune (discriminant) qui aide TS à narrow le type." },
  { question: "Les enums sont :", options: ["Recommandés", "Discutés (préférer const + as const)", "Obsolètes", "Privés"], correctIndex: 1, explanation: "TS enum a ses critiques (génération de code, opaque). Beaucoup préfèrent : const Color = {Red:'red'} as const." },
  { question: "Pour rendre un paramètre optionnel :", options: ["param?", "param!", "?param", "Aucun"], correctIndex: 0, explanation: "function f(x: number, y?: number) — y est optionnel (peut être undefined)." },
  { question: "Le ! après une variable :", options: ["Assertion non-null (x! dit à TS : pas null/undefined)", "Négation", "Erreur", "Important"], correctIndex: 0, explanation: "Non-null assertion. À utiliser quand vous SAVEZ qu'une valeur n'est pas null mais TS pense que oui." },
  { question: "tsconfig.json strict: true :", options: [
    "Active toutes les options strictes (strictNullChecks, noImplicitAny, etc.)",
    "Rejette tout code",
    "Désactive",
    "Mode lent"
  ], correctIndex: 0, explanation: "Recommandé pour les nouveaux projets. Active 7-8 options strictes pour une meilleure sécurité de type." },
  { question: "Conditional type : T extends U ? X : Y :", options: ["Erreur", "Si T est assignable à U, retourne X, sinon Y", "Boucle", "Inutile"], correctIndex: 1, explanation: "Type ternaire ! type IsString<T> = T extends string ? 'oui' : 'non'." },
  { question: "Pour décrire une fonction typée :", options: [
    "type F = (x: number) => string",
    "type F = function(x: number): string",
    "type F = (number) -> string",
    "Aucun"
  ], correctIndex: 0, explanation: "Syntaxe arrow pour les types de fonctions. Très courant pour typer les callbacks." },
  { question: "Le type unknown :", options: [
    "Identique à any",
    "Top type sûr : il faut narrow avant de l'utiliser",
    "Erreur",
    "Identique à void"
  ], correctIndex: 1, explanation: "unknown accepte tout MAIS empêche son usage tant qu'on ne l'a pas typé (narrow). Plus sûr que any." },
  { question: "Les overloads de fonction permettent :", options: [
    "Plusieurs signatures pour une même fonction",
    "Faire planter TS",
    "Optimiser",
    "Inutile"
  ], correctIndex: 0, explanation: "function f(x: string): string; function f(x: number): number; function f(x: any) {...}. La dernière est l'impl." },
  { question: "Le type 'object' :", options: [
    "Tout type",
    "Tout sauf primitives (string, number, bool, null, undefined, symbol, bigint)",
    "Erreur",
    "Identique à any"
  ], correctIndex: 1, explanation: "object exclut les primitives. Pour 'n'importe quel objet', préférez Record<string, unknown>." },
  { question: "readonly array :", options: ["readonly Array<T> ou ReadonlyArray<T>", "const Array<T>", "frozen<T>", "Pas possible"], correctIndex: 0, explanation: "readonly string[] empêche push/pop/etc. Garantit l'immutabilité au niveau type." },
];

/* ════════════════════════ REACT POOL ════════════════════════ */
export const REACT_POOL: QuizQuestion[] = [
  { question: "React Strict Mode :", options: [
    "Mode plus rapide",
    "Mode dev qui détecte les problèmes (double les renders)",
    "Bloque les erreurs",
    "Obsolète"
  ], correctIndex: 1, explanation: "<StrictMode> en dev double l'exécution de certains hooks pour détecter les effets secondaires non purs." },
  { question: "Fragment <>...</> sert à :", options: [
    "Grouper sans ajouter de balise au DOM",
    "Décorer",
    "Cacher",
    "Erreur"
  ], correctIndex: 0, explanation: "Évite le 'div wrapper'. Équivalent : <React.Fragment>...</React.Fragment>. Avec key : <Fragment key={x}>." },
  { question: "useRef sert principalement à :", options: [
    "Référencer un élément DOM ou stocker une valeur mutable sans re-render",
    "Faire des requêtes",
    "Mémoriser",
    "Routing"
  ], correctIndex: 0, explanation: "ref.current peut être modifié sans déclencher de re-render. Idéal pour timer ID, instance Map, focus." },
  { question: "Différence entre composant fonctionnel et classe ?", options: [
    "Les classes sont plus rapides",
    "Les fonctions + hooks sont recommandés depuis 2019",
    "Les fonctions sont obsolètes",
    "Identiques"
  ], correctIndex: 1, explanation: "Les hooks (React 16.8) ont rendu les fonctions plus expressives. Nouveaux projets : composants fonctionnels." },
  { question: "Pour partager du state entre composants frères :", options: [
    "Faire remonter le state au parent commun",
    "Impossible",
    "props",
    "Variables globales"
  ], correctIndex: 0, explanation: "Pattern 'lifting state up'. Le parent commun gère le state et passe en props aux enfants." },
  { question: "Quel hook utiliser pour de la logique complexe d'état ?", options: ["useState", "useReducer", "useEffect", "useMemo"], correctIndex: 1, explanation: "useReducer (similaire à Redux) pour des states avec transitions complexes ou multiples actions." },
  { question: "Comment éviter un re-render quand les props sont identiques ?", options: ["React.memo(Component)", "Magie", "Impossible", "stop()"], correctIndex: 0, explanation: "React.memo compare les props (shallow). Si identiques, skip le render. Coût de comparaison à mesurer." },
  { question: "useEffect retourne :", options: [
    "Rien ou une fonction de cleanup",
    "Une valeur",
    "Une promise",
    "Toujours undefined"
  ], correctIndex: 0, explanation: "Le return optionnel est la fonction de cleanup (avant prochain effect, ou au démontage)." },
  { question: "Erreur 'Cannot read property X of undefined' typique :", options: [
    "Données pas encore chargées (async)",
    "Erreur de syntaxe",
    "Bug React",
    "Hooks"
  ], correctIndex: 0, explanation: "Affichez après vérification : {data && <Component data={data} />} ou avec optional chaining." },
  { question: "Lazy loading d'un composant :", options: ["React.lazy(() => import('./X'))", "import X = lazy", "lazyImport()", "Pas possible"], correctIndex: 0, explanation: "Combiné avec <Suspense fallback={...}>. Réduit le bundle initial." },
  { question: "Pour gérer plusieurs erreurs dans un composant :", options: [
    "try/catch dans le render",
    "Error Boundary (composant classe)",
    "console.error()",
    "Impossible"
  ], correctIndex: 1, explanation: "Error Boundary attrape les erreurs du subtree. componentDidCatch + getDerivedStateFromError." },
  { question: "Server Components (RSC) :", options: [
    "Composants qui s'exécutent SUR le serveur (zéro JS côté client)",
    "Composants Express",
    "Obsolète",
    "API"
  ], correctIndex: 0, explanation: "Next.js App Router en utilise par défaut. Réduisent le bundle JS, accès direct DB possible." },
  { question: "Le hook useId sert à :", options: [
    "Générer un ID unique stable",
    "Tracker l'utilisateur",
    "Obsolète",
    "Identifier React"
  ], correctIndex: 0, explanation: "Pour les for/id de labels/inputs accessibles. ID consistent entre serveur et client (SSR)." },
  { question: "useTransition :", options: [
    "Animations",
    "Marque des updates comme non-urgentes (UI reste réactive)",
    "Routing",
    "Hover"
  ], correctIndex: 1, explanation: "React 18+. startTransition(() => setState(big)) — UI ne bloque pas pendant les updates lourds." },
  { question: "Pour faire un loading lors d'un fetch :", options: [
    "Un useState isLoading",
    "<Suspense> + librairie compatible",
    "Les deux marchent",
    "Aucun"
  ], correctIndex: 2, explanation: "Pattern classique : useState + setIsLoading. Moderne : Suspense + librairies (TanStack Query, etc.)." },
  { question: "React DevTools permet de :", options: [
    "Inspecter l'arbre de composants et leurs props/state",
    "Compiler",
    "Optimiser auto",
    "Inutile"
  ], correctIndex: 0, explanation: "Extension navigateur indispensable. Profiler intégré pour mesurer les performances." },
  { question: "key={Math.random()} sur des items est :", options: [
    "Une bonne pratique",
    "Catastrophique : nouveau key à chaque render = composant recréé à chaque fois",
    "OK",
    "Sans effet"
  ], correctIndex: 1, explanation: "Le key change → React détruit/recrée tout. Perd le focus, l'état interne, etc. Utilisez un ID stable !" },
  { question: "Pour conditionner du rendu :", options: [
    "{condition && <div/>}",
    "{condition ? <div/> : null}",
    "Les deux marchent",
    "if/else dans le return"
  ], correctIndex: 2, explanation: "Les deux. Attention avec && : 0 && <div/> rend '0' (pas null). Utilisez Boolean(x) && ou ?: pour les nombres." },
  { question: "Pourquoi pas <button onClick={handleClick()} /> ?", options: [
    "Marche très bien",
    "Exécute IMMÉDIATEMENT (pas au clic). Utiliser onClick={handleClick}",
    "Erreur",
    "Identique à onClick={handleClick}"
  ], correctIndex: 1, explanation: "Avec (), on appelle la fonction. Pour passer la référence : sans parenthèses ou wrap : () => handleClick(arg)." },
  { question: "props.children est :", options: [
    "Une string",
    "Le contenu entre les balises <MyComp>...</MyComp>",
    "Un tableau",
    "Une fonction"
  ], correctIndex: 1, explanation: "Peut être string, JSX, tableau, fonction (render prop). Permet la composition." },
];

/* ════════════════════════ PHP POOL ════════════════════════ */
export const PHP_POOL: QuizQuestion[] = [
  { question: "PHP signifie :", options: ["Personal Home Page", "PHP: Hypertext Preprocessor (récursif)", "Programming HTML Pages", "Personalized Page"], correctIndex: 1, explanation: "À l'origine 'Personal Home Page', maintenant 'PHP: Hypertext Preprocessor' (acronyme récursif)." },
  { question: "Pour vérifier qu'une variable existe ET n'est pas null :", options: ["exists()", "isset()", "is_set()", "defined()"], correctIndex: 1, explanation: "isset($var) = false si undefined OU null. Différent de empty() qui regarde aussi 0, '', false." },
  { question: "Pour afficher debug d'un tableau :", options: ["echo $tab", "print_r($tab) ou var_dump($tab)", "log($tab)", "console.log($tab)"], correctIndex: 1, explanation: "print_r = lisible. var_dump = avec types et longueurs. Très utiles en debug." },
  { question: "Différence array_merge vs + ?", options: [
    "Aucune",
    "+ garde les clés du premier en cas de conflit, array_merge écrase",
    "+ est plus rapide",
    "array_merge est obsolète"
  ], correctIndex: 1, explanation: "[1,2,3] + [4,5,6,7] = [1,2,3,7]. array_merge([1,2,3], [4,5,6,7]) = [1,2,3,4,5,6,7]." },
  { question: "Pour formater une date :", options: ["date('Y-m-d')", "format(Date::now)", "Date('format')", "now()->format()"], correctIndex: 0, explanation: "date('Y-m-d H:i:s') = 2026-01-15 14:30:00. Plus moderne : new DateTime() avec ->format()." },
  { question: "Pour vérifier qu'une string contient une autre :", options: ["contains()", "str_contains() (PHP 8+) ou strpos()", "has()", "indexOf()"], correctIndex: 1, explanation: "str_contains($haystack, $needle) en PHP 8+. Sinon strpos($haystack, $needle) !== false." },
  { question: "Les nullsafe operator ?-> est dispo depuis :", options: ["PHP 5", "PHP 7", "PHP 8", "PHP 9"], correctIndex: 2, explanation: "$user?->getAddress()?->getCity() — depuis PHP 8. Retourne null si une partie est null." },
  { question: "Les enums sont introduits dans :", options: ["PHP 7", "PHP 8.1", "PHP 9", "Pas encore"], correctIndex: 1, explanation: "enum Status { case Active; case Inactive; } en PHP 8.1+. Backed enums pour les valeurs primitives." },
  { question: "Pour exécuter du code à la fin d'un script :", options: [
    "register_shutdown_function()",
    "atexit()",
    "finally{}",
    "Impossible"
  ], correctIndex: 0, explanation: "register_shutdown_function('myFn') exécute myFn quand le script termine, même en cas d'erreur fatale." },
  { question: "match (PHP 8) vs switch :", options: [
    "Identiques",
    "match est plus strict (=== au lieu de ==), retourne une valeur, pas de fallthrough",
    "switch est obsolète",
    "match est plus lent"
  ], correctIndex: 1, explanation: "match($x) { 1, 2 => 'A', default => 'B' }. Plus concis et plus sûr que switch." },
  { question: "Pour générer un mot de passe hashé :", options: [
    "md5() ou sha1()",
    "password_hash()",
    "crypt()",
    "encrypt()"
  ], correctIndex: 1, explanation: "password_hash($pwd, PASSWORD_DEFAULT). Vérification avec password_verify(). JAMAIS utiliser md5/sha1 pour les mots de passe." },
  { question: "Comment lire le contenu d'un fichier ?", options: ["read()", "file_get_contents()", "open()", "include"], correctIndex: 1, explanation: "file_get_contents('path') = tout en string. file('path') = tableau de lignes." },
  { question: "Pour inclure un autre fichier PHP :", options: ["include 'file.php'", "require 'file.php'", "Les deux (require lance fatal error si introuvable)", "import"], correctIndex: 2, explanation: "include = warning si non trouvé. require = fatal error. _once = exécute une seule fois." },
  { question: "$_SERVER['REQUEST_METHOD'] retourne :", options: ["GET, POST, etc.", "L'URL", "Le serveur", "Le navigateur"], correctIndex: 0, explanation: "Pratique pour : if ($_SERVER['REQUEST_METHOD'] === 'POST') { ... traiter le formulaire }." },
  { question: "Pour rediriger vers une autre page :", options: [
    "redirect()",
    "header('Location: /page'); exit;",
    "go('/page')",
    "window.location"
  ], correctIndex: 1, explanation: "header() doit être appelée AVANT tout output. Toujours exit; après pour arrêter l'exécution." },
  { question: "Pour échapper du HTML :", options: [
    "escape()",
    "htmlspecialchars()",
    "html_escape()",
    "encode()"
  ], correctIndex: 1, explanation: "htmlspecialchars($x, ENT_QUOTES, 'UTF-8'). Évite les attaques XSS en convertissant <, >, &, etc." },
  { question: "json_encode($data) :", options: [
    "Convertit en JSON",
    "Décode",
    "Crypte",
    "Compresse"
  ], correctIndex: 0, explanation: "Sérialise un array/objet PHP en string JSON. json_decode($str, true) fait l'inverse (true = array)." },
  { question: "Quelle est la BONNE manière de gérer une erreur PHP ?", options: [
    "Suppression avec @",
    "Exceptions try/catch (PHP 7+)",
    "die('erreur')",
    "Ignorer"
  ], correctIndex: 1, explanation: "Type errors, exceptions personnalisées, try/catch. Le @ supprime SILENCIEUSEMENT (DANGEREUX)." },
  { question: "PSR sont :", options: [
    "Standards de la communauté PHP",
    "Bibliothèques",
    "Frameworks",
    "Versions"
  ], correctIndex: 0, explanation: "PHP Standards Recommendations (PSR-1, PSR-4, PSR-12...). Standards de style, autoloading, etc." },
  { question: "Laravel et Symfony sont :", options: [
    "Frameworks PHP",
    "Bases de données",
    "Versions de PHP",
    "Éditeurs"
  ], correctIndex: 0, explanation: "Frameworks majeurs. Laravel = élégance, Symfony = enterprise. CodeIgniter, Slim aussi populaires." },
];

/* ════════════════════════ SQL POOL ════════════════════════ */
export const SQL_POOL: QuizQuestion[] = [
  { question: "Pour récupérer les 5 premières lignes (MySQL/PostgreSQL) :", options: ["TOP 5", "LIMIT 5", "FIRST 5", "ROWS 5"], correctIndex: 1, explanation: "LIMIT 5 sur MySQL/PostgreSQL. TOP 5 sur SQL Server. FETCH FIRST 5 ROWS ONLY (SQL standard)." },
  { question: "Pour renommer une table :", options: ["RENAME TABLE old TO new", "ALTER TABLE old RENAME TO new", "CHANGE TABLE", "Les 2 premières"], correctIndex: 3, explanation: "Les deux fonctionnent (selon SGBD). ALTER TABLE est plus standard." },
  { question: "PRIMARY KEY :", options: [
    "Clé secondaire",
    "Identifiant unique d'une ligne, ne peut pas être NULL",
    "Une option",
    "Mot-clé"
  ], correctIndex: 1, explanation: "PRIMARY KEY = unique + NOT NULL + indexée automatiquement. Une seule par table (mais peut être composite)." },
  { question: "FOREIGN KEY :", options: [
    "Clé étrangère qui référence une PRIMARY KEY d'une autre table",
    "Clé internationale",
    "Optionnelle",
    "Erreur"
  ], correctIndex: 0, explanation: "Assure l'intégrité référentielle : une commande doit appartenir à un utilisateur existant." },
  { question: "Pour ajouter une colonne :", options: ["ADD COLUMN", "ALTER TABLE ... ADD COLUMN", "INSERT COLUMN", "NEW COLUMN"], correctIndex: 1, explanation: "ALTER TABLE users ADD COLUMN age INT;" },
  { question: "UNION vs UNION ALL :", options: [
    "Identiques",
    "UNION élimine les doublons, UNION ALL les garde (plus rapide)",
    "UNION ALL est obsolète",
    "UNION est plus rapide"
  ], correctIndex: 1, explanation: "UNION fait un DISTINCT implicite. Si vous savez qu'il n'y a pas de doublons, UNION ALL est plus rapide." },
  { question: "COALESCE(x, y, z) :", options: [
    "Multiplie",
    "Retourne le premier non-NULL",
    "Concatène",
    "Erreur"
  ], correctIndex: 1, explanation: "Très utile : SELECT COALESCE(nickname, name, 'Anonyme'). Retourne la première valeur non-NULL." },
  { question: "CASE WHEN ... THEN ... END :", options: [
    "Boucle",
    "Expression conditionnelle (équivalent if/else en SQL)",
    "Erreur",
    "Switch"
  ], correctIndex: 1, explanation: "SELECT name, CASE WHEN age >= 18 THEN 'majeur' ELSE 'mineur' END FROM users;" },
  { question: "GROUP_CONCAT (MySQL) ou STRING_AGG (PostgreSQL) :", options: [
    "Concatène les valeurs d'un groupe en une string",
    "Compte",
    "Trie",
    "Filtre"
  ], correctIndex: 0, explanation: "SELECT user_id, GROUP_CONCAT(product_name) FROM orders GROUP BY user_id;" },
  { question: "Une vue (VIEW) est :", options: [
    "Une requête sauvegardée comme une table virtuelle",
    "Une copie de table",
    "Un index",
    "Une trigger"
  ], correctIndex: 0, explanation: "CREATE VIEW active_users AS SELECT * FROM users WHERE active = true; — réutilisable comme une table." },
  { question: "AUTO_INCREMENT (MySQL) ou SERIAL (PostgreSQL) :", options: [
    "Incrémente automatiquement la valeur d'une colonne",
    "Double",
    "Trie",
    "Filtre"
  ], correctIndex: 0, explanation: "Souvent sur l'ID : id INT AUTO_INCREMENT PRIMARY KEY. Idéal pour les nouvelles lignes." },
  { question: "TRUNCATE vs DELETE :", options: [
    "Identiques",
    "TRUNCATE vide la table rapidement et reset les IDs (auto-increment)",
    "DELETE est plus rapide",
    "TRUNCATE est obsolète"
  ], correctIndex: 1, explanation: "TRUNCATE est plus rapide (DDL, pas de WHERE possible). DELETE est plus flexible." },
  { question: "Pour calculer la différence entre 2 dates :", options: [
    "DATEDIFF() (MySQL) ou EXTRACT() (PostgreSQL)",
    "DIFF()",
    "SUBSTRACT()",
    "TIMEDIFF()"
  ], correctIndex: 0, explanation: "Selon le SGBD. Standard : DATE '2026-01-15' - DATE '2026-01-01' = 14 (en jours, PostgreSQL)." },
  { question: "Pour transformer une colonne en majuscule :", options: ["UPPER(col)", "TO_UPPER(col)", "MAJ(col)", "CAPS(col)"], correctIndex: 0, explanation: "UPPER() et LOWER() sont standards. Utile dans les WHERE pour comparaisons insensibles à la casse." },
  { question: "INNER JOIN sans condition ON :", options: [
    "Erreur",
    "CROSS JOIN implicite (produit cartésien)",
    "Marche",
    "Identique à INNER JOIN"
  ], correctIndex: 1, explanation: "Sans ON, vous obtenez le produit cartésien (chaque ligne A × chaque ligne B). Dangereux et lent." },
  { question: "ROW_NUMBER() OVER (ORDER BY ...) :", options: [
    "Fonction de fenêtre qui numérote les lignes",
    "Compte",
    "Erreur",
    "Trie"
  ], correctIndex: 0, explanation: "Window functions (fenêtre) : ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD. Très puissant pour les statistiques." },
  { question: "EXISTS vs IN :", options: [
    "EXISTS est souvent plus rapide pour les grandes sous-requêtes",
    "Identiques",
    "EXISTS obsolète",
    "IN obsolète"
  ], correctIndex: 0, explanation: "EXISTS s'arrête au premier match. IN charge tout en mémoire. Préférer EXISTS pour les sous-requêtes." },
  { question: "DEFAULT sur une colonne :", options: [
    "Valeur par défaut si non précisée à l'INSERT",
    "Obligatoire",
    "Erreur",
    "Sans effet"
  ], correctIndex: 0, explanation: "CREATE TABLE u (created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP). Auto-rempli si pas fourni." },
  { question: "Pour faire un backup d'une table :", options: [
    "CREATE TABLE backup AS SELECT * FROM original",
    "BACKUP TABLE",
    "COPY TABLE",
    "Aucun"
  ], correctIndex: 0, explanation: "CTAS (Create Table As Select) duplique la structure et les données. Utile pour les sauvegardes ou tests." },
  { question: "Les TRIGGERS :", options: [
    "Code qui s'exécute automatiquement avant/après INSERT/UPDATE/DELETE",
    "Boutons",
    "Index",
    "Vues"
  ], correctIndex: 0, explanation: "CREATE TRIGGER trg_before_insert BEFORE INSERT ON users FOR EACH ROW SET NEW.created_at = NOW();" },
  { question: "Quelle commande supprime une table ?", options: ["DELETE TABLE", "DROP TABLE", "REMOVE TABLE", "ERASE TABLE"], correctIndex: 1, explanation: "DROP TABLE users; (irréversible !). DROP TABLE IF EXISTS users; évite l'erreur si pas trouvée." },
];

/** Map step ID prefix → language pool */
const POOL_BY_PREFIX: Record<string, QuizQuestion[]> = {
  "html-": HTML_POOL,
  "css-": CSS_POOL,
  "js-": JS_POOL,
  "py-": PYTHON_POOL,
  "ts-": TS_POOL,
  "react-": REACT_POOL,
  "php-": PHP_POOL,
  "sql-": SQL_POOL,
};

/** Pioche N questions stables (basé sur stepId) dans le pool d'un langage */
export function getPoolQuestions(stepId: string, count: number): QuizQuestion[] {
  // Find matching pool
  let pool: QuizQuestion[] = [];
  for (const prefix in POOL_BY_PREFIX) {
    if (stepId.startsWith(prefix)) {
      pool = POOL_BY_PREFIX[prefix];
      break;
    }
  }
  if (pool.length === 0) return [];

  // Stable hash from stepId
  let hash = 0;
  for (let i = 0; i < stepId.length; i++) {
    hash = (hash * 31 + stepId.charCodeAt(i)) | 0;
  }
  hash = Math.abs(hash);

  // Pick `count` questions stably starting from hash offset
  const result: QuizQuestion[] = [];
  for (let i = 0; i < count && i < pool.length; i++) {
    result.push(pool[(hash + i) % pool.length]);
  }
  return result;
}
