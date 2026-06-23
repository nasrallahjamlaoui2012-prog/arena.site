/**
 * Vague 2 de questions de quiz supplémentaires.
 * Ajoutées en plus de QUIZ_EXTRAS du fichier quizExtras.ts.
 * Focus : langages avec moins de questions (Python, TS, React, PHP, SQL)
 *         + boost des langages existants (HTML, CSS, JS).
 */

import { QuizQuestion } from "./tutorials";

export const QUIZ_EXTRAS_V2: Record<string, QuizQuestion[]> = {

  /* ════════ HTML ════════ */

  "html-b-1": [
    {
      question: "Quelle balise est obsolète et ne doit plus être utilisée ?",
      options: ["<div>", "<center>", "<section>", "<article>"],
      correctIndex: 1,
      explanation: "<center> est obsolète depuis HTML5. Utilisez du CSS (text-align, margin: auto) pour centrer.",
    },
    {
      question: "Une balise auto-fermante (sans </>) est :",
      options: ["<p>", "<img>", "<div>", "<span>"],
      correctIndex: 1,
      explanation: "<img>, <br>, <hr>, <input>, <meta>, <link> sont auto-fermantes : pas de contenu, donc pas de fermeture.",
    },
  ],

  "html-b-2": [
    {
      question: "Quel doit être le premier caractère du fichier HTML ?",
      options: ["<html>", "<!DOCTYPE html>", "<head>", "<body>"],
      correctIndex: 1,
      explanation: "<!DOCTYPE html> doit être TOUT en haut, sans espace ni BOM avant. Sinon, le navigateur passe en quirks mode.",
    },
    {
      question: "Combien de balises <head> par page ?",
      options: ["Une seule", "Autant qu'on veut", "Une par section", "Optionnelle"],
      correctIndex: 0,
      explanation: "Un seul <head> par document HTML. Idem pour <body>, <html>, <!DOCTYPE>.",
    },
  ],

  "html-b-3": [
    {
      question: "Pour mettre un texte en exposant (ex²) :",
      options: ["<sub>", "<sup>", "<exp>", "<up>"],
      correctIndex: 1,
      explanation: "<sup> = supérieur (exposant). <sub> = subscript (indice).",
    },
    {
      question: "<blockquote> sert à...",
      options: ["Bloquer du texte", "Citation longue (en bloc)", "Code", "Note de bas de page"],
      correctIndex: 1,
      explanation: "<blockquote> est pour une citation en bloc. <q> pour une citation courte en ligne.",
    },
  ],

  "html-b-5": [
    {
      question: "Que produit type=\"a\" sur <ol> ?",
      options: ["Lettres minuscules (a, b, c)", "Lettres majuscules", "Chiffres", "Romains"],
      correctIndex: 0,
      explanation: "<ol type=\"a\"> = a, b, c. type=\"A\" = A, B, C. type=\"i\" = i, ii, iii. type=\"I\" = I, II, III.",
    },
    {
      question: "Quelle balise crée une liste de définitions ?",
      options: ["<dl>", "<def>", "<list>", "<defl>"],
      correctIndex: 0,
      explanation: "<dl> (definition list) contient des <dt> (term) et des <dd> (description).",
    },
  ],

  "html-i-1": [
    {
      question: "Quelle valeur pour autocomplete='off' désactive ?",
      options: [
        "Empêche le navigateur de remplir automatiquement le champ",
        "Désactive le champ",
        "Cache la suggestion",
        "Rien",
      ],
      correctIndex: 0,
      explanation: "autocomplete=\"off\" indique au navigateur de ne pas proposer de remplissage automatique. À utiliser pour les mots de passe sensibles.",
    },
    {
      question: "L'attribut pattern sur un <input> sert à :",
      options: [
        "Définir un style",
        "Valider la valeur avec une expression régulière",
        "Animer le champ",
        "Compter les caractères",
      ],
      correctIndex: 1,
      explanation: "pattern=\"[A-Z]{3}\" oblige 3 lettres majuscules. Validation native du navigateur.",
    },
  ],

  "html-i-3": [
    {
      question: "Pour faire une cellule s'étendre sur 2 lignes :",
      options: ["rowspan=\"2\"", "colspan=\"2\"", "height=\"2\"", "rows=\"2\""],
      correctIndex: 0,
      explanation: "rowspan fait s'étendre VERTICALEMENT (sur plusieurs lignes). colspan = horizontalement.",
    },
  ],

  "html-a-1": [
    {
      question: "Quelle balise indique la langue d'un mot étranger dans un texte ?",
      options: ["<lang>", "<i lang=\"...\">", "<span lang=\"...\">", "<foreign>"],
      correctIndex: 2,
      explanation: "L'attribut lang sur n'importe quel élément (idéalement <span>) indique la langue, utile pour les lecteurs d'écran.",
    },
    {
      question: "Le contraste minimum pour un GRAND texte (WCAG AA) :",
      options: ["1.5:1", "3:1", "4.5:1", "7:1"],
      correctIndex: 1,
      explanation: "Pour un grand texte (18pt+ ou 14pt+ gras), 3:1 suffit. Pour du texte normal, 4.5:1 obligatoire.",
    },
  ],

  /* ════════ CSS ════════ */

  "css-b-1": [
    {
      question: "Que fait !important sur une propriété CSS ?",
      options: [
        "Met la propriété en favori",
        "Force cette règle même contre une plus spécifique",
        "Affiche un message",
        "Rien",
      ],
      correctIndex: 1,
      explanation: "!important écrase toute autre règle. À ÉVITER (rend le débogage cauchemardesque). Solution de dernier recours.",
    },
    {
      question: "Quelle est la priorité d'une règle inline (style=\"...\") ?",
      options: ["Faible", "Normale", "La plus haute (sauf !important)", "Aucune"],
      correctIndex: 2,
      explanation: "Inline > #id > .class > élément. Seul !important écrase l'inline. Évitez le style inline pour cette raison.",
    },
  ],

  "css-b-2": [
    {
      question: "À quoi sert le sélecteur * ?",
      options: [
        "Tous les éléments",
        "L'élément actuel",
        "La racine",
        "Erreur",
      ],
      correctIndex: 0,
      explanation: "* sélectionne TOUS les éléments. * { margin: 0; padding: 0; } est un reset classique.",
    },
    {
      question: "p::before est une :",
      options: ["pseudo-classe", "pseudo-élément", "classe", "id"],
      correctIndex: 1,
      explanation: "Les pseudo-ÉLÉMENTS (::before, ::after, ::first-line) ont :: (deux deux-points). Pseudo-CLASSES (:hover, :focus) ont :.",
    },
  ],

  "css-b-3": [
    {
      question: "Comment écrire la couleur 'rouge à 30% opacité' en CSS moderne ?",
      options: [
        "rgb(255 0 0 / 30%)",
        "rgba(255, 0, 0, 0.3)",
        "#ff000030",
        "Les 3 fonctionnent",
      ],
      correctIndex: 3,
      explanation: "Les 3 syntaxes sont valides. La syntaxe moderne avec / 30% est la plus récente et préférée.",
    },
  ],

  "css-b-4": [
    {
      question: "margin: 10px auto fait quoi ?",
      options: [
        "Erreur",
        "10px haut/bas, centre horizontalement",
        "10px partout puis auto",
        "Marge de 10px",
      ],
      correctIndex: 1,
      explanation: "10px = vertical, auto = horizontal. C'est la recette classique pour centrer un bloc en CSS.",
    },
  ],

  "css-b-5": [
    {
      question: "Quelle est la taille standard de la police root ?",
      options: ["8px", "12px", "16px", "20px"],
      correctIndex: 2,
      explanation: "Par défaut 16px dans tous les navigateurs. C'est pourquoi 1rem = 16px. À ne PAS changer pour respecter l'accessibilité utilisateur.",
    },
  ],

  "css-i-1": [
    {
      question: "Que fait flex-wrap: wrap ?",
      options: [
        "Centre les items",
        "Permet aux items de passer à la ligne s'ils débordent",
        "Empêche le retour à la ligne",
        "Inverse l'ordre",
      ],
      correctIndex: 1,
      explanation: "Par défaut, les items flex restent sur une ligne (nowrap). wrap permet le retour à la ligne automatique.",
    },
    {
      question: "Avec flex: 0 1 200px, le 200px représente :",
      options: ["La largeur fixe", "La largeur de base (flex-basis)", "Le max-width", "Le margin"],
      correctIndex: 1,
      explanation: "flex: grow shrink basis. Ici grow=0 (ne grandit pas), shrink=1 (peut rétrécir), basis=200px (taille de départ).",
    },
  ],

  "css-i-2": [
    {
      question: "Comment positionner un item à la 2e colonne et 3e ligne ?",
      options: [
        "grid-column: 2; grid-row: 3;",
        "grid-area: 2 3;",
        "position: 2, 3;",
        "Impossible",
      ],
      correctIndex: 0,
      explanation: "grid-column et grid-row positionnent un item. On peut aussi écrire grid-area: 3 / 2.",
    },
  ],

  "css-i-3": [
    {
      question: "Quelle fonction d'animation est la plus naturelle visuellement ?",
      options: ["linear", "ease", "ease-in-out", "step"],
      correctIndex: 2,
      explanation: "ease-in-out (lent au début ET à la fin, rapide au milieu) imite le mouvement naturel. linear est mécanique.",
    },
    {
      question: "Quel sera l'effet d'animation: spin 2s infinite ?",
      options: [
        "Une animation 'spin' pendant 2s puis stop",
        "Une animation 'spin' qui boucle infiniment, chaque cycle dure 2s",
        "Erreur",
        "Une animation linéaire",
      ],
      correctIndex: 1,
      explanation: "infinite répète sans s'arrêter. 2s = durée d'un cycle. @keyframes spin doit être défini ailleurs.",
    },
  ],

  "css-i-4": [
    {
      question: "Que fait @media print { ... } ?",
      options: [
        "Affiche un bouton imprimer",
        "Applique des styles lors de l'impression de la page",
        "Cache tout",
        "Rien",
      ],
      correctIndex: 1,
      explanation: "@media print cible la version imprimée. Utile pour cacher la nav, le footer, les pubs, et optimiser pour le papier.",
    },
  ],

  "css-i-5": [
    {
      question: "Une variable CSS définie sur .card est accessible :",
      options: [
        "Partout",
        "Dans .card et ses descendants seulement",
        "Dans .card uniquement",
        "Dans le parent de .card",
      ],
      correctIndex: 1,
      explanation: "Les variables CSS sont héritées : visibles dans l'élément où elles sont définies et tous ses enfants.",
    },
  ],

  "css-a-1": [
    {
      question: ".item:nth-child(odd) cible :",
      options: [
        "Le premier enfant",
        "Les enfants impairs (1er, 3e, 5e...)",
        "Les enfants pairs",
        "Le dernier",
      ],
      correctIndex: 1,
      explanation: ":nth-child(odd) ou (2n+1) = impairs. (even) ou (2n) = pairs. (3n) = tous les 3e. Très puissant.",
    },
  ],

  "css-a-3": [
    {
      question: "Pour une marge entre 20px et 80px qui s'adapte fluidement :",
      options: [
        "margin: 20px 80px",
        "margin: clamp(20px, 5vw, 80px)",
        "margin: min(20px, 80px)",
        "margin: 50px",
      ],
      correctIndex: 1,
      explanation: "clamp(min, idéal, max) = recette pour des espacements fluides parfaits. 5vw s'adapte à la largeur d'écran.",
    },
  ],

  /* ════════ JAVASCRIPT ════════ */

  "js-b-1": [
    {
      question: "Quelle déclaration est hissée (hoisted) ?",
      options: ["var", "let", "const", "Aucune"],
      correctIndex: 0,
      explanation: "var est hissée mais initialisée à undefined. let/const sont aussi 'hissées' mais en TDZ (erreur si accédées avant déclaration).",
    },
  ],

  "js-b-2": [
    {
      question: "Quel sera typeof null ?",
      options: ["'null'", "'object'", "'undefined'", "'none'"],
      correctIndex: 1,
      explanation: "typeof null === 'object' est un bug historique de JS, préservé pour rétrocompatibilité. À retenir !",
    },
    {
      question: "Combien y a-t-il de valeurs falsy en JS ?",
      options: ["3", "5", "7", "Aucune limite"],
      correctIndex: 2,
      explanation: "7 falsy : false, 0, -0, 0n (BigInt), '', null, undefined, NaN. Tout le reste est truthy.",
    },
  ],

  "js-b-3": [
    {
      question: "Que retourne null ?? 'défaut' ?",
      options: ["null", "'défaut'", "false", "Erreur"],
      correctIndex: 1,
      explanation: "?? (nullish coalescing) retourne le 2e si le 1er est null ou undefined. Différent de || qui prend aussi 0, '', false.",
    },
  ],

  "js-b-4": [
    {
      question: "Que fait Array.from('abc') ?",
      options: ["['abc']", "['a', 'b', 'c']", "Erreur", "'abc'"],
      correctIndex: 1,
      explanation: "Array.from convertit un itérable en tableau. Une string est itérable caractère par caractère.",
    },
  ],

  "js-b-5": [
    {
      question: "Que fait `(x) => ({ id: x })` ?",
      options: [
        "Erreur de syntaxe",
        "Retourne un objet { id: x }",
        "Retourne juste x",
        "Crée une variable",
      ],
      correctIndex: 1,
      explanation: "Les parenthèses autour de l'objet sont OBLIGATOIRES pour retourner un objet litéral d'une arrow function. Sinon JS pense que c'est un block.",
    },
  ],

  "js-i-1": [
    {
      question: ".slice(1, 3) sur [10, 20, 30, 40] retourne :",
      options: ["[10, 20]", "[20, 30]", "[20, 30, 40]", "[10, 20, 30]"],
      correctIndex: 1,
      explanation: "slice(start, end) prend du start au end EXCLU. Donc indices 1 et 2 = [20, 30]. Ne modifie pas l'original.",
    },
    {
      question: ".splice() vs .slice() : différence majeure ?",
      options: [
        "Aucune",
        "splice MODIFIE l'original, slice retourne une nouvelle copie",
        "slice est obsolète",
        "splice est plus rapide",
      ],
      correctIndex: 1,
      explanation: "splice mute le tableau (ajout/suppression). slice ne touche à rien (copie). Bien différencier !",
    },
  ],

  "js-i-2": [
    {
      question: "Object.freeze(obj) fait quoi ?",
      options: [
        "Cache l'objet",
        "Empêche toute modification de l'objet",
        "Supprime l'objet",
        "Le clone",
      ],
      correctIndex: 1,
      explanation: "freeze rend l'objet immutable : pas d'ajout/suppression/modif. Strict mode lance une erreur, mode normal échoue silencieusement.",
    },
  ],

  "js-i-3": [
    {
      question: "document.querySelector('.btn:hover') :",
      options: [
        "Sélectionne le bouton survolé",
        "Erreur",
        "Sélectionne tous les boutons",
        "N'existe pas",
      ],
      correctIndex: 0,
      explanation: "querySelector accepte n'importe quel sélecteur CSS valide, y compris les pseudo-classes comme :hover.",
    },
  ],

  "js-i-4": [
    {
      question: "Pour exécuter une fois et auto-retirer un listener :",
      options: [
        "addEventListener('click', fn, { once: true })",
        "addEventListenerOnce()",
        "C'est impossible",
        "Manuellement avec removeEventListener",
      ],
      correctIndex: 0,
      explanation: "Option { once: true } depuis ES6+. Le listener s'auto-supprime après la première exécution.",
    },
  ],

  "js-a-1": [
    {
      question: "Promise.race retourne :",
      options: [
        "La première promise résolue OU rejetée",
        "La plus rapide qui réussit",
        "Toutes les promises",
        "La plus lente",
      ],
      correctIndex: 0,
      explanation: "race = course. La PREMIÈRE à se settle (réussir OU échouer) détermine le résultat. Utile pour les timeouts.",
    },
    {
      question: "Que retourne await Promise.allSettled([p1, p2]) ?",
      options: [
        "Erreur si une rejette",
        "Tableau d'objets { status, value/reason } pour chaque promise",
        "Les valeurs uniquement",
        "Un booléen",
      ],
      correctIndex: 1,
      explanation: "allSettled attend TOUTES les promises sans jamais rejeter. Idéal quand vous voulez le résultat de chacune même en cas d'échec partiel.",
    },
  ],

  "js-a-2": [
    {
      question: "Pour annuler un fetch en cours :",
      options: [
        "AbortController",
        "fetch.cancel()",
        "Impossible",
        "Promise.reject()",
      ],
      correctIndex: 0,
      explanation: "new AbortController() crée un signal. Passez-le à fetch(url, { signal: controller.signal }) puis controller.abort().",
    },
  ],

  "js-a-3": [
    {
      question: "Une méthode async dans une classe peut être appelée :",
      options: [
        "Avec await",
        "Avec .then()",
        "Les deux",
        "Sans rien",
      ],
      correctIndex: 2,
      explanation: "Une méthode async retourne une Promise. On peut faire await obj.method() ou obj.method().then(...).",
    },
  ],

  "js-a-4": [
    {
      question: "Quelle extension par défaut pour un fichier ES module ?",
      options: [".js", ".mjs", ".module.js", "Tout fonctionne avec type='module'"],
      correctIndex: 3,
      explanation: ".js fonctionne si <script type=\"module\"> est utilisé. .mjs force le mode module en Node.js. Tous deux valides.",
    },
  ],

  /* ════════ PYTHON ════════ */

  "py-b-1": [
    {
      question: "Quelle est la convention pour le nom d'une variable Python ?",
      options: ["camelCase", "snake_case", "PascalCase", "kebab-case"],
      correctIndex: 1,
      explanation: "PEP 8 (style guide Python) recommande snake_case : mon_age, calculer_total. camelCase est pour JS/Java.",
    },
    {
      question: "Pour combiner 2 strings, vous utilisez :",
      options: ["+", ".concat()", "*", "&"],
      correctIndex: 0,
      explanation: "\"Hello\" + \" World\" = \"Hello World\". Vous pouvez aussi utiliser f-strings ou .join() pour des cas avancés.",
    },
    {
      question: "Comment afficher SANS retour à la ligne ?",
      options: [
        "print(\"hello\", end=\"\")",
        "print(\"hello\\b\")",
        "print(\"hello\", newline=False)",
        "echo \"hello\"",
      ],
      correctIndex: 0,
      explanation: "Par défaut print ajoute \\n. end=\"\" remplace la fin. end=\" \" met un espace, etc.",
    },
  ],

  "py-b-2": [
    {
      question: "Quelle est la valeur de `True and False or True` ?",
      options: ["True", "False", "Erreur", "None"],
      correctIndex: 0,
      explanation: "and a priorité sur or. (True and False) or True = False or True = True.",
    },
    {
      question: "Comment tester l'égalité de valeur en Python ?",
      options: ["=", "==", "===", ".equals()"],
      correctIndex: 1,
      explanation: "== compare la valeur. is compare l'identité (même objet en mémoire). = est l'assignation.",
    },
    {
      question: "Que fait `for i in range(5):` ?",
      options: ["Boucle de 1 à 5", "Boucle de 0 à 5", "Boucle de 0 à 4", "Erreur"],
      correctIndex: 2,
      explanation: "range(5) = 0, 1, 2, 3, 4. Le stop n'est jamais inclus. range(1, 6) pour 1 à 5.",
    },
  ],

  "py-b-3": [
    {
      question: "Comment écrire une lambda en Python ?",
      options: [
        "lambda x: x * 2",
        "(x) => x * 2",
        "function(x) x * 2",
        "fn x -> x * 2",
      ],
      correctIndex: 0,
      explanation: "lambda x: expression. Une lambda Python est limitée à une expression. Utilisez def pour du code multi-lignes.",
    },
    {
      question: "**kwargs collecte :",
      options: [
        "Les arguments positionnels",
        "Les arguments nommés (dans un dict)",
        "Toutes les variables globales",
        "Les puissances",
      ],
      correctIndex: 1,
      explanation: "**kwargs = keyword arguments (en dict). *args = arguments positionnels (en tuple).",
    },
  ],

  "py-i-1": [
    {
      question: "Que fait dict.get('cle', 'défaut') ?",
      options: [
        "Erreur si la clé existe pas",
        "Retourne la valeur, ou 'défaut' si la clé n'existe pas",
        "Définit la clé",
        "Supprime la clé",
      ],
      correctIndex: 1,
      explanation: "Plus sûr que d['cle'] qui lance une KeyError. .get() avec un défaut est la méthode recommandée.",
    },
    {
      question: "[x*x for x in range(3)] produit :",
      options: ["[0, 1, 4]", "[1, 4, 9]", "[0, 2, 4]", "[3, 6, 9]"],
      correctIndex: 0,
      explanation: "List comprehension : pour x dans [0, 1, 2], on prend x². Donc [0, 1, 4].",
    },
    {
      question: "Comment trier une liste en Python ?",
      options: [".order()", ".sort() ou sorted()", ".arrange()", ".sortBy()"],
      correctIndex: 1,
      explanation: ".sort() modifie la liste. sorted() retourne une nouvelle liste triée. .sort(reverse=True) pour décroissant.",
    },
  ],

  "py-i-2": [
    {
      question: "Le mode 'a' pour open() signifie :",
      options: ["all (lit tout)", "append (ajoute à la fin)", "auto", "ascii"],
      correctIndex: 1,
      explanation: "'r' = read, 'w' = write (écrase), 'a' = append (ajoute), 'r+' = read+write. 'b' à la fin pour binaire (rb, wb).",
    },
    {
      question: "json.dumps() vs json.dump() : différence ?",
      options: [
        "Aucune",
        "dumps retourne une string, dump écrit dans un fichier",
        "dumps est plus rapide",
        "dump est obsolète",
      ],
      correctIndex: 1,
      explanation: "dumps = dump string (en mémoire). dump = écrit directement dans un fichier. Idem loads vs load.",
    },
  ],

  "py-i-3": [
    {
      question: "Quelle exception est levée si on divise par 0 ?",
      options: ["ValueError", "TypeError", "ZeroDivisionError", "ArithmeticError"],
      correctIndex: 2,
      explanation: "ZeroDivisionError. ArithmeticError est sa classe parente (donc except ArithmeticError la capture aussi).",
    },
    {
      question: "raise Exception('msg') fait quoi ?",
      options: [
        "Affiche le message",
        "Lève une exception manuellement avec le message",
        "Continue l'exécution",
        "Crée un log",
      ],
      correctIndex: 1,
      explanation: "raise lance une exception qui sera capturée par try/except, ou crashe le programme si non capturée.",
    },
  ],

  "py-a-1": [
    {
      question: "__str__ et __repr__ : différence ?",
      options: [
        "Aucune",
        "__str__ pour affichage utilisateur, __repr__ pour debug",
        "__str__ est obsolète",
        "__repr__ est privé",
      ],
      correctIndex: 1,
      explanation: "str(obj) appelle __str__ (lisible). repr(obj) appelle __repr__ (technique, debug). Tous deux à définir pour de belles classes.",
    },
    {
      question: "@staticmethod différencie de @classmethod par :",
      options: [
        "Aucune différence",
        "staticmethod n'a pas accès à la classe, classmethod a `cls` en 1er paramètre",
        "staticmethod est obsolète",
        "classmethod est privée",
      ],
      correctIndex: 1,
      explanation: "@staticmethod = fonction normale dans la classe (pas de self ni cls). @classmethod reçoit cls (la classe) en 1er argument.",
    },
  ],

  "py-a-2": [
    {
      question: "@functools.lru_cache est utilisé pour :",
      options: [
        "Logger les appels",
        "Mémoriser les résultats de fonction (cache)",
        "Mesurer le temps",
        "Sécuriser",
      ],
      correctIndex: 1,
      explanation: "Memoization automatique. Si appelée avec mêmes args, retourne le cache au lieu de recalculer. Très utile pour les fonctions coûteuses pures.",
    },
  ],

  "py-a-3": [
    {
      question: "asyncio.sleep(1) vs time.sleep(1) :",
      options: [
        "Identiques",
        "asyncio.sleep est non-bloquant (les autres tâches continuent), time.sleep bloque tout",
        "time.sleep est plus précis",
        "asyncio.sleep est obsolète",
      ],
      correctIndex: 1,
      explanation: "time.sleep() bloque le thread entier. asyncio.sleep() suspend juste la coroutine, les autres tâches async continuent.",
    },
  ],

  /* ════════ TYPESCRIPT ════════ */

  "ts-b-1": [
    {
      question: "L'outil de compilation TypeScript s'appelle :",
      options: ["tsc", "tsx", "tcc", "tsbuild"],
      correctIndex: 0,
      explanation: "tsc = TypeScript Compiler. Installable via npm i -g typescript. Le fichier de config s'appelle tsconfig.json.",
    },
    {
      question: "Quel fichier configure TypeScript ?",
      options: ["ts.config.js", "tsconfig.json", "package.ts", ".tsrc"],
      correctIndex: 1,
      explanation: "tsconfig.json à la racine du projet. Définit target, strict, paths, etc.",
    },
  ],

  "ts-b-2": [
    {
      question: "Tuple [string, number] vs Array<string | number> :",
      options: [
        "Identiques",
        "Tuple a un ordre fixe et longueur fixe, Array est flexible",
        "Tuple est plus rapide",
        "Aucune différence à l'exécution",
      ],
      correctIndex: 1,
      explanation: "Tuple : [string, number] = exactement string PUIS number. Array<string | number> = autant qu'on veut, dans n'importe quel ordre.",
    },
  ],

  "ts-b-3": [
    {
      question: "Que signifie le type `never` ?",
      options: [
        "Valeur jamais utilisée",
        "Une fonction qui ne retourne JAMAIS (throw, boucle infinie)",
        "Optionnel",
        "Nul",
      ],
      correctIndex: 1,
      explanation: "never = fonction qui throw, boucle infinie, ou processus qui exit. Différent de void (retourne mais sans valeur).",
    },
  ],

  "ts-i-1": [
    {
      question: "Une interface peut décrire :",
      options: ["Seulement les objets", "Objets, classes, fonctions", "Seulement les classes", "Tout sauf les primitives"],
      correctIndex: 1,
      explanation: "Une interface décrit la forme de tout : objet, classe (avec implements), signature de fonction, even array indexable.",
    },
    {
      question: "type ID = string | number permet :",
      options: [
        "Une variable qui est string OU number",
        "Une fonction",
        "Une classe",
        "Erreur",
      ],
      correctIndex: 0,
      explanation: "type alias avec union. let id: ID accepte string ou number. Très courant pour les IDs.",
    },
  ],

  "ts-i-2": [
    {
      question: "type Greeting = `Hello ${string}` permet quoi ?",
      options: [
        "Type littéral template (string qui commence par 'Hello ')",
        "Une variable",
        "Erreur",
        "Une fonction",
      ],
      correctIndex: 0,
      explanation: "Template literal types (TS 4.1+). 'Hello Marie' OK, 'Bye' KO. Très puissant pour les API.",
    },
  ],

  "ts-i-3": [
    {
      question: "function f<T extends number>(x: T) : que dit extends ?",
      options: [
        "T étend la classe number",
        "T doit être un sous-type de number",
        "Inutile",
        "Erreur",
      ],
      correctIndex: 1,
      explanation: "Contrainte sur le générique : T doit être assignable à number. Permet d'utiliser des méthodes/propriétés de number sur T.",
    },
  ],

  "ts-a-1": [
    {
      question: "Pick<User, 'id' | 'name'> crée :",
      options: [
        "User entier",
        "Un type avec seulement les propriétés id et name de User",
        "Une erreur",
        "Une union",
      ],
      correctIndex: 1,
      explanation: "Pick sélectionne certaines propriétés. Omit<User, 'password'> fait l'inverse (exclut).",
    },
    {
      question: "Awaited<Promise<string>> retourne :",
      options: ["Promise<string>", "string", "Promise<Promise<string>>", "any"],
      correctIndex: 1,
      explanation: "Awaited<T> 'déballe' une Promise pour obtenir le type résolu. Utility type ajouté en TS 4.5.",
    },
  ],

  "ts-a-2": [
    {
      question: "if (typeof x === 'string') {... } à l'intérieur, x est de type :",
      options: ["string", "any", "unknown", "string | undefined"],
      correctIndex: 0,
      explanation: "Type narrowing : TS comprend que dans ce bloc, x est forcément string. Très utile pour les unions.",
    },
  ],

  "ts-a-3": [
    {
      question: "as const sur un objet rend ses valeurs :",
      options: [
        "Constantes",
        "Readonly + types littéraux narrows",
        "Privées",
        "Globales",
      ],
      correctIndex: 1,
      explanation: "as const : { name: 'Marie' } devient { readonly name: 'Marie' } (littéral exact). Évite l'élargissement de type.",
    },
  ],

  /* ════════ REACT ════════ */

  "react-b-1": [
    {
      question: "Un composant React DOIT commencer par :",
      options: ["Une minuscule", "Une majuscule", "Un underscore", "use"],
      correctIndex: 1,
      explanation: "Convention obligatoire : <MyComponent /> est interprété comme composant React, <mycomponent /> comme balise HTML inconnue.",
    },
    {
      question: "Vous pouvez avoir plusieurs éléments racine dans le return ?",
      options: [
        "Oui, librement",
        "Non, un seul élément (ou Fragment <>...</>)",
        "Maximum 2",
        "Seulement avec <div>",
      ],
      correctIndex: 1,
      explanation: "Un seul élément racine. Pour éviter d'ajouter un <div> inutile, utilisez Fragment : <>...</> ou <Fragment>.",
    },
  ],

  "react-b-2": [
    {
      question: "Comment passer une fonction en prop ?",
      options: [
        "<Btn onClick={handleClick} />",
        "<Btn onClick='handleClick' />",
        "<Btn onClick=handleClick />",
        "Impossible",
      ],
      correctIndex: 0,
      explanation: "Les accolades {} pour évaluer une expression JS. <Btn onClick={() => doStuff()} /> aussi (inline).",
    },
  ],

  "react-b-3": [
    {
      question: "useState peut être appelé conditionnellement ?",
      options: [
        "Oui",
        "Non, jamais dans un if (règles des hooks)",
        "Seulement dans useEffect",
        "Oui mais lent",
      ],
      correctIndex: 1,
      explanation: "RÈGLE D'OR : Toujours appeler les hooks au TOP NIVEAU, jamais dans if/loops/fonctions imbriquées. React se base sur l'ordre.",
    },
    {
      question: "Pour modifier un objet d'état, faut-il :",
      options: [
        "Le muter directement : state.name = 'Tom'",
        "Créer un nouvel objet : setState({ ...state, name: 'Tom' })",
        "Utiliser une autre méthode",
        "Impossible",
      ],
      correctIndex: 1,
      explanation: "JAMAIS muter l'état directement. React compare par référence. Toujours créer un NOUVEL objet/tableau.",
    },
  ],

  "react-i-1": [
    {
      question: "useEffect SANS tableau de deps (pas de [] du tout) :",
      options: [
        "Une seule fois",
        "À CHAQUE rendu (peut créer une boucle infinie)",
        "Jamais",
        "Erreur",
      ],
      correctIndex: 1,
      explanation: "Sans deps, l'effect s'exécute à CHAQUE rendu. Si l'effect cause un re-render, boucle infinie ! Toujours préciser les deps.",
    },
  ],

  "react-i-2": [
    {
      question: "Pourquoi NE PAS utiliser l'index comme key ?",
      options: [
        "C'est lent",
        "Si la liste change d'ordre/filtre, les états des composants peuvent se mélanger",
        "Pas de raison particulière",
        "Trop long",
      ],
      correctIndex: 1,
      explanation: "L'index n'est pas stable. Si on supprime l'item 0, tous les indices décalent. Préférez un id stable de la donnée.",
    },
  ],

  "react-i-3": [
    {
      question: "Pour un input non-contrôlé, on utilise :",
      options: [
        "useState",
        "useRef pour lire la valeur quand on en a besoin",
        "Impossible",
        "Context",
      ],
      correctIndex: 1,
      explanation: "Non-contrôlé : <input ref={ref} />. On lit ref.current.value au submit. Moins de re-renders mais moins de contrôle.",
    },
  ],

  "react-a-1": [
    {
      question: "Quel est le risque principal du Context API ?",
      options: [
        "Faille de sécurité",
        "Tous les consumers re-render quand la valeur change (perf)",
        "Limite de données",
        "Aucun",
      ],
      correctIndex: 1,
      explanation: "Si beaucoup de composants consomment un context qui change souvent, ça re-render tous. Solution : séparer en plusieurs contexts.",
    },
  ],

  "react-a-2": [
    {
      question: "Un custom hook PEUT-IL utiliser un autre custom hook ?",
      options: ["Non", "Oui", "Seulement à la racine", "Avec une autorisation"],
      correctIndex: 1,
      explanation: "Les custom hooks peuvent composer ! useFetch() peut utiliser useState() et useEffect() à l'intérieur. C'est même leur raison d'être.",
    },
  ],

  "react-a-3": [
    {
      question: "memo, useMemo, useCallback : doit-on toujours les utiliser ?",
      options: [
        "Oui pour la performance",
        "Non, ils ont un coût et peuvent ralentir si mal utilisés",
        "Seulement memo",
        "Jamais",
      ],
      correctIndex: 1,
      explanation: "À utiliser quand on a MESURÉ un problème (Profiler). Sinon, le code est plus complexe sans bénéfice.",
    },
  ],

  /* ════════ PHP ════════ */

  "php-b-1": [
    {
      question: "Un fichier qui contient SEULEMENT du PHP doit-il finir par ?>",
      options: [
        "Oui, obligatoire",
        "Non, c'est même DÉCONSEILLÉ pour éviter les espaces parasites",
        "Optionnel",
        "Sinon erreur",
      ],
      correctIndex: 1,
      explanation: "PSR-12 recommande d'OMETTRE le ?> dans les fichiers PHP-only. Évite les espaces accidentels qui cassent les headers.",
    },
    {
      question: "Comment concaténer 2 strings en PHP ?",
      options: ["+", ".", "&", "concat()"],
      correctIndex: 1,
      explanation: "Le . (point) concatène en PHP. \"Hello\" . \" \" . $name. Différent du + qui fait une addition (et tente une conversion).",
    },
  ],

  "php-b-2": [
    {
      question: "==  vs === en PHP :",
      options: [
        "Identiques",
        "== compare avec conversion, === compare valeur ET type",
        "=== est obsolète",
        "== est plus rapide",
      ],
      correctIndex: 1,
      explanation: "'42' == 42 → true. '42' === 42 → false (types différents). Toujours préférer === pour éviter les surprises.",
    },
  ],

  "php-b-3": [
    {
      question: "PHP supporte-t-il les types stricts ?",
      options: [
        "Non",
        "Oui, avec declare(strict_types=1) en haut du fichier",
        "Seulement les types primitifs",
        "Depuis PHP 9",
      ],
      correctIndex: 1,
      explanation: "declare(strict_types=1); active le mode strict (PHP 7+). Sans ça, PHP convertit automatiquement (3 → '3' si attendu string).",
    },
  ],

  "php-i-1": [
    {
      question: "$tab[] = 'x' fait quoi ?",
      options: [
        "Erreur",
        "Ajoute 'x' à la fin du tableau",
        "Remplace tout",
        "Crée une variable",
      ],
      correctIndex: 1,
      explanation: "$tab[] = 'x' est un raccourci pour array_push($tab, 'x'). Très courant en PHP.",
    },
    {
      question: "count($tab) fait quoi ?",
      options: ["Compte les éléments", "Lance un compteur", "Compte les caractères", "Trie"],
      correctIndex: 0,
      explanation: "count() retourne le nombre d'éléments. Pour les caractères d'une string : strlen() ou mb_strlen() pour UTF-8.",
    },
  ],

  "php-i-2": [
    {
      question: "$_FILES sert à :",
      options: [
        "Lister les fichiers du serveur",
        "Récupérer les fichiers uploadés via un formulaire",
        "Inclure des fichiers",
        "Logger",
      ],
      correctIndex: 1,
      explanation: "$_FILES['nom']['tmp_name'] contient le fichier uploadé. Utilisez move_uploaded_file() pour le déplacer définitivement.",
    },
  ],

  "php-i-3": [
    {
      question: "Pour sécuriser une session contre la fixation :",
      options: [
        "session_regenerate_id() après authentification",
        "Effacer les cookies",
        "Crypter le mot de passe",
        "Rien",
      ],
      correctIndex: 0,
      explanation: "session_regenerate_id(true) génère un nouvel ID après login. Empêche un attaquant d'exploiter un ID volé avant connexion.",
    },
  ],

  "php-a-1": [
    {
      question: "PHP 8 supporte-t-il le constructor property promotion ?",
      options: [
        "Non",
        "Oui : public function __construct(public string $name) {}",
        "Seulement en PHP 9",
        "Jamais",
      ],
      correctIndex: 1,
      explanation: "Depuis PHP 8 : __construct(public string $name) déclare ET initialise la propriété en une ligne. Magique.",
    },
    {
      question: "Une interface en PHP peut contenir :",
      options: [
        "Du code",
        "Seulement des signatures de méthodes (et constantes)",
        "Des propriétés",
        "Tout",
      ],
      correctIndex: 1,
      explanation: "Interface = contrat. Que des signatures public. Les traits permettent du code partagé entre classes.",
    },
  ],

  "php-a-2": [
    {
      question: "composer install vs composer update :",
      options: [
        "Identiques",
        "install installe selon composer.lock, update met à jour vers les dernières versions compatibles",
        "update est obsolète",
        "install est plus rapide",
      ],
      correctIndex: 1,
      explanation: "install = reproductible (utilise lock). update = potentiellement nouvelles versions (modifie lock). En production : install.",
    },
  ],

  "php-a-3": [
    {
      question: "PDO::PARAM_INT, PDO::PARAM_STR sont :",
      options: [
        "Des constantes pour typer les paramètres bindés",
        "Des modes de fetch",
        "Des erreurs",
        "Des options de connexion",
      ],
      correctIndex: 0,
      explanation: "bindValue($name, $value, PDO::PARAM_INT) force le type. Utile pour LIMIT/OFFSET qui n'acceptent pas string.",
    },
  ],

  /* ════════ SQL ════════ */

  "sql-b-1": [
    {
      question: "Pour compter le nombre de lignes :",
      options: ["SIZE(*)", "COUNT(*)", "LENGTH(*)", "TOTAL(*)"],
      correctIndex: 1,
      explanation: "COUNT(*) compte toutes les lignes. COUNT(col) compte les valeurs non-NULL de col. COUNT(DISTINCT col) compte les valeurs uniques.",
    },
    {
      question: "Pour récupérer UNIQUEMENT des valeurs uniques :",
      options: ["UNIQUE", "DISTINCT", "DIFFERENT", "ONLY"],
      correctIndex: 1,
      explanation: "SELECT DISTINCT country FROM users → liste des pays sans doublons.",
    },
  ],

  "sql-b-2": [
    {
      question: "Comment chercher les noms qui CONTIENNENT 'Mar' ?",
      options: [
        "WHERE name = 'Mar'",
        "WHERE name LIKE 'Mar'",
        "WHERE name LIKE '%Mar%'",
        "WHERE name HAS 'Mar'",
      ],
      correctIndex: 2,
      explanation: "%Mar% = n'importe quoi avant et après Mar. Mar% = commence par Mar. %Mar = finit par Mar.",
    },
    {
      question: "Pour la négation de IN :",
      options: ["NOT IN", "!IN", "EXCEPT IN", "OUT"],
      correctIndex: 0,
      explanation: "WHERE id NOT IN (1, 2, 3). Attention : si la liste contient NULL, peut donner des résultats inattendus.",
    },
  ],

  "sql-b-3": [
    {
      question: "ORDER BY col DESC :",
      options: ["Décroissant", "Désactivé", "Descendant alphabétique seulement", "Erreur"],
      correctIndex: 0,
      explanation: "DESC = descending (décroissant). ASC = ascending (croissant, défaut). Pour numérique ET textuel.",
    },
  ],

  "sql-i-1": [
    {
      question: "Combien de tables peut-on joindre dans une seule requête ?",
      options: ["2 max", "5 max", "Pas de limite (mais perf à surveiller)", "10"],
      correctIndex: 2,
      explanation: "Pas de limite stricte. Mais chaque JOIN ajoute du travail. Au-delà de 5-6 tables, vérifiez la performance.",
    },
    {
      question: "CROSS JOIN produit :",
      options: [
        "Une intersection",
        "Le produit cartésien (chaque ligne de A avec chaque ligne de B)",
        "Une union",
        "Une erreur",
      ],
      correctIndex: 1,
      explanation: "A (1000 lignes) CROSS JOIN B (1000) = 1 000 000 de lignes ! Rarement intentionnel, à utiliser avec parcimonie.",
    },
  ],

  "sql-i-2": [
    {
      question: "Quelle fonction d'agrégation IGNORE les NULL ?",
      options: [
        "Toutes",
        "Aucune",
        "COUNT(col) ignore, COUNT(*) compte tout",
        "Seulement SUM",
      ],
      correctIndex: 2,
      explanation: "COUNT(col) IGNORE les NULL. COUNT(*) compte toutes les lignes. AVG/SUM ignorent aussi les NULL.",
    },
    {
      question: "Pour calculer une moyenne :",
      options: ["MEAN()", "AVERAGE()", "AVG()", "MED()"],
      correctIndex: 2,
      explanation: "AVG(column) calcule la moyenne. Combinable : ROUND(AVG(price), 2) pour arrondir à 2 décimales.",
    },
  ],

  "sql-i-3": [
    {
      question: "Pour insérer plusieurs lignes en UNE requête :",
      options: [
        "Plusieurs INSERT séparés",
        "INSERT INTO ... VALUES (...), (...), (...)",
        "BATCH INSERT",
        "INSERT MULTIPLE",
      ],
      correctIndex: 1,
      explanation: "INSERT INTO t (a, b) VALUES (1, 2), (3, 4), (5, 6); insère 3 lignes d'un coup. Bien plus rapide que 3 INSERT.",
    },
  ],

  "sql-a-1": [
    {
      question: "Une CTE récursive permet :",
      options: [
        "De boucler indéfiniment",
        "De traiter des structures hiérarchiques (arbres, organigrammes)",
        "D'optimiser",
        "Erreur",
      ],
      correctIndex: 1,
      explanation: "WITH RECURSIVE permet de parcourir un arbre (parent-enfant). Indispensable pour les commentaires nested, organigrammes.",
    },
  ],

  "sql-a-2": [
    {
      question: "EXPLAIN devant une requête :",
      options: [
        "L'exécute",
        "Affiche le plan d'exécution (pour optimisation)",
        "L'explique en français",
        "La crypte",
      ],
      correctIndex: 1,
      explanation: "EXPLAIN SELECT ... montre comment la BD va exécuter la requête : index utilisés, type de scan, coût estimé.",
    },
    {
      question: "Un index sur une colonne TEXT longue est :",
      options: [
        "Très efficace",
        "Souvent inefficace (préférez un index full-text)",
        "Obligatoire",
        "Identique aux autres index",
      ],
      correctIndex: 1,
      explanation: "Pour LIKE '%mot%', un index B-tree classique est inutile. Utilisez un FULLTEXT INDEX (MySQL) ou tsvector (PostgreSQL).",
    },
  ],

  "sql-a-3": [
    {
      question: "Le niveau d'isolation par défaut dans la plupart des BD :",
      options: [
        "READ UNCOMMITTED",
        "READ COMMITTED ou REPEATABLE READ",
        "SERIALIZABLE",
        "NONE",
      ],
      correctIndex: 1,
      explanation: "PostgreSQL : READ COMMITTED. MySQL InnoDB : REPEATABLE READ. SERIALIZABLE est le plus strict mais le plus lent.",
    },
    {
      question: "SAVEPOINT permet :",
      options: [
        "Sauvegarder la BD",
        "Créer un point intermédiaire dans une transaction (rollback partiel)",
        "Compresser",
        "Indexer",
      ],
      correctIndex: 1,
      explanation: "SAVEPOINT sp1; ... ROLLBACK TO sp1; permet d'annuler partiellement, sans annuler toute la transaction.",
    },
  ],
};
