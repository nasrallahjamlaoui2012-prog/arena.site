import { TutorialLanguage } from "./tutorials";

/* ════════════════════════════════════════════════════════════
   PYTHON — 3 niveaux × 3 étapes
   ════════════════════════════════════════════════════════════ */

const PYTHON_TUTORIAL: TutorialLanguage = {
  id: "python",
  name: "Python",
  icon: "🐍",
  color: "#3776AB",
  gradient: "from-blue-500 to-indigo-600",
  description: "Le langage le plus simple et polyvalent pour débuter.",
  category: "backend",
  heroImage: "https://images.pexels.com/photos/10816120/pexels-photo-10816120.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Stanislav Kondratiev — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "Premiers pas en Python : variables, conditions, fonctions.",
      steps: [
        {
          id: "py-b-1",
          title: "Premier programme Python",
          intro: "Python est connu pour sa syntaxe ultra-lisible. C'est l'un des meilleurs langages pour débuter en programmation.",
          explanation: [
            "Python utilise l'indentation (2 ou 4 espaces) pour structurer le code, pas d'accolades !",
            "On affiche du texte avec print() et on lit l'entrée utilisateur avec input().",
            "Les variables ne nécessitent pas de mot-clé : juste nom = valeur.",
            "Les commentaires commencent par #.",
          ],
          example: {
            language: "python",
            description: "Hello World et lecture d'entrée :",
            code: `# Mon premier programme
name = input("Quel est votre nom ? ")
age = 25

print(f"Bonjour {name} !")
print(f"Vous avez {age} ans.")`,
          },
          quiz: {
            question: "Comment affiche-t-on du texte en Python ?",
            options: ["console.log()", "echo", "print()", "System.out.println()"],
            correctIndex: 2,
            explanation: "print() en Python (avec parenthèses obligatoires depuis Python 3).",
          },
          writing: {
            prompt: "Créez une variable `language` avec la valeur 'Python', puis affichez 'J'apprends Python'.",
            starter: "",
            expectedKeywords: ["language", "=", "Python", "print"],
            solution: `language = "Python"
print(f"J'apprends {language}")`,
          },
          keyPoints: [
            "print() pour afficher",
            "input() pour lire l'utilisateur",
            "Pas d'accolades, on utilise l'indentation",
          ],
        },
        {
          id: "py-b-2",
          title: "Conditions et boucles",
          intro: "Comme tous les langages, Python a if/else et des boucles. La syntaxe est très claire.",
          explanation: [
            "if condition: (avec deux points). L'indentation indique ce qui est dans le if.",
            "elif pour les cas intermédiaires, else pour le reste.",
            "for x in iterable: pour itérer. range(n) génère 0 à n-1.",
            "while condition: tant que la condition est vraie.",
          ],
          example: {
            language: "python",
            code: `age = 18

if age >= 18:
    print("Majeur")
elif age >= 13:
    print("Ado")
else:
    print("Enfant")

# Boucle
for i in range(5):
    print(f"Itération {i}")

# Liste
fruits = ["pomme", "banane", "cerise"]
for fruit in fruits:
    print(fruit)`,
          },
          quiz: {
            question: "Que produit range(3) ?",
            options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "3"],
            correctIndex: 1,
            explanation: "range(n) produit les nombres de 0 à n-1. Donc range(3) = 0, 1, 2.",
          },
          writing: {
            prompt: "Écrivez une boucle for qui affiche les nombres de 1 à 5.",
            starter: "",
            expectedKeywords: ["for", "in", "range", "print"],
            solution: `for i in range(1, 6):
    print(i)`,
          },
          keyPoints: [
            "if/elif/else avec deux points et indentation",
            "for x in iterable",
            "range(n) = 0 à n-1",
          ],
        },
        {
          id: "py-b-3",
          title: "Fonctions",
          intro: "Une fonction se définit avec def. Python rend tout simple et lisible.",
          explanation: [
            "def nom_fonction(paramètres): puis indentation pour le corps.",
            "return renvoie une valeur. Sans return, la fonction retourne None.",
            "On peut donner des valeurs par défaut aux paramètres : def saluer(nom=\"ami\").",
            "Les fonctions peuvent prendre un nombre variable d'arguments avec *args et **kwargs.",
          ],
          example: {
            language: "python",
            code: `def saluer(nom, formel=False):
    if formel:
        return f"Bonjour {nom}"
    return f"Salut {nom} !"

print(saluer("Marie"))           # "Salut Marie !"
print(saluer("M. Dupont", True)) # "Bonjour M. Dupont"

# Fonction qui calcule la somme
def addition(a, b):
    return a + b

resultat = addition(5, 3)
print(resultat)  # 8`,
          },
          quiz: {
            question: "Quel mot-clé définit une fonction en Python ?",
            options: ["function", "func", "def", "define"],
            correctIndex: 2,
            explanation: "def (abréviation de define) suivi du nom et des paramètres.",
          },
          writing: {
            prompt: "Écrivez une fonction `carre(n)` qui retourne n × n. Testez avec 4.",
            starter: "",
            expectedKeywords: ["def", "carre", "return", "*", "print"],
            solution: `def carre(n):
    return n * n

print(carre(4))  # 16`,
          },
          keyPoints: [
            "def pour déclarer une fonction",
            "Paramètres par défaut : def f(x=10)",
            "return ou None implicite",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "Listes, dictionnaires, fichiers et exceptions.",
      steps: [
        {
          id: "py-i-1",
          title: "Listes et dictionnaires",
          intro: "Les listes et dicos sont les structures de données du quotidien en Python.",
          explanation: [
            "Liste : [1, 2, 3] — ordonnée, modifiable. Méthodes : .append(), .pop(), .sort().",
            "Dictionnaire : {\"name\": \"Marie\", \"age\": 28} — paires clé/valeur.",
            "List comprehension : [x*2 for x in nums] — créer une liste à partir d'une autre.",
            "Les tuples (1, 2, 3) sont des listes immuables (plus rapides).",
          ],
          example: {
            language: "python",
            code: `# Liste
nombres = [1, 2, 3, 4, 5]
nombres.append(6)              # [1,2,3,4,5,6]
doubles = [n * 2 for n in nombres]  # [2,4,6,8,10,12]

# Dictionnaire
user = {
    "name": "Marie",
    "age": 28,
    "city": "Paris"
}
print(user["name"])            # "Marie"
user["email"] = "marie@x.com"  # ajout

# Itérer sur un dico
for cle, valeur in user.items():
    print(f"{cle}: {valeur}")`,
          },
          quiz: {
            question: "Comment ajouter un élément à la fin d'une liste ?",
            options: [".add()", ".push()", ".append()", ".insert()"],
            correctIndex: 2,
            explanation: ".append() ajoute à la fin. .insert(i, val) insère à l'index i.",
          },
          writing: {
            prompt: "Créez une liste `nums` avec [1,2,3], puis créez `triples` qui contient chaque élément × 3 (list comprehension).",
            starter: "",
            expectedKeywords: ["nums", "[1, 2, 3]", "triples", "for", "in nums"],
            solution: `nums = [1, 2, 3]
triples = [n * 3 for n in nums]
print(triples)  # [3, 6, 9]`,
          },
          keyPoints: [
            "Liste = [...] modifiable, tuple = (...) immuable",
            "Dictionnaire = {clé: valeur}",
            "List comprehension : [expr for x in iter]",
          ],
        },
        {
          id: "py-i-2",
          title: "Manipulation de fichiers",
          intro: "Python rend ridiculement simple la lecture et l'écriture de fichiers.",
          explanation: [
            "open(\"fichier.txt\", \"r\") pour lire, \"w\" pour écrire, \"a\" pour ajouter.",
            "Toujours utiliser with open(...) as f: — ferme automatiquement le fichier.",
            ".read() lit tout, .readlines() retourne une liste de lignes.",
            "Pour le JSON : import json, puis json.load(f) ou json.dump(data, f).",
          ],
          example: {
            language: "python",
            code: `# Écrire dans un fichier
with open("notes.txt", "w") as f:
    f.write("Ma première note\\n")
    f.write("Une seconde ligne\\n")

# Lire un fichier
with open("notes.txt", "r") as f:
    contenu = f.read()
    print(contenu)

# Lire ligne par ligne
with open("notes.txt") as f:
    for ligne in f:
        print(ligne.strip())  # strip() enlève les \\n

# JSON
import json
data = {"name": "Marie", "age": 28}
with open("user.json", "w") as f:
    json.dump(data, f, indent=2)`,
          },
          quiz: {
            question: "Pourquoi utiliser `with open(...) as f:` ?",
            options: [
              "C'est plus joli",
              "Ferme automatiquement le fichier même en cas d'erreur",
              "C'est plus rapide",
              "Obligatoire",
            ],
            correctIndex: 1,
            explanation: "Le context manager `with` garantit la fermeture propre du fichier, même si une exception survient.",
          },
          writing: {
            prompt: "Écrivez 'Hello Python !' dans 'hello.txt' avec with open.",
            starter: "",
            expectedKeywords: ["with open", "hello.txt", "w", "write", "Hello"],
            solution: `with open("hello.txt", "w") as f:
    f.write("Hello Python !")`,
          },
          keyPoints: [
            "Toujours `with open() as f`",
            "Modes : r (lecture), w (écrasement), a (ajout)",
            "JSON via le module json",
          ],
        },
        {
          id: "py-i-3",
          title: "Exceptions try/except",
          intro: "Gérez les erreurs proprement avec try/except au lieu de laisser votre programme crasher.",
          explanation: [
            "try: exécute du code. except: capture les erreurs spécifiques.",
            "Préférez except SpecificError (ValueError, KeyError...) à except: générique.",
            "finally: s'exécute toujours (nettoyage). else: si pas d'erreur.",
            "raise ErrorType(\"message\") pour lever une erreur volontairement.",
          ],
          example: {
            language: "python",
            code: `try:
    age = int(input("Âge ? "))
    if age < 0:
        raise ValueError("L'âge doit être positif")
    print(f"Vous avez {age} ans")
except ValueError as e:
    print(f"Erreur : {e}")
except KeyboardInterrupt:
    print("Annulé par l'utilisateur")
finally:
    print("Programme terminé")`,
          },
          quiz: {
            question: "Quel bloc s'exécute TOUJOURS, qu'il y ait une erreur ou non ?",
            options: ["try", "except", "finally", "else"],
            correctIndex: 2,
            explanation: "finally s'exécute toujours, idéal pour fermer des fichiers ou des connexions.",
          },
          writing: {
            prompt: "Écrivez un try/except qui essaie int('abc') et affiche 'Conversion impossible' en cas de ValueError.",
            starter: "",
            expectedKeywords: ["try:", "int", "abc", "except", "ValueError", "print"],
            solution: `try:
    n = int("abc")
except ValueError:
    print("Conversion impossible")`,
          },
          keyPoints: [
            "try / except / finally / else",
            "Toujours capturer un type spécifique",
            "raise pour lever une erreur",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "POO, décorateurs et programmation asynchrone.",
      steps: [
        {
          id: "py-a-1",
          title: "Classes et POO",
          intro: "Python supporte la programmation orientée objet avec une syntaxe propre.",
          explanation: [
            "class NomClasse: pour définir. __init__ est le constructeur.",
            "self est le premier paramètre des méthodes (équivalent de this dans d'autres langages).",
            "Héritage : class Enfant(Parent): puis super().__init__() pour appeler le parent.",
            "@property transforme une méthode en propriété accessible sans parenthèses.",
          ],
          example: {
            language: "python",
            code: `class Animal:
    def __init__(self, nom):
        self.nom = nom

    def parler(self):
        return f"{self.nom} fait du bruit"

class Chien(Animal):
    def parler(self):
        return f"{self.nom} aboie !"

    @property
    def description(self):
        return f"Chien nommé {self.nom}"

rex = Chien("Rex")
print(rex.parler())      # "Rex aboie !"
print(rex.description)   # "Chien nommé Rex"`,
          },
          quiz: {
            question: "Comment s'appelle le premier paramètre d'une méthode d'instance ?",
            options: ["this", "self", "me", "instance"],
            correctIndex: 1,
            explanation: "Par convention, self. Vous pouvez techniquement le renommer, mais ne le faites pas !",
          },
          writing: {
            prompt: "Créez une classe Compteur avec __init__(start=0), méthode incrementer() qui ajoute 1, et valeur().",
            starter: "",
            expectedKeywords: ["class Compteur", "__init__", "self", "incrementer", "valeur"],
            solution: `class Compteur:
    def __init__(self, start=0):
        self.count = start

    def incrementer(self):
        self.count += 1

    def valeur(self):
        return self.count

c = Compteur()
c.incrementer()
print(c.valeur())  # 1`,
          },
          keyPoints: [
            "class + __init__ pour POO",
            "self = référence à l'instance",
            "@property = méthode lue comme propriété",
          ],
        },
        {
          id: "py-a-2",
          title: "Décorateurs",
          intro: "Un décorateur modifie le comportement d'une fonction sans changer son code. C'est puissant.",
          explanation: [
            "Un décorateur est une fonction qui prend une fonction et retourne une nouvelle fonction.",
            "S'applique avec @decorator au-dessus de la fonction.",
            "Décorateurs courants : @property, @staticmethod, @classmethod, @lru_cache, @app.route (Flask).",
            "On peut chaîner plusieurs décorateurs.",
          ],
          example: {
            language: "python",
            code: `import time

def chronometre(fonction):
    def wrapper(*args, **kwargs):
        debut = time.time()
        resultat = fonction(*args, **kwargs)
        duree = time.time() - debut
        print(f"⏱ {fonction.__name__} a pris {duree:.4f}s")
        return resultat
    return wrapper

@chronometre
def somme_lente(n):
    total = 0
    for i in range(n):
        total += i
    return total

somme_lente(1000000)
# ⏱ somme_lente a pris 0.0521s`,
          },
          quiz: {
            question: "Que fait @lru_cache ?",
            options: [
              "Lit les logs",
              "Met en cache les résultats d'une fonction",
              "Ralentit la fonction",
              "Compile en C",
            ],
            correctIndex: 1,
            explanation: "@lru_cache mémorise les résultats. Appelée avec les mêmes args, elle retourne le résultat sans recalculer.",
          },
          writing: {
            prompt: "Créez un décorateur `log` qui affiche 'Appel de [nom]' avant chaque appel.",
            starter: "",
            expectedKeywords: ["def log", "def wrapper", "print", "Appel", "return", "__name__"],
            solution: `def log(fonction):
    def wrapper(*args, **kwargs):
        print(f"Appel de {fonction.__name__}")
        return fonction(*args, **kwargs)
    return wrapper

@log
def hello():
    print("Hello !")

hello()
# Appel de hello
# Hello !`,
          },
          keyPoints: [
            "@decorator au-dessus d'une fonction",
            "Modifie le comportement sans changer le code",
            "Très utilisé : Flask, FastAPI, pytest",
          ],
        },
        {
          id: "py-a-3",
          title: "Async / await",
          intro: "Python 3.5+ supporte la programmation asynchrone pour gérer plusieurs tâches en parallèle.",
          explanation: [
            "async def déclare une coroutine. await suspend l'exécution jusqu'au résultat.",
            "asyncio.run(main()) lance la boucle d'événements.",
            "asyncio.gather(*tasks) exécute plusieurs coroutines en parallèle.",
            "Idéal pour les opérations I/O : requêtes HTTP, lecture de fichiers, base de données.",
          ],
          example: {
            language: "python",
            code: `import asyncio

async def telecharger(url, duree):
    print(f"Début {url}")
    await asyncio.sleep(duree)  # simule un téléchargement
    print(f"Fini {url}")
    return f"Contenu de {url}"

async def main():
    # Lance les 3 en parallèle (au lieu de séquentiel)
    resultats = await asyncio.gather(
        telecharger("page-1", 2),
        telecharger("page-2", 1),
        telecharger("page-3", 3),
    )
    print(resultats)

asyncio.run(main())
# Tout dure 3s au lieu de 6s !`,
          },
          quiz: {
            question: "À quoi sert asyncio.gather() ?",
            options: [
              "Trier des données",
              "Exécuter plusieurs coroutines en parallèle",
              "Collecter les erreurs",
              "Arrêter le programme",
            ],
            correctIndex: 1,
            explanation: "gather() lance plusieurs coroutines en parallèle et attend qu'elles soient toutes terminées.",
          },
          writing: {
            prompt: "Écrivez une fonction async `attendre()` qui dort 1 seconde et affiche 'fini'.",
            starter: "",
            expectedKeywords: ["async def", "attendre", "await", "asyncio.sleep", "print"],
            solution: `import asyncio

async def attendre():
    await asyncio.sleep(1)
    print("fini")

asyncio.run(attendre())`,
          },
          keyPoints: [
            "async def pour une coroutine",
            "await pour attendre un résultat",
            "asyncio.gather pour le parallèle",
          ],
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════
   TYPESCRIPT — 3 niveaux × 3 étapes
   ════════════════════════════════════════════════════════════ */

const TS_TUTORIAL: TutorialLanguage = {
  id: "typescript",
  name: "TypeScript",
  icon: "🛡️",
  color: "#3178C6",
  gradient: "from-blue-600 to-indigo-700",
  description: "JavaScript avec le typage en plus. Plus sûr, plus pro.",
  category: "fullstack",
  heroImage: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Antonio Batinić — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "Comprendre les types et leur utilité.",
      steps: [
        {
          id: "ts-b-1",
          title: "Pourquoi TypeScript ?",
          intro: "TypeScript ajoute le typage statique à JavaScript. Vous attrapez les erreurs AVANT l'exécution.",
          explanation: [
            "TypeScript est un superset de JS : tout JS valide est du TS valide.",
            "Le typage permet à l'éditeur de détecter les erreurs en temps réel.",
            "À la compilation (tsc), le TS est transformé en JS classique.",
            "Annotation : let x: type. Inférence : si on assigne, TS devine le type.",
          ],
          example: {
            language: "typescript",
            code: `// Annotation explicite
let name: string = "Marie";
let age: number = 28;
let isActive: boolean = true;

// Inférence (TS devine)
let nickname = "marie_dev"; // inféré : string

// Erreur attrapée à la compilation
// age = "vingt"; // ❌ Type 'string' is not assignable to type 'number'`,
          },
          quiz: {
            question: "Quel est l'avantage principal de TypeScript ?",
            options: [
              "Code plus rapide à exécuter",
              "Détection des erreurs avant l'exécution",
              "Moins de lignes de code",
              "Compatible avec tous les navigateurs",
            ],
            correctIndex: 1,
            explanation: "Le typage permet de détecter les bugs (typos, mauvais types) à la compilation, pas en production.",
          },
          writing: {
            prompt: "Déclarez une variable `score` de type number avec la valeur 100, et `pseudo` de type string.",
            starter: "",
            expectedKeywords: ["score", ": number", "= 100", "pseudo", ": string"],
            solution: `let score: number = 100;
let pseudo: string = "marie";`,
          },
          keyPoints: [
            "TS = superset de JS",
            "let x: type pour annoter",
            "Erreurs détectées dès l'écriture",
          ],
        },
        {
          id: "ts-b-2",
          title: "Tableaux et objets typés",
          intro: "Typer un tableau ou un objet rend votre code beaucoup plus sûr et auto-documenté.",
          explanation: [
            "Tableau : number[] ou Array<number>. Tableau de strings : string[].",
            "Tuple : type fixe avec ordre [string, number] = exactement [string, number].",
            "Objet : { name: string; age: number } décrit la forme.",
            "Optionnel : { name: string; age?: number } — age peut être absent.",
          ],
          example: {
            language: "typescript",
            code: `// Tableaux
let nombres: number[] = [1, 2, 3];
let noms: string[] = ["Marie", "Tom"];

// Tuple (ordre fixe)
let coord: [number, number] = [10, 20];

// Objet typé inline
let user: { name: string; age: number; email?: string } = {
  name: "Marie",
  age: 28,
  // email est optionnel
};`,
          },
          quiz: {
            question: "Comment déclare-t-on qu'un paramètre est optionnel ?",
            options: ["name??", "name!", "name?", "name|undefined"],
            correctIndex: 2,
            explanation: "Le ? après le nom de la propriété la rend optionnelle : { name: string; age?: number }.",
          },
          writing: {
            prompt: "Déclarez `colors` comme un tableau de strings contenant 'red' et 'blue'.",
            starter: "",
            expectedKeywords: ["colors", ": string[]", "red", "blue"],
            solution: `let colors: string[] = ["red", "blue"];`,
          },
          keyPoints: [
            "number[] = tableau de nombres",
            "[A, B] = tuple typé",
            "?: = propriété optionnelle",
          ],
        },
        {
          id: "ts-b-3",
          title: "Fonctions typées",
          intro: "Typer les paramètres ET le retour d'une fonction est la base d'un code TypeScript propre.",
          explanation: [
            "function add(a: number, b: number): number — types des params + type de retour.",
            "Le type void indique que la fonction ne retourne rien.",
            "Arrow function : const greet = (name: string): string => `Hello ${name}`.",
            "Paramètres optionnels (?) ou avec valeur par défaut (= 5).",
          ],
          example: {
            language: "typescript",
            code: `// Fonction typée
function additionner(a: number, b: number): number {
  return a + b;
}

// Arrow
const saluer = (nom: string, formel: boolean = false): string => {
  return formel ? \`Bonjour \${nom}\` : \`Salut \${nom}\`;
};

// void = ne retourne rien
function log(message: string): void {
  console.log(message);
}

additionner(2, 3);    // ✅ 5
// additionner(2, "3"); // ❌ Erreur de type`,
          },
          quiz: {
            question: "Quel type indique qu'une fonction ne retourne rien ?",
            options: ["null", "undefined", "void", "none"],
            correctIndex: 2,
            explanation: "void est le type pour une fonction qui ne retourne rien (ou seulement undefined implicitement).",
          },
          writing: {
            prompt: "Écrivez une fonction `multiplier(a: number, b: number): number` qui retourne a × b.",
            starter: "",
            expectedKeywords: ["function multiplier", ": number", "return", "*"],
            solution: `function multiplier(a: number, b: number): number {
  return a * b;
}

console.log(multiplier(4, 5)); // 20`,
          },
          keyPoints: [
            "(param: type): retour",
            "void = ne retourne rien",
            "Param? ou param = valeur pour optionnel",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "Interfaces, types unions et génériques.",
      steps: [
        {
          id: "ts-i-1",
          title: "Interfaces et types",
          intro: "Pour décrire des objets complexes, utilisez interface ou type. Quelle différence ?",
          explanation: [
            "interface User { name: string } — pour décrire des objets/classes.",
            "type User = { name: string } — équivalent, plus flexible (peut combiner avec | et &).",
            "Convention : interface pour les objets/classes, type pour les unions, primitives ou alias.",
            "Une interface peut être étendue (extends) ou implémentée par une classe.",
          ],
          example: {
            language: "typescript",
            code: `interface User {
  id: string;
  name: string;
  email?: string;
}

// Héritage
interface AdminUser extends User {
  permissions: string[];
}

const admin: AdminUser = {
  id: "1",
  name: "Marie",
  permissions: ["read", "write"],
};

// Type alias avec union
type Status = "active" | "pending" | "archived";
let s: Status = "active"; // ✅
// let s: Status = "deleted"; // ❌`,
          },
          quiz: {
            question: "Quelle différence majeure entre interface et type ?",
            options: [
              "Aucune, totalement interchangeables",
              "type peut faire des unions/intersections, interface est meilleur pour les objets/classes",
              "interface est obsolète",
              "type est plus rapide",
            ],
            correctIndex: 1,
            explanation: "type est plus flexible (unions, intersections, primitives). interface est plus naturel pour les objets/classes et peut être étendu.",
          },
          writing: {
            prompt: "Créez une interface `Product` avec `name: string` et `price: number`.",
            starter: "",
            expectedKeywords: ["interface Product", "name: string", "price: number"],
            solution: `interface Product {
  name: string;
  price: number;
}`,
          },
          keyPoints: [
            "interface = forme d'objet",
            "type = alias flexible (unions, intersections)",
            "extends pour l'héritage",
          ],
        },
        {
          id: "ts-i-2",
          title: "Types union et littéraux",
          intro: "Les unions permettent qu'une variable accepte plusieurs types possibles. Très puissant.",
          explanation: [
            "Union : let id: string | number — accepte string OU number.",
            "Types littéraux : type Theme = \"light\" | \"dark\" — seules ces 2 valeurs autorisées.",
            "Type narrowing : avec if (typeof id === \"string\"), TS comprend que c'est une string.",
            "Combinés avec interfaces : type Result = { ok: true; value: number } | { ok: false; error: string }.",
          ],
          example: {
            language: "typescript",
            code: `// Union de types
function afficher(id: string | number) {
  if (typeof id === "string") {
    console.log("ID texte :", id.toUpperCase());
  } else {
    console.log("ID numérique :", id.toFixed(0));
  }
}

afficher("abc");  // "ID texte : ABC"
afficher(42);     // "ID numérique : 42"

// Type littéral
type Direction = "haut" | "bas" | "gauche" | "droite";
let dir: Direction = "haut"; // ✅
// let dir: Direction = "milieu"; // ❌`,
          },
          quiz: {
            question: "Que représente `string | number` ?",
            options: [
              "Une string ET un number",
              "Une string OU un number",
              "Une chaîne contenant un nombre",
              "Erreur de syntaxe",
            ],
            correctIndex: 1,
            explanation: "Le | (pipe) signifie OU. La variable peut être l'un ou l'autre type.",
          },
          writing: {
            prompt: "Créez un type `Size` qui accepte uniquement 'sm', 'md' ou 'lg'.",
            starter: "",
            expectedKeywords: ["type Size", "sm", "md", "lg", "|"],
            solution: `type Size = "sm" | "md" | "lg";

let s: Size = "md"; // ✅`,
          },
          keyPoints: [
            "A | B = union (A ou B)",
            "\"valeur\" = type littéral",
            "typeof permet le narrowing",
          ],
        },
        {
          id: "ts-i-3",
          title: "Génériques",
          intro: "Les génériques permettent d'écrire du code réutilisable qui marche avec n'importe quel type.",
          explanation: [
            "<T> est un type placeholder. function identite<T>(x: T): T retourne ce qu'on lui donne.",
            "TypeScript déduit le type T à l'appel. Plus besoin de préciser le type à chaque utilisation.",
            "Utilisés massivement : Array<T>, Promise<T>, Map<K, V>.",
            "Contraintes : <T extends { length: number }> pour limiter T aux types ayant length.",
          ],
          example: {
            language: "typescript",
            code: `// Fonction générique
function premier<T>(tableau: T[]): T | undefined {
  return tableau[0];
}

const num = premier([1, 2, 3]);        // type: number
const str = premier(["a", "b", "c"]);  // type: string

// Interface générique
interface Reponse<T> {
  status: number;
  data: T;
}

const utilisateur: Reponse<{ name: string }> = {
  status: 200,
  data: { name: "Marie" }
};`,
          },
          quiz: {
            question: "Que représente <T> dans function identite<T>(x: T) ?",
            options: [
              "Un nom de fonction",
              "Un type placeholder déterminé à l'appel",
              "Le type tableau",
              "Une variable normale",
            ],
            correctIndex: 1,
            explanation: "T (par convention) est un type générique. Il prend la valeur du type passé lors de l'appel.",
          },
          writing: {
            prompt: "Créez une fonction générique `dernier<T>(arr: T[]): T | undefined` qui retourne le dernier élément.",
            starter: "",
            expectedKeywords: ["function dernier", "<T>", "T[]", ": T", "undefined", "length"],
            solution: `function dernier<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

console.log(dernier([1, 2, 3])); // 3`,
          },
          keyPoints: [
            "<T> = type placeholder",
            "Inféré automatiquement à l'appel",
            "Code réutilisable et type-safe",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "Utility types, type guards, mapped types.",
      steps: [
        {
          id: "ts-a-1",
          title: "Utility types",
          intro: "TypeScript fournit des types utilitaires puissants pour transformer d'autres types.",
          explanation: [
            "Partial<T> rend toutes les propriétés optionnelles. Idéal pour les updates.",
            "Required<T> rend toutes les propriétés obligatoires.",
            "Pick<T, K> garde seulement certaines clés. Omit<T, K> exclut certaines clés.",
            "Record<K, V> crée un objet avec des clés K et des valeurs V.",
          ],
          example: {
            language: "typescript",
            code: `interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

// Partial : tout optionnel
type UserUpdate = Partial<User>;
const update: UserUpdate = { name: "Tom" }; // ✅

// Pick : sélection
type UserPublic = Pick<User, "id" | "name">;
// { id: string; name: string }

// Omit : exclusion
type UserNoEmail = Omit<User, "email">;

// Record : dictionnaire typé
type RolePermissions = Record<"admin" | "user", string[]>;
const perms: RolePermissions = {
  admin: ["all"],
  user: ["read"]
};`,
          },
          quiz: {
            question: "Que fait Partial<{ a: string; b: number }> ?",
            options: [
              "Crée { a?: string; b?: number }",
              "Crée { a: string }",
              "Crée { a: string | undefined; b: number | undefined }",
              "Erreur",
            ],
            correctIndex: 0,
            explanation: "Partial rend TOUTES les propriétés optionnelles avec ?. Idéal pour les méthodes d'update.",
          },
          writing: {
            prompt: "À partir d'interface Post { id: string; title: string; body: string }, créez `PostPreview` avec seulement id et title (utilisez Pick).",
            starter: "",
            expectedKeywords: ["type PostPreview", "Pick", "Post", "id", "title"],
            solution: `interface Post {
  id: string;
  title: string;
  body: string;
}

type PostPreview = Pick<Post, "id" | "title">;`,
          },
          keyPoints: [
            "Partial = tout optionnel",
            "Pick / Omit pour sélectionner / exclure",
            "Record pour les dictionnaires typés",
          ],
        },
        {
          id: "ts-a-2",
          title: "Type guards personnalisés",
          intro: "Les type guards permettent à TS de comprendre le type d'une variable dans un bloc conditionnel.",
          explanation: [
            "typeof, instanceof, in sont des type guards natifs.",
            "Pour des cas complexes : function isString(x: unknown): x is string — c'est un 'predicate'.",
            "Le `x is string` à la place de boolean dit à TS : si true, alors x est une string.",
            "Très utile pour valider des données externes (API, formulaires).",
          ],
          example: {
            language: "typescript",
            code: `interface Cat { meow(): void; }
interface Dog { bark(): void; }
type Pet = Cat | Dog;

// Type guard personnalisé
function isCat(pet: Pet): pet is Cat {
  return "meow" in pet;
}

function makeSound(pet: Pet) {
  if (isCat(pet)) {
    pet.meow(); // ✅ TS sait que c'est un Cat
  } else {
    pet.bark(); // ✅ Dog par élimination
  }
}`,
          },
          quiz: {
            question: "Que signifie `pet is Cat` dans le retour d'une fonction ?",
            options: [
              "C'est un commentaire",
              "Un type predicate : si true, pet est de type Cat",
              "Une comparaison",
              "Une erreur",
            ],
            correctIndex: 1,
            explanation: "C'est un type predicate. Permet à TypeScript de comprendre le type dans le code qui suit.",
          },
          writing: {
            prompt: "Écrivez un type guard `isString(x: unknown): x is string` qui retourne typeof x === 'string'.",
            starter: "",
            expectedKeywords: ["function isString", "unknown", "x is string", "typeof", "===", "string"],
            solution: `function isString(x: unknown): x is string {
  return typeof x === "string";
}`,
          },
          keyPoints: [
            "typeof, instanceof, in = guards natifs",
            "x is Type = predicate personnalisé",
            "Indispensable pour valider des données",
          ],
        },
        {
          id: "ts-a-3",
          title: "Mapped types",
          intro: "Les mapped types permettent de transformer un type en itérant sur ses clés.",
          explanation: [
            "Syntaxe : { [K in keyof T]: ... } — pour chaque clé K de T.",
            "Ajout/retrait de modificateurs : +readonly, -readonly, +?, -?.",
            "Beaucoup des utility types (Partial, Readonly...) sont implémentés avec mapped types.",
            "Combinés avec conditionnels et infer = puissance énorme.",
          ],
          example: {
            language: "typescript",
            code: `interface User {
  id: string;
  name: string;
  age: number;
}

// Rendre tout en readonly (équivalent Readonly<T>)
type ReadonlyUser = {
  readonly [K in keyof User]: User[K];
};

// Préfixer toutes les clés
type Prefixed<T> = {
  [K in keyof T as \`prefix_\${string & K}\`]: T[K];
};
type PrefixedUser = Prefixed<User>;
// { prefix_id: string; prefix_name: string; prefix_age: number }`,
          },
          quiz: {
            question: "Que fait `[K in keyof T]` ?",
            options: [
              "Crée un tableau",
              "Itère sur chaque clé de T pour construire un nouveau type",
              "Compare deux types",
              "Rien",
            ],
            correctIndex: 1,
            explanation: "C'est la syntaxe des mapped types. Pour chaque clé K du type T, on définit la valeur.",
          },
          writing: {
            prompt: "Créez un type `Nullable<T>` qui rend toutes les propriétés `T[K] | null`.",
            starter: "",
            expectedKeywords: ["type Nullable", "<T>", "[K in keyof T]", "T[K]", "| null"],
            solution: `type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

interface User { name: string; age: number; }
type NullableUser = Nullable<User>;
// { name: string | null; age: number | null }`,
          },
          keyPoints: [
            "[K in keyof T] pour itérer",
            "+/- readonly, +/- ? pour modifier",
            "Base des utility types",
          ],
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════
   REACT — 3 niveaux × 3 étapes
   ════════════════════════════════════════════════════════════ */

const REACT_TUTORIAL: TutorialLanguage = {
  id: "react",
  name: "React",
  icon: "⚛️",
  color: "#61DAFB",
  gradient: "from-cyan-400 to-blue-600",
  description: "La bibliothèque la plus populaire pour créer des interfaces.",
  category: "frontend",
  heroImage: "https://images.pexels.com/photos/37085302/pexels-photo-37085302.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Meet Patel — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "JSX, composants et props.",
      steps: [
        {
          id: "react-b-1",
          title: "Qu'est-ce que React ?",
          intro: "React est une bibliothèque JavaScript créée par Facebook pour construire des interfaces utilisateur en composants.",
          explanation: [
            "Tout en React est un composant : un bouton, une carte, une page entière.",
            "JSX permet d'écrire du HTML directement dans le JavaScript : <div>Hello</div>.",
            "Un composant est une fonction qui retourne du JSX.",
            "Pour démarrer : npm create vite@latest mon-app — choisir React.",
          ],
          example: {
            language: "jsx",
            code: `function Welcome() {
  return (
    <div className="card">
      <h1>Hello React !</h1>
      <p>Mon premier composant.</p>
    </div>
  );
}

// Utilisation dans une autre partie de l'app
function App() {
  return (
    <main>
      <Welcome />
      <Welcome />  {/* Réutilisable ! */}
    </main>
  );
}`,
          },
          quiz: {
            question: "Qu'est-ce que JSX ?",
            options: [
              "Une nouvelle version de JavaScript",
              "Une syntaxe qui permet d'écrire du HTML dans du JavaScript",
              "Un framework concurrent",
              "Un fichier de configuration",
            ],
            correctIndex: 1,
            explanation: "JSX est une extension de syntaxe : on écrit du HTML dans le JS. Transformée par un compilateur (Babel/Vite) en JS pur.",
          },
          writing: {
            prompt: "Créez un composant `Hello` qui retourne un <h1>Hello World</h1>.",
            starter: "",
            expectedKeywords: ["function Hello", "return", "<h1>", "Hello World", "</h1>"],
            solution: `function Hello() {
  return <h1>Hello World</h1>;
}`,
          },
          keyPoints: [
            "Tout est composant",
            "JSX = HTML dans JS",
            "Un composant = une fonction qui retourne du JSX",
          ],
        },
        {
          id: "react-b-2",
          title: "Props : passer des données",
          intro: "Les props (properties) permettent à un parent de passer des données à un composant enfant.",
          explanation: [
            "Les props sont en lecture seule. Un composant NE doit JAMAIS les modifier.",
            "Syntaxe : <MyComponent name=\"Marie\" age={28} />.",
            "Dans le composant : function MyComponent({ name, age }) — destructuring.",
            "Props spéciale : children = contenu entre les balises ouvrantes/fermantes.",
          ],
          example: {
            language: "jsx",
            code: `function Card({ title, description, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <div>{children}</div>
    </div>
  );
}

function App() {
  return (
    <Card title="Bienvenue" description="Cours React">
      <button>Commencer</button>
    </Card>
  );
}`,
          },
          quiz: {
            question: "Que peut-on faire avec les props ?",
            options: [
              "Les lire seulement",
              "Les modifier directement",
              "Les supprimer",
              "Les rendre asynchrones",
            ],
            correctIndex: 0,
            explanation: "Les props sont immutables. Pour des données qui changent, utilisez useState.",
          },
          writing: {
            prompt: "Créez un composant `Greet` qui prend une prop `name` et affiche `<p>Bonjour {name}</p>`.",
            starter: "",
            expectedKeywords: ["function Greet", "{ name }", "return", "<p>", "Bonjour", "{name}"],
            solution: `function Greet({ name }) {
  return <p>Bonjour {name}</p>;
}

// Utilisation : <Greet name="Marie" />`,
          },
          keyPoints: [
            "Props = données du parent",
            "Lecture seule",
            "children = contenu imbriqué",
          ],
        },
        {
          id: "react-b-3",
          title: "useState : la réactivité",
          intro: "useState permet à un composant d'avoir un état interne qui déclenche un re-rendu quand il change.",
          explanation: [
            "useState retourne un tableau [valeur, setter]. On utilise le destructuring : const [count, setCount] = useState(0).",
            "Appeler le setter (setCount(1)) déclenche un re-rendu avec la nouvelle valeur.",
            "Pour modifier en se basant sur l'ancienne : setCount((c) => c + 1).",
            "État peut être primitif, objet, tableau, etc.",
          ],
          example: {
            language: "jsx",
            code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount((c) => c - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
          },
          quiz: {
            question: "Que retourne useState(0) ?",
            options: [
              "Le nombre 0",
              "Un tableau [valeur actuelle, fonction pour la modifier]",
              "Un objet { value, set }",
              "undefined",
            ],
            correctIndex: 1,
            explanation: "useState retourne un tableau de 2 éléments. On le déconstruit : const [value, setValue] = useState(initial).",
          },
          writing: {
            prompt: "Créez un composant Toggle avec un état booléen `isOn` (useState), et un bouton qui inverse sa valeur.",
            starter: "",
            expectedKeywords: ["useState", "isOn", "setIsOn", "onClick", "!isOn"],
            solution: `function Toggle() {
  const [isOn, setIsOn] = useState(false);
  return (
    <button onClick={() => setIsOn(!isOn)}>
      {isOn ? "ON" : "OFF"}
    </button>
  );
}`,
          },
          keyPoints: [
            "useState pour l'état réactif",
            "setter déclenche un re-render",
            "Préférer setter((prev) => ...) si on dépend du précédent",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "useEffect, listes et formulaires.",
      steps: [
        {
          id: "react-i-1",
          title: "useEffect : effets de bord",
          intro: "useEffect permet d'exécuter du code lors du montage, de la mise à jour ou du démontage d'un composant.",
          explanation: [
            "useEffect(() => { ... }, [deps]) — s'exécute après le rendu, quand les deps changent.",
            "Tableau de deps vide [] = une seule fois au montage. Pas de tableau = à chaque rendu.",
            "Pour nettoyer (ex: timer, abonnement), return une fonction de cleanup.",
            "Usages typiques : fetch API, abonnement à un événement, timers.",
          ],
          example: {
            language: "jsx",
            code: `import { useEffect, useState } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(\`/api/users/\${userId}\`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setUser(data);
      });

    // Cleanup : annule la requête si le composant est démonté
    return () => { cancelled = true; };
  }, [userId]); // Re-fetch quand userId change

  if (!user) return <p>Chargement...</p>;
  return <h1>{user.name}</h1>;
}`,
          },
          quiz: {
            question: "Que signifie un tableau de dépendances vide [] dans useEffect ?",
            options: [
              "L'effet ne s'exécute jamais",
              "L'effet s'exécute à chaque rendu",
              "L'effet s'exécute une seule fois (au montage)",
              "Erreur",
            ],
            correctIndex: 2,
            explanation: "Avec [], useEffect ne s'exécute qu'une fois après le premier rendu. Idéal pour les initialisations.",
          },
          writing: {
            prompt: "Créez un useEffect qui log 'monté' une seule fois (deps vide).",
            starter: "",
            expectedKeywords: ["useEffect", "console.log", "monté", "[]"],
            solution: `useEffect(() => {
  console.log("monté");
}, []);`,
          },
          keyPoints: [
            "useEffect = effets après le rendu",
            "[] = une fois, [x] = quand x change",
            "return () => {} pour cleanup",
          ],
        },
        {
          id: "react-i-2",
          title: "Listes et clés",
          intro: "Pour afficher une liste, on utilise .map(). Chaque enfant doit avoir une prop key unique.",
          explanation: [
            "{items.map((item) => <li>{item.name}</li>)} affiche dynamiquement.",
            "La prop key DOIT être unique et stable (id de la donnée, pas l'index si la liste change).",
            "Sans key, React refait toute la liste à chaque mise à jour (lent).",
            "Conditional rendering : {condition && <Component />} ou ternaire.",
          ],
          example: {
            language: "jsx",
            code: `function TodoList({ todos }) {
  if (todos.length === 0) {
    return <p>Aucune tâche</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.title}
          {todo.done && <span>✓</span>}
        </li>
      ))}
    </ul>
  );
}`,
          },
          quiz: {
            question: "Pourquoi la prop `key` est-elle importante ?",
            options: [
              "Pour le SEO",
              "Pour que React puisse identifier les éléments lors des mises à jour (performance)",
              "Pour stocker les données",
              "Optionnelle",
            ],
            correctIndex: 1,
            explanation: "key aide React à détecter quels éléments ont changé. Sans clé stable, React refait tout le rendu (lent).",
          },
          writing: {
            prompt: "À partir de `const names = ['A', 'B', 'C']`, affichez une <ul> avec chaque nom dans un <li> (key = name).",
            starter: "",
            expectedKeywords: ["<ul>", "names.map", "<li key=", "name", "</li>", "</ul>"],
            solution: `<ul>
  {names.map((name) => (
    <li key={name}>{name}</li>
  ))}
</ul>`,
          },
          keyPoints: [
            ".map() pour afficher des listes",
            "key = ID unique et stable",
            "{cond && JSX} pour le conditionnel",
          ],
        },
        {
          id: "react-i-3",
          title: "Formulaires contrôlés",
          intro: "Un formulaire contrôlé = sa valeur est gérée par React via useState. Indispensable pour la validation.",
          explanation: [
            "value = état React, onChange = mise à jour de l'état à chaque frappe.",
            "<input value={name} onChange={(e) => setName(e.target.value)} />",
            "onSubmit sur <form> avec e.preventDefault() pour gérer en JS.",
            "Pour plusieurs champs : un seul objet d'état, ou plusieurs useState.",
          ],
          example: {
            language: "jsx",
            code: `import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
      />
      <button type="submit">Connexion</button>
    </form>
  );
}`,
          },
          quiz: {
            question: "Qu'est-ce qu'un composant 'contrôlé' ?",
            options: [
              "Un composant avec validation",
              "Un composant dont la valeur est gérée par l'état React",
              "Un composant lent",
              "Un composant en mode debug",
            ],
            correctIndex: 1,
            explanation: "Contrôlé = sa valeur vient d'un useState et toute modif passe par onChange. React contrôle tout.",
          },
          writing: {
            prompt: "Créez un input contrôlé avec un useState `[text, setText]`. Affichez `text` en temps réel sous l'input.",
            starter: "",
            expectedKeywords: ["useState", "text", "setText", "value={text}", "onChange", "e.target.value"],
            solution: `function MyInput() {
  const [text, setText] = useState("");
  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Vous tapez : {text}</p>
    </>
  );
}`,
          },
          keyPoints: [
            "value + onChange = contrôlé",
            "e.preventDefault() sur submit",
            "Idéal pour la validation",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "Hooks avancés, Context et performance.",
      steps: [
        {
          id: "react-a-1",
          title: "useContext et le state global",
          intro: "Pour partager des données sans 'prop drilling', utilisez le Context API.",
          explanation: [
            "createContext(defaultValue) crée un Context.",
            "<MyContext.Provider value={data}> rend la valeur disponible aux descendants.",
            "useContext(MyContext) lit la valeur dans n'importe quel descendant.",
            "Pour des états globaux complexes, regardez Zustand ou Redux Toolkit.",
          ],
          example: {
            language: "jsx",
            code: `import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Header />
      <Main />
    </ThemeContext.Provider>
  );
}

function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Switch to {theme === "light" ? "dark" : "light"}
    </button>
  );
}`,
          },
          quiz: {
            question: "À quoi sert le Context API ?",
            options: [
              "Charger des données depuis une API",
              "Partager des données sans les passer en props à chaque niveau",
              "Faire de la persistance",
              "Optimiser le rendu",
            ],
            correctIndex: 1,
            explanation: "Context évite le 'prop drilling' (passer une prop à travers plusieurs composants juste pour la transmettre).",
          },
          writing: {
            prompt: "Créez un Context `LangContext` avec valeur par défaut 'fr'.",
            starter: "",
            expectedKeywords: ["createContext", "LangContext", "fr"],
            solution: `import { createContext } from "react";

const LangContext = createContext("fr");`,
          },
          keyPoints: [
            "createContext + Provider + useContext",
            "Évite le prop drilling",
            "Pour du state global complexe : Zustand/Redux",
          ],
        },
        {
          id: "react-a-2",
          title: "Custom hooks",
          intro: "Un custom hook est une fonction qui commence par 'use' et utilise d'autres hooks. Réutilisable.",
          explanation: [
            "Permet d'extraire la logique d'un composant pour la réutiliser ailleurs.",
            "Exemple : useLocalStorage, useFetch, useDebounce, useMediaQuery.",
            "Doit commencer par 'use' pour que React applique les règles des hooks.",
            "Retourne ce que vous voulez : valeur, objet, tuple [value, setter].",
          ],
          example: {
            language: "jsx",
            code: `import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Utilisation
function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  // theme persiste après refresh !
  return <div className={theme}>...</div>;
}`,
          },
          quiz: {
            question: "Par quoi DOIT commencer le nom d'un custom hook ?",
            options: ["hook", "use", "custom", "Aucune obligation"],
            correctIndex: 1,
            explanation: "Le nom doit commencer par 'use'. C'est ainsi que React applique les règles des hooks (linter, runtime).",
          },
          writing: {
            prompt: "Créez un hook `useToggle(initial = false)` qui retourne [value, toggleFn]. toggleFn inverse la valeur.",
            starter: "",
            expectedKeywords: ["function useToggle", "useState", "initial", "setValue", "!value", "return", "[value"],
            solution: `import { useState } from "react";

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue((v) => !v);
  return [value, toggle];
}`,
          },
          keyPoints: [
            "Nom commence par 'use'",
            "Encapsule de la logique réutilisable",
            "Retourne ce que vous voulez",
          ],
        },
        {
          id: "react-a-3",
          title: "Performance : memo, useMemo, useCallback",
          intro: "React re-rend beaucoup. Ces outils permettent d'éviter les rendus inutiles.",
          explanation: [
            "React.memo(Component) : skip le re-render si les props n'ont pas changé.",
            "useMemo(() => calc, [deps]) : mémorise une valeur calculée.",
            "useCallback(fn, [deps]) : mémorise une fonction (utile pour passer à des composants memo).",
            "Attention : à n'utiliser que si vous mesurez un vrai problème de performance.",
          ],
          example: {
            language: "jsx",
            code: `import { memo, useMemo, useCallback, useState } from "react";

// Composant memoizé : skip re-render si props identiques
const ExpensiveCard = memo(function ExpensiveCard({ data, onAction }) {
  console.log("Render ExpensiveCard");
  return <div onClick={onAction}>{data.name}</div>;
});

function App() {
  const [count, setCount] = useState(0);

  // Calculé une seule fois (sauf si deps changent)
  const expensive = useMemo(() => heavyCalc(count), [count]);

  // Fonction stable, ne change pas à chaque render
  const handleAction = useCallback(() => {
    console.log("action");
  }, []);

  return <ExpensiveCard data={{ name: expensive }} onAction={handleAction} />;
}`,
          },
          quiz: {
            question: "Quand utiliser React.memo ?",
            options: [
              "Toujours, pour optimiser",
              "Quand un composant re-render souvent inutilement avec les mêmes props",
              "Jamais, c'est obsolète",
              "Pour faire du SEO",
            ],
            correctIndex: 1,
            explanation: "memo a un coût (comparaison des props). À utiliser uniquement si vous avez identifié un problème de perf.",
          },
          writing: {
            prompt: "Mémorisez une valeur calculée : const sum = useMemo(() => a + b, [a, b]).",
            starter: "",
            expectedKeywords: ["useMemo", "a + b", "[a, b]"],
            solution: `const sum = useMemo(() => a + b, [a, b]);`,
          },
          keyPoints: [
            "memo = composant",
            "useMemo = valeur",
            "useCallback = fonction",
          ],
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════
   PHP — 3 niveaux × 3 étapes
   ════════════════════════════════════════════════════════════ */

const PHP_TUTORIAL: TutorialLanguage = {
  id: "php",
  name: "PHP",
  icon: "🐘",
  color: "#777BB4",
  gradient: "from-violet-500 to-purple-700",
  description: "Le langage backend qui propulse WordPress, Laravel et 70% du web.",
  category: "backend",
  heroImage: "https://images.pexels.com/photos/34803997/pexels-photo-34803997.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Daniil Komov — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "Syntaxe de base et premières pages dynamiques.",
      steps: [
        {
          id: "php-b-1",
          title: "Premier script PHP",
          intro: "PHP s'exécute côté serveur. Il génère du HTML envoyé au navigateur.",
          explanation: [
            "Tout code PHP se trouve entre <?php ... ?>.",
            "Variables commencent par $ : $name = \"Marie\".",
            "echo affiche du texte. print_r() pour afficher un tableau/objet en debug.",
            "Fichiers .php peuvent contenir du HTML ET du PHP mélangés.",
          ],
          example: {
            language: "php",
            code: `<?php
$name = "Marie";
$age = 28;

echo "Bonjour $name !\\n";   // interpolation simple
echo 'Bonjour $name';        // ❌ guillemets simples = pas d'interpolation
echo "Vous avez $age ans";

// Mélange HTML/PHP
?>
<h1>Bienvenue <?php echo $name; ?> !</h1>
<p>Vous avez <?= $age ?> ans.</p>
<!-- <?= est un raccourci pour <?php echo -->`,
          },
          quiz: {
            question: "Comment déclare-t-on une variable en PHP ?",
            options: ["let var = 5", "var = 5", "$var = 5", "@var = 5"],
            correctIndex: 2,
            explanation: "Toutes les variables PHP commencent par $. C'est obligatoire.",
          },
          writing: {
            prompt: "Créez une variable $city avec 'Paris', et affichez 'Je vis à Paris' avec echo.",
            starter: `<?php

?>`,
            expectedKeywords: ["$city", "= \"Paris\"", "echo", "Je vis"],
            solution: `<?php
$city = "Paris";
echo "Je vis à $city";
?>`,
          },
          keyPoints: [
            "<?php ... ?> pour le code PHP",
            "Variables commencent par $",
            "echo pour afficher",
          ],
        },
        {
          id: "php-b-2",
          title: "Conditions et boucles",
          intro: "Comme JS, PHP a if/else, for, foreach, et bien plus.",
          explanation: [
            "if ($condition) { ... } elseif ($x) { ... } else { ... }",
            "Boucles : for, while, foreach (pour parcourir un tableau).",
            "Opérateurs : == (égalité avec conversion), === (égalité stricte), != , !==.",
            "Switch avec case et break (ou match en PHP 8+).",
          ],
          example: {
            language: "php",
            code: `<?php
$age = 18;

if ($age >= 18) {
    echo "Majeur";
} elseif ($age >= 13) {
    echo "Ado";
} else {
    echo "Enfant";
}

// Boucle classique
for ($i = 1; $i <= 5; $i++) {
    echo "$i ";
}

// Foreach sur un tableau
$fruits = ["pomme", "banane", "cerise"];
foreach ($fruits as $fruit) {
    echo "$fruit\\n";
}

// Foreach avec clé
$user = ["name" => "Marie", "age" => 28];
foreach ($user as $key => $value) {
    echo "$key: $value\\n";
}
?>`,
          },
          quiz: {
            question: "Quelle boucle est la plus adaptée pour parcourir un tableau associatif ?",
            options: ["for", "while", "foreach", "do...while"],
            correctIndex: 2,
            explanation: "foreach est conçu pour les tableaux. Avec `as $key => $value`, on accède aux clés et valeurs.",
          },
          writing: {
            prompt: "Écrivez une boucle foreach sur $colors = ['red', 'green', 'blue'] qui affiche chaque couleur.",
            starter: `<?php
$colors = ["red", "green", "blue"];

?>`,
            expectedKeywords: ["foreach", "$colors", "as", "$color", "echo"],
            solution: `<?php
$colors = ["red", "green", "blue"];
foreach ($colors as $color) {
    echo "$color\\n";
}
?>`,
          },
          keyPoints: [
            "if / elseif / else avec accolades",
            "foreach ($arr as $val) ou ($arr as $k => $v)",
            "=== pour égalité stricte",
          ],
        },
        {
          id: "php-b-3",
          title: "Fonctions",
          intro: "Une fonction PHP encapsule du code réutilisable.",
          explanation: [
            "function nom($params) { ... return ... } pour déclarer.",
            "Paramètres typés (PHP 7+) : function add(int $a, int $b): int { ... }.",
            "Valeurs par défaut : function saluer($name = \"ami\").",
            "Variables globales sont LOCALES par défaut. Utilisez global ou passez-les en paramètre.",
          ],
          example: {
            language: "php",
            code: `<?php
// Fonction typée (PHP 8)
function additionner(int $a, int $b): int {
    return $a + $b;
}

function saluer(string $nom, bool $formel = false): string {
    return $formel ? "Bonjour $nom" : "Salut $nom !";
}

echo additionner(5, 3);          // 8
echo saluer("Marie");            // "Salut Marie !"
echo saluer("M. Dupont", true);  // "Bonjour M. Dupont"
?>`,
          },
          quiz: {
            question: "Comment indique-t-on que la fonction retourne un entier ?",
            options: ["function f(): int", "function f() returns int", "function int f()", "function f(): integer"],
            correctIndex: 0,
            explanation: "PHP 7+ supporte les types de retour avec : type après les parenthèses.",
          },
          writing: {
            prompt: "Écrivez une fonction `double` qui prend un int et retourne sa valeur × 2.",
            starter: `<?php

?>`,
            expectedKeywords: ["function double", "int", "$n", ": int", "return", "* 2"],
            solution: `<?php
function double(int $n): int {
    return $n * 2;
}
echo double(5); // 10
?>`,
          },
          keyPoints: [
            "function nom($p): type {...}",
            "Type hint et type de retour (PHP 7+)",
            "Valeurs par défaut OK",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "Tableaux, $_POST/$_GET, sessions.",
      steps: [
        {
          id: "php-i-1",
          title: "Tableaux indexés et associatifs",
          intro: "PHP utilise un seul type `array` pour les deux (indexé et associatif). Très flexible.",
          explanation: [
            "Indexé : $arr = [1, 2, 3]. Accès $arr[0].",
            "Associatif : $user = [\"name\" => \"Marie\"]. Accès $user[\"name\"].",
            "Fonctions utiles : count(), array_map(), array_filter(), array_merge(), in_array().",
            "PHP 8.1 : enums pour les valeurs limitées.",
          ],
          example: {
            language: "php",
            code: `<?php
$nombres = [1, 2, 3, 4, 5];

// array_map : transforme chaque élément
$doubles = array_map(fn($n) => $n * 2, $nombres);
// [2, 4, 6, 8, 10]

// array_filter : garde ceux qui passent
$pairs = array_filter($nombres, fn($n) => $n % 2 === 0);
// [2, 4]

// Associatif
$user = [
    "name" => "Marie",
    "age" => 28,
    "hobbies" => ["dessin", "voyage"]
];

echo $user["name"];
print_r($user);  // debug
?>`,
          },
          quiz: {
            question: "Comment vérifier qu'une valeur existe dans un tableau ?",
            options: ["contains()", "in_array()", "exists()", "has()"],
            correctIndex: 1,
            explanation: "in_array($value, $array) retourne true/false. Pour les clés : array_key_exists() ou isset().",
          },
          writing: {
            prompt: "Créez un tableau $person avec name='Tom' et age=30, puis affichez le nom.",
            starter: `<?php

?>`,
            expectedKeywords: ["$person", "name", "Tom", "age", "30", "echo", "$person[\"name\"]"],
            solution: `<?php
$person = ["name" => "Tom", "age" => 30];
echo $person["name"];
?>`,
          },
          keyPoints: [
            "[] crée un tableau",
            "array_map / array_filter pour transformer",
            "in_array() pour vérifier la présence",
          ],
        },
        {
          id: "php-i-2",
          title: "Formulaires : $_GET et $_POST",
          intro: "PHP brille pour traiter les formulaires HTML.",
          explanation: [
            "$_GET = données dans l'URL (?nom=Marie). Visible, non-sécurisé.",
            "$_POST = données dans le corps de la requête. Pour les mots de passe, etc.",
            "TOUJOURS valider et échapper avec htmlspecialchars() pour éviter les attaques XSS.",
            "isset($_POST['x']) ou empty($_POST['x']) pour vérifier la présence.",
          ],
          example: {
            language: "php",
            code: `<?php
// Page contact.php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = htmlspecialchars($_POST["name"] ?? "");
    $email = filter_var($_POST["email"] ?? "", FILTER_VALIDATE_EMAIL);

    if (!$name || !$email) {
        echo "Champs invalides";
    } else {
        echo "Bonjour $name, votre email $email est valide.";
    }
}
?>
<form method="POST" action="">
    <input name="name" placeholder="Nom" required />
    <input name="email" type="email" required />
    <button type="submit">Envoyer</button>
</form>`,
          },
          quiz: {
            question: "Pourquoi utiliser htmlspecialchars() ?",
            options: [
              "Pour la performance",
              "Pour éviter les attaques XSS (injection de code HTML/JS)",
              "Pour convertir en majuscules",
              "Pour la traduction",
            ],
            correctIndex: 1,
            explanation: "htmlspecialchars convertit <, >, &, etc. en entités HTML, empêchant l'exécution de scripts injectés.",
          },
          writing: {
            prompt: "Récupérez $_POST['email'] dans une variable $email avec htmlspecialchars().",
            starter: `<?php

?>`,
            expectedKeywords: ["$email", "htmlspecialchars", "$_POST", "email"],
            solution: `<?php
$email = htmlspecialchars($_POST["email"] ?? "");
?>`,
          },
          keyPoints: [
            "$_GET (URL) vs $_POST (corps)",
            "TOUJOURS valider et échapper",
            "filter_var() pour valider email/url/int",
          ],
        },
        {
          id: "php-i-3",
          title: "Sessions et cookies",
          intro: "Gardez l'utilisateur connecté entre les pages avec les sessions PHP.",
          explanation: [
            "session_start() au tout début du fichier (avant tout HTML).",
            "$_SESSION = tableau global qui persiste entre les requêtes pour un même utilisateur.",
            "session_destroy() pour déconnecter. unset($_SESSION['x']) pour supprimer une clé.",
            "Cookies : setcookie('name', 'value', expire) — visible côté client.",
          ],
          example: {
            language: "php",
            code: `<?php
session_start();

// login.php
if ($_POST["password"] === "secret") {
    $_SESSION["user_id"] = 42;
    $_SESSION["user_name"] = "Marie";
    header("Location: dashboard.php");
    exit;
}

// dashboard.php
session_start();
if (!isset($_SESSION["user_id"])) {
    header("Location: login.php");
    exit;
}
echo "Bonjour " . $_SESSION["user_name"];

// logout.php
session_start();
session_destroy();
header("Location: /");
?>`,
          },
          quiz: {
            question: "Que doit-on appeler EN PREMIER avant d'utiliser $_SESSION ?",
            options: ["session_init()", "session_start()", "session_create()", "Rien"],
            correctIndex: 1,
            explanation: "session_start() doit être appelé avant TOUT output (même un espace !) pour activer la session.",
          },
          writing: {
            prompt: "Stockez $_SESSION['theme'] = 'dark' (n'oubliez pas session_start()).",
            starter: `<?php

?>`,
            expectedKeywords: ["session_start", "$_SESSION", "theme", "dark"],
            solution: `<?php
session_start();
$_SESSION["theme"] = "dark";
?>`,
          },
          keyPoints: [
            "session_start() en premier",
            "$_SESSION pour persistance",
            "session_destroy() pour terminer",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "POO, namespaces, base de données avec PDO.",
      steps: [
        {
          id: "php-a-1",
          title: "Classes et POO",
          intro: "PHP est un langage OO mature : classes, héritage, interfaces, traits.",
          explanation: [
            "class NomClasse { ... } avec __construct() comme constructeur.",
            "Propriétés peuvent être public, private ou protected.",
            "$this->prop pour accéder aux propriétés de l'instance.",
            "extends pour l'héritage, implements pour les interfaces.",
          ],
          example: {
            language: "php",
            code: `<?php
class User {
    private string $name;
    private string $email;

    public function __construct(string $name, string $email) {
        $this->name = $name;
        $this->email = $email;
    }

    public function getName(): string {
        return $this->name;
    }

    public function greet(): string {
        return "Bonjour {$this->name}";
    }
}

$user = new User("Marie", "marie@x.com");
echo $user->greet();        // "Bonjour Marie"
echo $user->getName();      // "Marie"
// echo $user->name;        // ❌ Erreur : private
?>`,
          },
          quiz: {
            question: "Quelle visibilité empêche l'accès depuis l'extérieur ET les classes filles ?",
            options: ["public", "private", "protected", "internal"],
            correctIndex: 1,
            explanation: "private = accessible uniquement dans la même classe. protected = +classes filles. public = partout.",
          },
          writing: {
            prompt: "Créez une classe `Counter` avec une propriété privée $count = 0 et une méthode publique increment().",
            starter: `<?php

?>`,
            expectedKeywords: ["class Counter", "private", "$count", "public function increment", "$this->count"],
            solution: `<?php
class Counter {
    private int $count = 0;

    public function increment(): void {
        $this->count++;
    }

    public function getValue(): int {
        return $this->count;
    }
}
?>`,
          },
          keyPoints: [
            "class + __construct",
            "public, private, protected",
            "$this->propriété",
          ],
        },
        {
          id: "php-a-2",
          title: "Namespaces et Composer",
          intro: "Namespaces organisent le code et évitent les conflits. Composer gère les dépendances.",
          explanation: [
            "namespace App\\Models; en tête de fichier déclare le namespace.",
            "use App\\Models\\User; pour importer une classe.",
            "Composer : composer require monolog/monolog ajoute une lib. autoload automatique.",
            "Conventions PSR-4 pour mapper namespaces → dossiers (App\\Models → src/Models/).",
          ],
          example: {
            language: "php",
            code: `<?php
// src/Models/User.php
namespace App\\Models;

class User {
    public function __construct(public string $name) {}
}

// public/index.php
require __DIR__ . "/../vendor/autoload.php";

use App\\Models\\User;

$user = new User("Marie");
echo $user->name;

// composer.json
// {
//   "autoload": {
//     "psr-4": { "App\\\\": "src/" }
//   }
// }`,
          },
          quiz: {
            question: "À quoi sert composer require monolog/monolog ?",
            options: [
              "Compiler le projet",
              "Installer la lib monolog et l'ajouter en dépendance",
              "Créer un namespace",
              "Lancer un test",
            ],
            correctIndex: 1,
            explanation: "Composer télécharge, installe la lib, et met à jour composer.json/composer.lock automatiquement.",
          },
          writing: {
            prompt: "Importez la classe App\\Services\\Logger avec use.",
            starter: `<?php

?>`,
            expectedKeywords: ["use", "App\\Services\\Logger"],
            solution: `<?php
use App\\Services\\Logger;
?>`,
          },
          keyPoints: [
            "namespace + use",
            "Composer = gestion de dépendances",
            "PSR-4 pour l'autoload",
          ],
        },
        {
          id: "php-a-3",
          title: "Base de données avec PDO",
          intro: "PDO est l'API moderne pour interagir avec une base de données en PHP. Sécurisée et portable.",
          explanation: [
            "new PDO($dsn, $user, $pass) pour se connecter.",
            "prepare() + execute() pour les requêtes paramétrées (évite les injections SQL).",
            "fetch() pour une ligne, fetchAll() pour toutes.",
            "Marche avec MySQL, PostgreSQL, SQLite, etc.",
          ],
          example: {
            language: "php",
            code: `<?php
$pdo = new PDO(
    "mysql:host=localhost;dbname=ma_db;charset=utf8mb4",
    "user",
    "password",
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

// SELECT sécurisé (paramétré)
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

// INSERT
$stmt = $pdo->prepare(
    "INSERT INTO users (name, email) VALUES (?, ?)"
);
$stmt->execute(["Marie", "marie@x.com"]);
$newId = $pdo->lastInsertId();
?>`,
          },
          quiz: {
            question: "Pourquoi utiliser prepare() + execute() au lieu de concaténer les valeurs dans la requête ?",
            options: [
              "Pour la performance",
              "Pour éviter les injections SQL",
              "Obligatoire en PHP 8",
              "Pour la lisibilité uniquement",
            ],
            correctIndex: 1,
            explanation: "Les requêtes préparées séparent SQL et données. Empêche complètement les injections SQL. CRUCIAL.",
          },
          writing: {
            prompt: "Préparez une requête SELECT email FROM users WHERE id = ? et exécutez-la avec $id.",
            starter: `<?php

?>`,
            expectedKeywords: ["prepare", "SELECT", "email", "users", "WHERE id", "?", "execute", "$id"],
            solution: `<?php
$stmt = $pdo->prepare("SELECT email FROM users WHERE id = ?");
$stmt->execute([$id]);
$email = $stmt->fetchColumn();
?>`,
          },
          keyPoints: [
            "PDO = API DB moderne",
            "prepare() + execute() OBLIGATOIRE",
            "fetch / fetchAll selon le besoin",
          ],
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════
   SQL — 3 niveaux × 3 étapes
   ════════════════════════════════════════════════════════════ */

const SQL_TUTORIAL: TutorialLanguage = {
  id: "sql",
  name: "SQL",
  icon: "💾",
  color: "#4169E1",
  gradient: "from-indigo-500 to-blue-700",
  description: "Le langage universel pour interroger les bases de données.",
  category: "backend",
  heroImage: "https://images.pexels.com/photos/1933900/pexels-photo-1933900.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200",
  heroImageCredit: "Photo de Rahul Pandit — Pexels",
  levels: [
    {
      id: "beginner",
      label: "Débutant",
      description: "SELECT, WHERE, ORDER BY.",
      steps: [
        {
          id: "sql-b-1",
          title: "SELECT et FROM",
          intro: "SQL (Structured Query Language) permet d'interroger une base de données relationnelle.",
          explanation: [
            "SELECT colonnes FROM table : récupère des données.",
            "SELECT * récupère toutes les colonnes (à éviter en production).",
            "SELECT DISTINCT élimine les doublons.",
            "Termine TOUJOURS par un ; (point-virgule).",
          ],
          example: {
            language: "sql",
            code: `-- Toutes les colonnes
SELECT * FROM users;

-- Certaines colonnes
SELECT name, email FROM users;

-- Sans doublons
SELECT DISTINCT country FROM users;

-- Avec alias (renommer la colonne)
SELECT name AS nom, email AS courriel FROM users;`,
          },
          quiz: {
            question: "Que retourne SELECT * FROM users ?",
            options: [
              "Le premier utilisateur",
              "Toutes les colonnes de tous les utilisateurs",
              "Le nombre d'utilisateurs",
              "Une erreur",
            ],
            correctIndex: 1,
            explanation: "* signifie 'toutes les colonnes'. Avec FROM users, on récupère tout. À éviter en prod (performance).",
          },
          writing: {
            prompt: "Sélectionnez les colonnes name et price de la table products.",
            starter: "",
            expectedKeywords: ["SELECT", "name", "price", "FROM", "products"],
            solution: `SELECT name, price FROM products;`,
          },
          keyPoints: [
            "SELECT colonnes FROM table",
            "* = toutes les colonnes",
            "; à la fin (souvent)",
          ],
        },
        {
          id: "sql-b-2",
          title: "WHERE : filtrer les résultats",
          intro: "WHERE filtre les lignes selon des conditions.",
          explanation: [
            "Opérateurs : =, !=, <, >, <=, >=, BETWEEN, LIKE, IN, IS NULL.",
            "Combinaisons : AND (et), OR (ou), NOT (non).",
            "LIKE 'M%' : commence par M. LIKE '%a' : finit par a. _ = un caractère.",
            "IN (a, b, c) : équivalent à = a OR = b OR = c.",
          ],
          example: {
            language: "sql",
            code: `-- Égalité
SELECT * FROM users WHERE age = 18;

-- Multiple conditions
SELECT * FROM users
WHERE age >= 18 AND country = 'FR';

-- LIKE (pattern)
SELECT * FROM users WHERE name LIKE 'M%';
-- Tous les utilisateurs dont le nom commence par M

-- IN (liste de valeurs)
SELECT * FROM products
WHERE category IN ('electronics', 'books', 'music');

-- BETWEEN (intervalle)
SELECT * FROM orders WHERE total BETWEEN 100 AND 500;

-- NULL
SELECT * FROM users WHERE email IS NULL;`,
          },
          quiz: {
            question: "Comment sélectionne-t-on les utilisateurs dont l'email N'EST PAS défini ?",
            options: [
              "WHERE email = NULL",
              "WHERE email = ''",
              "WHERE email IS NULL",
              "WHERE email != *",
            ],
            correctIndex: 2,
            explanation: "NULL est spécial. On utilise IS NULL et IS NOT NULL (= NULL ne fonctionne PAS).",
          },
          writing: {
            prompt: "Sélectionnez tous les products dont le price est supérieur à 100.",
            starter: "",
            expectedKeywords: ["SELECT", "FROM products", "WHERE", "price", ">", "100"],
            solution: `SELECT * FROM products WHERE price > 100;`,
          },
          keyPoints: [
            "WHERE filtre les lignes",
            "AND, OR, NOT pour combiner",
            "IS NULL pour les valeurs nulles",
          ],
        },
        {
          id: "sql-b-3",
          title: "ORDER BY et LIMIT",
          intro: "Triez et limitez les résultats pour de la pagination.",
          explanation: [
            "ORDER BY colonne ASC (croissant, défaut) ou DESC (décroissant).",
            "Trier sur plusieurs colonnes : ORDER BY date DESC, name ASC.",
            "LIMIT n récupère les n premières lignes. OFFSET n saute les n premières.",
            "Combinés : LIMIT 10 OFFSET 20 = page 3 (lignes 21-30).",
          ],
          example: {
            language: "sql",
            code: `-- Trier
SELECT * FROM users ORDER BY name ASC;
SELECT * FROM products ORDER BY price DESC;

-- Tri multiple
SELECT * FROM articles
ORDER BY published_at DESC, title ASC;

-- Limiter
SELECT * FROM users ORDER BY created_at DESC LIMIT 10;
-- Les 10 derniers inscrits

-- Pagination (page 2, 10 par page)
SELECT * FROM products
ORDER BY id
LIMIT 10 OFFSET 10;`,
          },
          quiz: {
            question: "Comment récupérer les 5 utilisateurs les plus récents (champ created_at) ?",
            options: [
              "SELECT * FROM users LIMIT 5",
              "SELECT * FROM users ORDER BY created_at DESC LIMIT 5",
              "SELECT TOP 5 FROM users",
              "SELECT FIRST 5 FROM users",
            ],
            correctIndex: 1,
            explanation: "ORDER BY created_at DESC trie du plus récent au plus ancien, LIMIT 5 garde les 5 premiers.",
          },
          writing: {
            prompt: "Sélectionnez les 3 products les moins chers (ORDER BY price ASC LIMIT 3).",
            starter: "",
            expectedKeywords: ["SELECT", "FROM products", "ORDER BY price", "ASC", "LIMIT 3"],
            solution: `SELECT * FROM products ORDER BY price ASC LIMIT 3;`,
          },
          keyPoints: [
            "ORDER BY col ASC/DESC",
            "LIMIT n pour réduire les résultats",
            "OFFSET pour la pagination",
          ],
        },
      ],
    },
    {
      id: "intermediate",
      label: "Intermédiaire",
      description: "JOIN, GROUP BY, agrégations.",
      steps: [
        {
          id: "sql-i-1",
          title: "JOIN : combiner des tables",
          intro: "JOIN permet de combiner les données de plusieurs tables liées.",
          explanation: [
            "INNER JOIN : seulement les lignes qui ont une correspondance dans les 2 tables.",
            "LEFT JOIN : toutes les lignes de la table de gauche + correspondances à droite (NULL sinon).",
            "RIGHT JOIN : l'inverse. FULL OUTER JOIN : les deux.",
            "Toujours préciser la condition de jointure avec ON.",
          ],
          example: {
            language: "sql",
            code: `-- Tables :
-- users (id, name)
-- orders (id, user_id, total)

-- INNER JOIN : users qui ont au moins une commande
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON orders.user_id = users.id;

-- LEFT JOIN : tous les users, même sans commande
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON orders.user_id = users.id;

-- Avec alias pour la lisibilité
SELECT u.name, o.total
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;`,
          },
          quiz: {
            question: "Quel JOIN retourne TOUS les éléments de la table de gauche, même sans correspondance ?",
            options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
            correctIndex: 1,
            explanation: "LEFT JOIN garde tous les éléments de gauche. Les colonnes de droite seront NULL si pas de correspondance.",
          },
          writing: {
            prompt: "Faites un INNER JOIN entre posts et users sur posts.author_id = users.id.",
            starter: "",
            expectedKeywords: ["SELECT", "FROM posts", "INNER JOIN users", "ON", "posts.author_id", "users.id"],
            solution: `SELECT posts.title, users.name
FROM posts
INNER JOIN users ON posts.author_id = users.id;`,
          },
          keyPoints: [
            "INNER = intersection",
            "LEFT/RIGHT = un côté complet",
            "ON définit la condition",
          ],
        },
        {
          id: "sql-i-2",
          title: "GROUP BY et agrégations",
          intro: "GROUP BY regroupe les lignes par valeur. Indispensable pour les statistiques.",
          explanation: [
            "Fonctions d'agrégation : COUNT(), SUM(), AVG(), MIN(), MAX().",
            "GROUP BY col regroupe les lignes ayant la même valeur de col.",
            "HAVING filtre les groupes (équivalent du WHERE mais après GROUP BY).",
            "Toujours mettre dans SELECT les colonnes du GROUP BY ou des agrégations.",
          ],
          example: {
            language: "sql",
            code: `-- Nombre d'utilisateurs par pays
SELECT country, COUNT(*) AS nb
FROM users
GROUP BY country;

-- Total des ventes par catégorie
SELECT category, SUM(price) AS total
FROM products
GROUP BY category
ORDER BY total DESC;

-- HAVING : filtre après agrégation
SELECT user_id, COUNT(*) AS nb_orders
FROM orders
GROUP BY user_id
HAVING COUNT(*) >= 3;
-- Utilisateurs avec 3 commandes ou plus

-- Moyenne, min, max
SELECT
  AVG(age) AS age_moyen,
  MIN(age) AS age_min,
  MAX(age) AS age_max
FROM users;`,
          },
          quiz: {
            question: "Quelle est la différence entre WHERE et HAVING ?",
            options: [
              "Aucune, équivalents",
              "WHERE filtre les lignes AVANT le GROUP BY, HAVING filtre les groupes APRÈS",
              "HAVING est plus rapide",
              "WHERE est obsolète",
            ],
            correctIndex: 1,
            explanation: "WHERE = avant le regroupement (sur les lignes). HAVING = après (sur les groupes). On peut utiliser les deux.",
          },
          writing: {
            prompt: "Comptez le nombre de products par category (GROUP BY category).",
            starter: "",
            expectedKeywords: ["SELECT", "category", "COUNT(*)", "FROM products", "GROUP BY category"],
            solution: `SELECT category, COUNT(*) AS nb
FROM products
GROUP BY category;`,
          },
          keyPoints: [
            "COUNT, SUM, AVG, MIN, MAX",
            "GROUP BY pour regrouper",
            "HAVING pour filtrer les groupes",
          ],
        },
        {
          id: "sql-i-3",
          title: "INSERT, UPDATE, DELETE",
          intro: "Les commandes pour modifier les données.",
          explanation: [
            "INSERT INTO table (cols) VALUES (vals) — ajoute une ligne.",
            "UPDATE table SET col = val WHERE ... — modifie. SANS WHERE = TOUTES les lignes !",
            "DELETE FROM table WHERE ... — supprime. SANS WHERE = TOUT !",
            "Toujours TESTER avec SELECT avant un UPDATE/DELETE.",
          ],
          example: {
            language: "sql",
            code: `-- INSERT
INSERT INTO users (name, email, age)
VALUES ('Marie', 'marie@x.com', 28);

-- INSERT multiple
INSERT INTO products (name, price) VALUES
  ('Stylo', 2),
  ('Cahier', 5),
  ('Livre', 15);

-- UPDATE (ATTENTION au WHERE !)
UPDATE users SET age = 29 WHERE id = 42;

-- UPDATE plusieurs colonnes
UPDATE users
SET name = 'Tom', updated_at = NOW()
WHERE id = 42;

-- DELETE (ATTENTION au WHERE !)
DELETE FROM users WHERE id = 42;`,
          },
          quiz: {
            question: "Que se passe-t-il si on fait UPDATE users SET age = 30 SANS WHERE ?",
            options: [
              "Erreur",
              "Rien ne se passe",
              "TOUS les utilisateurs auront age = 30 ❌",
              "Seul le premier est modifié",
            ],
            correctIndex: 2,
            explanation: "Sans WHERE, TOUTES les lignes sont modifiées. C'est l'erreur la plus dangereuse en SQL. Toujours vérifier avec SELECT d'abord !",
          },
          writing: {
            prompt: "Supprimez l'utilisateur avec id = 5.",
            starter: "",
            expectedKeywords: ["DELETE FROM users", "WHERE id", "= 5"],
            solution: `DELETE FROM users WHERE id = 5;`,
          },
          keyPoints: [
            "INSERT INTO ... VALUES",
            "UPDATE ... SET ... WHERE",
            "DELETE FROM ... WHERE",
            "JAMAIS d'UPDATE/DELETE sans WHERE !",
          ],
        },
      ],
    },
    {
      id: "advanced",
      label: "Avancé",
      description: "Sous-requêtes, index, transactions.",
      steps: [
        {
          id: "sql-a-1",
          title: "Sous-requêtes",
          intro: "Une sous-requête est une requête SQL imbriquée dans une autre.",
          explanation: [
            "Sous-requête scalaire : retourne UNE valeur (SELECT MAX(price) FROM products).",
            "Avec IN : SELECT * FROM users WHERE id IN (SELECT user_id FROM orders).",
            "EXISTS : vérifie l'existence (SELECT * FROM users WHERE EXISTS (...)).",
            "CTE (WITH) : sous-requête nommée, plus lisible que les sous-requêtes imbriquées.",
          ],
          example: {
            language: "sql",
            code: `-- Sous-requête scalaire
SELECT * FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- IN
SELECT name FROM users
WHERE id IN (
  SELECT user_id FROM orders WHERE total > 1000
);

-- EXISTS
SELECT * FROM users u
WHERE EXISTS (
  SELECT 1 FROM orders o WHERE o.user_id = u.id
);

-- CTE (Common Table Expression)
WITH top_users AS (
  SELECT user_id, SUM(total) AS total_spent
  FROM orders
  GROUP BY user_id
  ORDER BY total_spent DESC
  LIMIT 10
)
SELECT u.name, t.total_spent
FROM top_users t
JOIN users u ON u.id = t.user_id;`,
          },
          quiz: {
            question: "Qu'est-ce qu'une CTE (WITH) ?",
            options: [
              "Un type de colonne",
              "Une sous-requête nommée pour améliorer la lisibilité",
              "Un index spécial",
              "Une fonction d'agrégation",
            ],
            correctIndex: 1,
            explanation: "CTE = Common Table Expression. WITH name AS (...) puis on utilise name comme une table dans la requête principale.",
          },
          writing: {
            prompt: "Trouvez les products dont le price est supérieur au prix moyen (SELECT AVG(price) FROM products).",
            starter: "",
            expectedKeywords: ["SELECT", "FROM products", "WHERE price", ">", "SELECT AVG(price)"],
            solution: `SELECT * FROM products
WHERE price > (SELECT AVG(price) FROM products);`,
          },
          keyPoints: [
            "Sous-requête scalaire, IN, EXISTS",
            "CTE (WITH) pour la lisibilité",
            "Souvent remplaçables par des JOIN",
          ],
        },
        {
          id: "sql-a-2",
          title: "Index : optimiser les requêtes",
          intro: "Un INDEX accélère drastiquement les requêtes sur les grandes tables (de plusieurs secondes à quelques ms).",
          explanation: [
            "CREATE INDEX nom ON table(col) crée un index sur une colonne.",
            "Idéal sur les colonnes utilisées dans WHERE, JOIN, ORDER BY.",
            "Inconvénient : ralentit les INSERT/UPDATE/DELETE (l'index doit être maintenu).",
            "UNIQUE INDEX = comme PRIMARY KEY mais sans être la clé primaire.",
          ],
          example: {
            language: "sql",
            code: `-- Créer un index
CREATE INDEX idx_email ON users(email);

-- Index unique
CREATE UNIQUE INDEX idx_username
  ON users(username);

-- Index composite (plusieurs colonnes)
CREATE INDEX idx_country_age
  ON users(country, age);

-- Pour analyser une requête
EXPLAIN SELECT * FROM users WHERE email = 'marie@x.com';

-- Supprimer un index
DROP INDEX idx_email ON users;`,
          },
          quiz: {
            question: "Quel est l'inconvénient principal des index ?",
            options: [
              "Coûtent de l'argent",
              "Ralentissent les INSERT/UPDATE/DELETE",
              "Augmentent le risque d'erreurs",
              "Cachent les données",
            ],
            correctIndex: 1,
            explanation: "Chaque modification doit aussi mettre à jour l'index. Sur les colonnes très souvent modifiées, ça peut être un compromis.",
          },
          writing: {
            prompt: "Créez un index `idx_user_id` sur la colonne user_id de la table orders.",
            starter: "",
            expectedKeywords: ["CREATE INDEX", "idx_user_id", "ON orders", "(user_id)"],
            solution: `CREATE INDEX idx_user_id ON orders(user_id);`,
          },
          keyPoints: [
            "CREATE INDEX accélère les SELECT",
            "Ralentit les INSERT/UPDATE",
            "À mettre sur les cols dans WHERE/JOIN",
          ],
        },
        {
          id: "sql-a-3",
          title: "Transactions",
          intro: "Une transaction groupe plusieurs requêtes : tout réussit ou tout est annulé (atomicité).",
          explanation: [
            "BEGIN (ou START TRANSACTION) commence. COMMIT valide. ROLLBACK annule.",
            "ACID : Atomicité, Cohérence, Isolation, Durabilité.",
            "Exemple typique : transfert d'argent (débit + crédit doivent réussir ensemble).",
            "Toujours encapsuler dans try/catch côté application.",
          ],
          example: {
            language: "sql",
            code: `BEGIN;

UPDATE accounts SET balance = balance - 100
  WHERE id = 1;

UPDATE accounts SET balance = balance + 100
  WHERE id = 2;

-- Si tout va bien :
COMMIT;

-- Si erreur :
-- ROLLBACK;

-- En PHP avec PDO :
-- $pdo->beginTransaction();
-- try {
--   $pdo->exec("...");
--   $pdo->exec("...");
--   $pdo->commit();
-- } catch (Exception $e) {
--   $pdo->rollBack();
--   throw $e;
-- }`,
          },
          quiz: {
            question: "Que fait ROLLBACK ?",
            options: [
              "Sauvegarde les changements",
              "Annule tous les changements de la transaction",
              "Reprend la transaction",
              "Restaure la base entière",
            ],
            correctIndex: 1,
            explanation: "ROLLBACK annule TOUS les changements depuis le BEGIN. La BD revient à l'état pré-transaction.",
          },
          writing: {
            prompt: "Écrivez le squelette d'une transaction qui débite 50 du compte id=1 et crédite le compte id=2, puis COMMIT.",
            starter: "",
            expectedKeywords: ["BEGIN", "UPDATE accounts", "balance - 50", "balance + 50", "id = 1", "id = 2", "COMMIT"],
            solution: `BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 1;
UPDATE accounts SET balance = balance + 50 WHERE id = 2;
COMMIT;`,
          },
          keyPoints: [
            "BEGIN ... COMMIT / ROLLBACK",
            "Atomicité : tout ou rien",
            "Indispensable pour les opérations critiques",
          ],
        },
      ],
    },
  ],
};

export const MORE_TUTORIALS: TutorialLanguage[] = [
  PYTHON_TUTORIAL,
  TS_TUTORIAL,
  REACT_TUTORIAL,
  PHP_TUTORIAL,
  SQL_TUTORIAL,
];
