export type DevelopmentFeature = {
  id: string;
  category: "performance" | "security" | "quality" | "delivery" | "architecture";
  title: string;
  short: string;
  description: string;
  icon: string;
  level: "Essentiel" | "Avance" | "Premium";
  metrics: string[];
  deliverables: string[];
};

export const DEVELOPMENT_FEATURES: DevelopmentFeature[] = [
  {
    id: "performance",
    category: "performance",
    title: "Performance Web",
    short: "Pages rapides, fluides et optimisees Core Web Vitals.",
    description:
      "Nous optimisons chaque site pour un chargement rapide, une navigation fluide et une excellente experience utilisateur sur mobile comme desktop.",
    icon: "⚡",
    level: "Premium",
    metrics: ["Lighthouse 95+", "LCP < 2.5s", "CLS < 0.1", "Images WebP/AVIF"],
    deliverables: ["Optimisation images", "Lazy loading", "Code splitting", "Cache strategy", "Audit Lighthouse"],
  },
  {
    id: "security",
    category: "security",
    title: "Securite applicative",
    short: "Protection contre les failles courantes et donnees sensibles.",
    description:
      "Authentification robuste, validation des entrees, protections XSS/CSRF, secrets securises et bonnes pratiques OWASP.",
    icon: "🛡️",
    level: "Premium",
    metrics: ["OWASP checklist", "HTTPS partout", "Secrets hors code", "Validation serveur"],
    deliverables: ["Headers securite", "Rate limiting", "Hash passwords", "RBAC roles", "Audit dependances"],
  },
  {
    id: "responsive",
    category: "quality",
    title: "Responsive design",
    short: "Mobile-first, tablette et desktop sans rupture.",
    description:
      "Chaque interface est pensee d'abord pour mobile, puis adaptee aux ecrans plus larges avec une hierarchie claire.",
    icon: "📱",
    level: "Essentiel",
    metrics: ["Mobile-first", "Breakpoints propres", "Touch targets 44px", "Tests devices"],
    deliverables: ["Maquettes mobile", "Navigation tactile", "Grilles fluides", "Images adaptatives"],
  },
  {
    id: "accessibility",
    category: "quality",
    title: "Accessibilite WCAG",
    short: "Sites utilisables au clavier et compatibles lecteurs d'ecran.",
    description:
      "Nous integrons les bonnes pratiques d'accessibilite des le depart : contrastes, labels, focus visibles et structure semantique.",
    icon: "♿",
    level: "Avance",
    metrics: ["WCAG AA", "Contraste 4.5:1", "Navigation clavier", "ARIA utile"],
    deliverables: ["Audit a11y", "Labels formulaires", "Focus states", "Alt images", "HTML semantique"],
  },
  {
    id: "seo",
    category: "delivery",
    title: "SEO technique",
    short: "Base solide pour etre compris par Google.",
    description:
      "Structure HTML propre, meta tags, Open Graph, sitemap, donnees structurees et performance sont integres dans la livraison.",
    icon: "🔎",
    level: "Avance",
    metrics: ["Meta complete", "Sitemap XML", "Schema.org", "URLs propres"],
    deliverables: ["Title/description", "Open Graph", "robots.txt", "JSON-LD", "Redirections 301"],
  },
  {
    id: "testing",
    category: "quality",
    title: "Tests et validation",
    short: "Moins de bugs, plus de confiance avant mise en ligne.",
    description:
      "Nous testons les parties critiques : composants UI, formulaires, API, parcours utilisateur et compatibilite navigateurs.",
    icon: "✅",
    level: "Avance",
    metrics: ["Unit tests", "E2E flows", "Cross-browser", "Regression checks"],
    deliverables: ["Tests composants", "Tests API", "Tests formulaires", "Checklist QA", "Rapport anomalies"],
  },
  {
    id: "api",
    category: "architecture",
    title: "API propre et documentee",
    short: "Endpoints clairs, erreurs lisibles et contrats stables.",
    description:
      "Les APIs sont structurees avec des conventions coherentes, une validation stricte et une documentation utilisable par toute equipe.",
    icon: "🔌",
    level: "Premium",
    metrics: ["REST/GraphQL", "OpenAPI", "Validation Zod", "Versioning"],
    deliverables: ["Documentation API", "Codes erreurs", "Webhooks", "Pagination", "Auth tokens"],
  },
  {
    id: "database",
    category: "architecture",
    title: "Base de donnees fiable",
    short: "Schema clair, migrations et donnees protegees.",
    description:
      "Nous modelisons vos donnees pour garantir coherence, rapidite, sauvegardes et evolution future du produit.",
    icon: "💾",
    level: "Premium",
    metrics: ["Migrations", "Index", "Backups", "Contraintes"],
    deliverables: ["Schema DB", "Relations", "Seed data", "Plan backups", "Optimisation requetes"],
  },
  {
    id: "cicd",
    category: "delivery",
    title: "CI/CD et deploiement",
    short: "Livraisons automatisees, rollback rapide, moins de stress.",
    description:
      "Pipeline de build, tests automatiques, previews par branche, deploiement production et strategie de rollback.",
    icon: "🚀",
    level: "Premium",
    metrics: ["Preview deploys", "Build auto", "Rollback", "Zero-downtime"],
    deliverables: ["GitHub Actions", "Environnements", "Variables secretes", "Pipeline release", "Monitoring deploy"],
  },
  {
    id: "monitoring",
    category: "delivery",
    title: "Monitoring et observabilite",
    short: "Voir les erreurs avant que vos clients ne les signalent.",
    description:
      "Logs, erreurs front/back, uptime, performances et alertes permettent de maintenir un produit stable dans le temps.",
    icon: "📡",
    level: "Premium",
    metrics: ["Uptime 99.9%", "Sentry", "Logs", "Alertes"],
    deliverables: ["Error tracking", "Uptime checks", "Dashboards", "Alertes email", "Rapport mensuel"],
  },
  {
    id: "documentation",
    category: "quality",
    title: "Documentation claire",
    short: "Votre projet reste comprehensible et transmissible.",
    description:
      "Nous documentons l'installation, les scripts, l'architecture, les decisions techniques et les procedures importantes.",
    icon: "📚",
    level: "Essentiel",
    metrics: ["README", "Architecture", "Scripts", "Runbook"],
    deliverables: ["Guide installation", "Guide admin", "Schema technique", "Conventions code", "Procedures maintenance"],
  },
  {
    id: "scalability",
    category: "architecture",
    title: "Scalabilite",
    short: "Une base technique prete a grandir avec vos utilisateurs.",
    description:
      "Architecture modulaire, cache, files d'attente, separation des responsabilites et choix cloud adaptes a la croissance.",
    icon: "📈",
    level: "Premium",
    metrics: ["Cache", "Queues", "CDN", "Horizontal scale"],
    deliverables: ["Architecture modulaire", "Cache layer", "Jobs async", "CDN", "Plan de croissance"],
  },
];

export const DEVELOPMENT_CATEGORIES = [
  { id: "all", label: "Toutes", icon: "✦" },
  { id: "performance", label: "Performance", icon: "⚡" },
  { id: "security", label: "Securite", icon: "🛡️" },
  { id: "quality", label: "Qualite", icon: "✅" },
  { id: "architecture", label: "Architecture", icon: "🏗️" },
  { id: "delivery", label: "Livraison", icon: "🚀" },
] as const;