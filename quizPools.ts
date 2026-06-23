export type ExpertisePillar = {
  id: string;
  title: string;
  icon: string;
  summary: string;
  owner: string;
  includes: string[];
  qualityChecks: string[];
  metric: string;
};

export type ExpertiseWorkflowStep = {
  step: string;
  title: string;
  description: string;
};

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: "strategy",
    title: "Strategie produit",
    icon: "🧭",
    summary: "Cadrer le besoin, definir la cible, prioriser les fonctionnalites et choisir la bonne stack.",
    owner: "Product lead + architecte technique",
    metric: "Brief valide en 48h",
    includes: ["Audit du besoin", "User stories", "Roadmap MVP", "Choix stack", "Risques techniques"],
    qualityChecks: ["Objectif mesurable", "Parcours utilisateur clair", "Budget coherent", "Scope realiste"],
  },
  {
    id: "uxui",
    title: "UX/UI design",
    icon: "🎨",
    summary: "Concevoir des interfaces lisibles, modernes, accessibles et pensees pour convertir.",
    owner: "Lead designer + front-end lead",
    metric: "2 pistes design livrees",
    includes: ["Wireframes", "Moodboard", "Design system", "Prototype", "Version mobile"],
    qualityChecks: ["Contraste WCAG", "Hierarchy visuelle", "CTA visibles", "Navigation simple"],
  },
  {
    id: "frontend",
    title: "Front-end moderne",
    icon: "⚛️",
    summary: "Developper une interface rapide, responsive, maintenable et agreable a utiliser.",
    owner: "Lead front-end",
    metric: "Lighthouse 95+",
    includes: ["React/Vite", "Tailwind", "Animations", "Components", "Responsive"],
    qualityChecks: ["Core Web Vitals", "A11y clavier", "Mobile-first", "Code reusable"],
  },
  {
    id: "backend",
    title: "Back-end & API",
    icon: "🔌",
    summary: "Creer une logique serveur robuste : API, auth, permissions, donnees et integrations.",
    owner: "Lead back-end",
    metric: "API documentee",
    includes: ["REST/GraphQL", "Auth", "RBAC", "Webhooks", "Validation"],
    qualityChecks: ["OWASP", "Tests endpoints", "Codes erreurs", "Rate limiting"],
  },
  {
    id: "data",
    title: "Data & base de donnees",
    icon: "💾",
    summary: "Modeliser les donnees proprement pour garder fiabilite, vitesse et evolutivite.",
    owner: "Data engineer",
    metric: "Index critiques poses",
    includes: ["Schema", "Migrations", "Relations", "Backups", "Requetes"],
    qualityChecks: ["Contraintes", "Index", "Plan requete", "Sauvegarde testee"],
  },
  {
    id: "devops",
    title: "DevOps & livraison",
    icon: "🚀",
    summary: "Mettre en ligne avec CI/CD, monitoring, rollback et environnements propres.",
    owner: "DevOps engineer",
    metric: "Deploy preview par branche",
    includes: ["CI/CD", "Docker", "Cloud", "Monitoring", "Rollback"],
    qualityChecks: ["Secrets proteges", "Build stable", "Logs", "Uptime checks"],
  },
];

export const EXPERTISE_WORKFLOW: ExpertiseWorkflowStep[] = [
  {
    step: "01",
    title: "Comprendre",
    description: "On clarifie l'objectif, la cible, les contraintes, les priorites et la valeur metier attendue.",
  },
  {
    step: "02",
    title: "Concevoir",
    description: "On produit l'architecture, les wireframes, le design system et les decisions techniques.",
  },
  {
    step: "03",
    title: "Developper",
    description: "On code en composants, API, base de donnees, tests et integration continue.",
  },
  {
    step: "04",
    title: "Valider",
    description: "On teste performance, accessibilite, securite, responsive et parcours utilisateur.",
  },
  {
    step: "05",
    title: "Livrer",
    description: "On met en production avec monitoring, documentation, formation et support post-lancement.",
  },
];

export const EXPERTISE_GUARANTEES = [
  "Un seul interlocuteur projet, plusieurs experts en coulisses",
  "Code source propre, lisible et transferable",
  "Documentation de livraison incluse",
  "Revue qualite avant chaque mise en production",
  "Support post-livraison pour corriger et ajuster",
];

export const EXPERTISE_METRICS = [
  { value: "22+", label: "Technologies" },
  { value: "6", label: "Pôles experts" },
  { value: "95+", label: "Objectif perf" },
  { value: "24/7", label: "Monitoring" },
];