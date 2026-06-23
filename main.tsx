export type ServiceStep = {
  number: string;
  title: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type ServiceExample = {
  name: string;
  description: string;
  emoji: string;
  url?: string;        // fake personal-style URL displayed as visual
  owner?: string;      // person who owns the site
  type?: string;       // type of personal site
};

export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  features: string[];
  icon: string;
  gradient: string;

  // Enriched data for "En savoir plus" modal
  startingPrice: number;
  currency: string;
  deliveryTime: string;
  ideal: string; // "Ideal for..."

  deliverables: string[];
  technologies: string[];
  process: ServiceStep[];
  examples: ServiceExample[];
  faq: FAQItem[];
  guarantees: string[];
  stats: { label: string; value: string }[];
};

export const SERVICES: Service[] = [
  {
    id: "landing",
    title: "Sites vitrine & Landing pages",
    shortTitle: "Site vitrine",
    description:
      "Des pages élégantes qui convertissent. Design moderne, animations fluides, optimisées SEO.",
    longDescription:
      "Votre site vitrine est votre carte de visite digitale 24/7. Nous créons des sites élégants, rapides et persuasifs qui transforment vos visiteurs en clients. Design 100% sur-mesure, optimisation SEO native, et performances dignes des plus grandes marques.",
    features: ["Design sur mesure", "100% responsive", "SEO optimisé", "Livraison 7 jours"],
    icon: "M3 4a1 1 0 011-1h16a1 1 0 011 1v3H3V4zm0 5h18v11a1 1 0 01-1 1H4a1 1 0 01-1-1V9zm4 3h4v4H7v-4z",
    gradient: "from-cyan-500 to-blue-600",

    startingPrice: 690,
    currency: "€",
    deliveryTime: "7 à 14 jours",
    ideal: "Indépendants, PME, restaurants, artisans, professions libérales",

    deliverables: [
      "Maquettes Figma haute fidélité (2 propositions)",
      "Jusqu'à 5 pages personnalisées",
      "Design responsive (mobile, tablette, desktop)",
      "Animations CSS modernes et fluides",
      "Formulaire de contact sécurisé (anti-spam)",
      "Optimisation SEO on-page complète",
      "Sitemap XML et robots.txt",
      "Intégration Google Analytics 4",
      "Code source fourni (HTML/CSS/JS propre)",
      "Hébergement et nom de domaine 1 an offerts",
      "Certificat SSL HTTPS gratuit",
      "Formation à l'utilisation (1h en visio)",
    ],
    technologies: ["HTML5", "CSS3 / Tailwind", "JavaScript ES2024", "Astro / Next.js", "Vercel", "Cloudflare"],
    process: [
      { number: "01", title: "Brief & cadrage", description: "Appel découverte de 30 min pour comprendre vos objectifs, votre cible et votre univers." },
      { number: "02", title: "Maquettes Figma", description: "2 propositions de design haute fidélité sous 3 jours, avec itérations jusqu'à validation." },
      { number: "03", title: "Développement", description: "Code propre, performant, accessible. Vous suivez l'avancement sur un site de preview privé." },
      { number: "04", title: "Tests & SEO", description: "Tests multi-navigateurs, score Lighthouse 95+, optimisation des balises meta et Open Graph." },
      { number: "05", title: "Mise en ligne", description: "Déploiement sur votre nom de domaine, formation et remise des accès. Support 30 jours offert." },
    ],
    examples: [
      {
        name: "Portfolio de Léa",
        owner: "Léa Marchand",
        type: "Portfolio designer",
        description: "Mon portfolio de UI/UX designer freelance avec galerie de projets, à propos et formulaire de contact animé.",
        emoji: "🎨",
        url: "lea-design.fr",
      },
      {
        name: "Carnet de voyage",
        owner: "Thomas R.",
        type: "Blog perso",
        description: "Blog de voyage avec carte interactive du monde, galerie photo et articles datés par destination.",
        emoji: "✈️",
        url: "thomas-around-the-world.com",
      },
      {
        name: "CV en ligne — Sarah",
        owner: "Sarah Chen",
        type: "CV interactif",
        description: "CV en ligne moderne, timeline d'expériences, compétences animées et téléchargement PDF.",
        emoji: "📄",
        url: "sarah.dev",
      },
    ],
    faq: [
      { question: "Combien de pages sont incluses ?", answer: "L'offre Starter inclut jusqu'à 5 pages (Accueil, À propos, Services, Galerie, Contact). Pages supplémentaires à 90€/page." },
      { question: "Le nom de domaine est-il compris ?", answer: "Oui, nous offrons le .com, .fr, .be ou .ch pour la première année (valeur ~15€)." },
      { question: "Puis-je modifier le contenu après livraison ?", answer: "Oui ! En option, nous ajoutons un mini-CMS (+150€) pour modifier textes et images vous-même." },
      { question: "Mon site sera-t-il bien référencé sur Google ?", answer: "Nous optimisons toutes les balises SEO essentielles. Le référencement long-terme dépend de votre contenu et activité." },
    ],
    guarantees: [
      "Satisfait ou remboursé sous 14 jours",
      "Code source toujours fourni (pas de prison numérique)",
      "Performance Lighthouse 95+ garantie",
      "Support email 30 jours offert",
    ],
    stats: [
      { label: "Sites livrés", value: "120+" },
      { label: "Lighthouse moyen", value: "97/100" },
      { label: "Délai moyen", value: "9 jours" },
    ],
  },

  {
    id: "ecommerce",
    title: "Boutiques e-commerce",
    shortTitle: "E-commerce",
    description:
      "Plateformes complètes avec paiement sécurisé, gestion de stock, panier intelligent et tableau de bord.",
    longDescription:
      "Une boutique en ligne professionnelle, prête à vendre dès la livraison. Paiement sécurisé (Stripe, PayPal, Apple Pay), gestion d'inventaire en temps réel, panier abandonné, codes promo, et tableau de bord complet pour piloter votre activité.",
    features: ["Stripe / PayPal", "Multi-devises", "Dashboard admin", "Application mobile"],
    icon: "M3 3h2l2.5 12.5a2 2 0 002 1.5h7a2 2 0 002-1.5L20 6H6m3 15a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
    gradient: "from-violet-500 to-fuchsia-600",

    startingPrice: 2490,
    currency: "€",
    deliveryTime: "4 à 8 semaines",
    ideal: "Marques, créateurs, boutiques physiques voulant se digitaliser, dropshippers",

    deliverables: [
      "Catalogue produits illimité",
      "Variantes (taille, couleur, matériau)",
      "Paiement Stripe + PayPal + Apple/Google Pay",
      "Gestion automatique des stocks",
      "Codes promo et programmes fidélité",
      "Récupération de panier abandonné (email auto)",
      "Multi-devises et multi-langues",
      "Calcul de TVA international (UE, US, CH...)",
      "Étiquettes d'expédition (Colissimo, Mondial Relay)",
      "Dashboard admin avec analytics",
      "App mobile PWA (installable)",
      "Intégrations comptables (Sage, Pennylane)",
    ],
    technologies: ["Next.js / Remix", "Shopify / Medusa", "Stripe", "PostgreSQL", "Algolia search", "SendGrid"],
    process: [
      { number: "01", title: "Audit business", description: "Analyse de votre catalogue, vos canaux de vente, votre logistique et votre concurrence." },
      { number: "02", title: "UX & wireframes", description: "Parcours d'achat optimisé pour la conversion, basé sur l'analyse de 50+ sites best-in-class." },
      { number: "03", title: "Design & branding", description: "Identité visuelle de la boutique, design des fiches produit, panier et tunnel de paiement." },
      { number: "04", title: "Développement", description: "Intégration des paiements, du catalogue, du back-office, et tests de charge." },
      { number: "05", title: "Migration produits", description: "Import de votre catalogue depuis Excel, Shopify, WooCommerce ou autre." },
      { number: "06", title: "Lancement", description: "Tests utilisateurs, formation à l'admin, plan marketing de lancement offert." },
    ],
    examples: [
      {
        name: "Bijoux d'Émilie",
        owner: "Émilie Vasseur",
        type: "Mini-shop d'artisan",
        description: "Boutique en ligne d'une créatrice de bijoux faits main : 40 pièces uniques, paiement Stripe et suivi de commande.",
        emoji: "💍",
        url: "bijoux-emilie.fr",
      },
      {
        name: "Photo prints — Karim",
        owner: "Karim Benali",
        type: "Vente d'œuvres",
        description: "Photographe vendant ses tirages numérotés en édition limitée, avec preview en grand format.",
        emoji: "📸",
        url: "karim-prints.com",
      },
      {
        name: "Mon livre — Inès Roux",
        owner: "Inès Roux",
        type: "Vente de livre",
        description: "Site d'auteure indépendante pour vendre son roman en version papier et e-book, avec chapitres en preview.",
        emoji: "📚",
        url: "ines-roman.fr",
      },
    ],
    faq: [
      { question: "Quels frais de transaction ?", answer: "Stripe prend 1.4% + 0.25€ par transaction (cartes EU). Nous ne prélevons aucune commission." },
      { question: "Combien de produits puis-je vendre ?", answer: "Illimité dès l'offre de base. Aucune limite de catalogue, de stockage ou de bande passante." },
      { question: "Puis-je vendre à l'international ?", answer: "Oui ! Multi-devises, multi-langues, calcul TVA UE/US/UK, et intégration des transporteurs internationaux." },
      { question: "Comment fonctionnent les paniers abandonnés ?", answer: "Email automatique envoyé 1h, 24h et 72h après l'abandon. Récupération moyenne de 12-15% des paniers." },
    ],
    guarantees: [
      "Conformité RGPD et accessibilité WCAG 2.1",
      "Tests de sécurité OWASP",
      "Tunnel de paiement certifié PCI-DSS",
      "Sauvegardes quotidiennes pendant 90 jours",
      "Support prioritaire 60 jours offert",
    ],
    stats: [
      { label: "Boutiques actives", value: "35+" },
      { label: "Taux conversion moy.", value: "3.8%" },
      { label: "CA généré (cumul)", value: "12M€+" },
    ],
  },

  {
    id: "webapp",
    title: "Applications web sur mesure",
    shortTitle: "Web app",
    description:
      "SaaS, plateformes métier, dashboards interactifs. Architecture scalable, sécurité et performance.",
    longDescription:
      "De l'idée au SaaS rentable. Nous concevons et développons des applications web complexes : plateformes B2B, outils métier internes, dashboards data, marketplaces. Architecture cloud-native, sécurité enterprise, scaling automatique.",
    features: ["Architecture cloud", "API REST/GraphQL", "Authentification", "Temps réel"],
    icon: "M9 17v-6h13M9 5h13M3 8l3-3m0 0l3 3m-3-3v14",
    gradient: "from-fuchsia-500 to-pink-600",

    startingPrice: 8900,
    currency: "€",
    deliveryTime: "2 à 6 mois",
    ideal: "Startups, scale-ups, entreprises avec besoin métier spécifique",

    deliverables: [
      "Architecture cloud scalable (AWS/GCP/Vercel)",
      "API REST ou GraphQL documentée (OpenAPI/Swagger)",
      "Authentification (email/SSO/OAuth Google, Microsoft)",
      "Gestion de rôles et permissions fine (RBAC)",
      "Dashboard admin complet",
      "Notifications temps réel (WebSocket)",
      "Intégration Stripe Billing (abonnements)",
      "Multi-tenant ou single-tenant",
      "Webhooks et intégrations tierces (Zapier, Make)",
      "Tests automatisés (unit + e2e Playwright)",
      "Monitoring (Sentry, Datadog)",
      "Documentation technique complète",
    ],
    technologies: ["React / Next.js", "TypeScript", "Node.js / NestJS", "PostgreSQL / Prisma", "Redis", "Docker", "AWS / GCP"],
    process: [
      { number: "01", title: "Discovery", description: "Atelier de 2 jours pour définir le périmètre fonctionnel, les user-stories et le MVP." },
      { number: "02", title: "Architecture", description: "Schéma technique, choix de la stack, modélisation de la base de données, sécurité." },
      { number: "03", title: "Design system", description: "Composants UI réutilisables, charte graphique de l'app, accessibilité." },
      { number: "04", title: "Sprints agiles", description: "Développement par sprints de 2 semaines. Démo et livraison continue sur staging." },
      { number: "05", title: "Tests & sécurité", description: "Pentest, audit OWASP, tests de charge, optimisations performance." },
      { number: "06", title: "Production", description: "Déploiement, monitoring 24/7, formation équipes, documentation." },
    ],
    examples: [
      {
        name: "Mon budget — Antoine",
        owner: "Antoine V.",
        type: "App personnelle de finances",
        description: "Application web perso pour suivre mes dépenses du quotidien, graphiques mensuels et catégories.",
        emoji: "💰",
        url: "mon-budget.app",
      },
      {
        name: "Habits Tracker",
        owner: "Sophie Martinez",
        type: "Suivi d'habitudes",
        description: "App de suivi d'habitudes quotidiennes (sport, lecture, méditation) avec streak et statistiques.",
        emoji: "🎯",
        url: "habits.sophie-m.fr",
      },
      {
        name: "Recettes de famille",
        owner: "Marc Lefebvre",
        type: "Carnet de recettes privé",
        description: "Plateforme privée partagée en famille pour conserver les recettes de grand-mère, recherche et photos.",
        emoji: "👨‍🍳",
        url: "recettes-famille.com",
      },
    ],
    faq: [
      { question: "Quel est le coût mensuel de l'hébergement ?", answer: "De 50€ à 500€/mois selon votre charge. Nous optimisons pour minimiser les coûts cloud." },
      { question: "Puis-je faire évoluer l'app après livraison ?", answer: "Bien sûr. Code source documenté, contrats de maintenance, ou reprise par votre équipe." },
      { question: "Comment garantissez-vous la sécurité ?", answer: "Conformité OWASP Top 10, pentest avant mise en prod, audits réguliers, chiffrement des données sensibles." },
      { question: "Quelle scalabilité ?", answer: "Architecture conçue pour scaler horizontalement : de 100 à 100 000 utilisateurs sans réécriture." },
    ],
    guarantees: [
      "Code source et propriété intellectuelle 100% à vous",
      "Tests automatisés (coverage 80%+)",
      "Documentation technique complète",
      "Audit de sécurité indépendant inclus",
      "Garantie 6 mois sur le code livré",
    ],
    stats: [
      { label: "Apps en production", value: "18" },
      { label: "Uptime moyen", value: "99.95%" },
      { label: "Users cumulés", value: "850k+" },
    ],
  },

  {
    id: "mobile",
    title: "Applications mobiles",
    shortTitle: "App mobile",
    description:
      "Apps iOS & Android performantes en React Native ou Flutter. Une seule base, deux stores.",
    longDescription:
      "Une seule équipe, une seule base de code, deux applications natives sur l'App Store et le Play Store. Performance native, design adapté à chaque plateforme, notifications push, mode hors-ligne, et publication gérée de bout en bout.",
    features: ["iOS & Android", "Push notifications", "Offline mode", "App Store ready"],
    icon: "M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
    gradient: "from-emerald-500 to-cyan-600",

    startingPrice: 6900,
    currency: "€",
    deliveryTime: "8 à 16 semaines",
    ideal: "Marques avec audience mobile, services à la demande, communautés",

    deliverables: [
      "Application iOS native (App Store)",
      "Application Android native (Play Store)",
      "Notifications push (Firebase Cloud Messaging)",
      "Authentification email + Apple/Google Sign-In",
      "Mode hors-ligne avec synchronisation",
      "Géolocalisation et cartes (Mapbox/Google Maps)",
      "Caméra, photos et upload",
      "Paiement in-app (Stripe ou stores)",
      "Deep linking et partage social",
      "Analytics (Firebase, Amplitude)",
      "Inscription aux deux stores incluse",
      "Compte App Store Connect & Google Play assistance",
    ],
    technologies: ["React Native / Expo", "Flutter / Dart", "Swift (iOS natif)", "Kotlin (Android natif)", "Firebase", "OneSignal"],
    process: [
      { number: "01", title: "UX mobile", description: "Wireframes mobile-first selon les guidelines Apple HIG et Material Design 3." },
      { number: "02", title: "Prototype", description: "Prototype interactif Figma testable sur votre téléphone." },
      { number: "03", title: "Développement", description: "Sprints de 2 semaines, builds TestFlight (iOS) et APK (Android) régulières." },
      { number: "04", title: "Beta testing", description: "Programme TestFlight avec 50 testeurs, retours et corrections." },
      { number: "05", title: "Publication", description: "Soumission Apple/Google, gestion des refus, captures d'écran ASO." },
      { number: "06", title: "Croissance", description: "Suivi des analytics, A/B testing, mises à jour bi-mensuelles." },
    ],
    examples: [
      {
        name: "Run Diary",
        owner: "Julien M.",
        type: "App perso course à pied",
        description: "App perso de suivi de mes courses : GPS, allure, dénivelé, et carnet de bord motivant.",
        emoji: "🏃",
        url: "run-diary.app",
      },
      {
        name: "Mon herbier",
        owner: "Pierre V.",
        type: "Collection personnelle",
        description: "App pour photographier et identifier les plantes que je croise en randonnée, géolocalisées sur carte.",
        emoji: "🌿",
        url: "mon-herbier.app",
      },
      {
        name: "Bébé Journal",
        owner: "Marie & Paul",
        type: "Journal familial",
        description: "Notre journal photo quotidien de bébé, partagé avec la famille avec notifications et albums.",
        emoji: "👶",
        url: "bebe-journal.app",
      },
    ],
    faq: [
      { question: "iOS et Android sont-ils livrés en même temps ?", answer: "Oui, grâce à React Native ou Flutter, les deux apps sont développées simultanément avec ~90% de code partagé." },
      { question: "Combien coûte la publication sur les stores ?", answer: "Apple Developer = 99$/an, Google Play = 25$ une fois. Frais à votre charge mais nous gérons l'inscription." },
      { question: "Combien de temps pour être approuvé ?", answer: "Apple : 24-48h en général. Google : quelques heures. Nous optimisons pour passer du premier coup." },
      { question: "Puis-je envoyer des notifications après livraison ?", answer: "Oui ! Console d'administration incluse pour cibler vos utilisateurs et envoyer des notifications." },
    ],
    guarantees: [
      "Validation App Store & Play Store garantie",
      "Mises à jour iOS/Android 1 an offertes",
      "Conformité RGPD et stores",
      "Code source TypeScript propre et documenté",
    ],
    stats: [
      { label: "Apps publiées", value: "24" },
      { label: "Téléchargements", value: "320k+" },
      { label: "Note moyenne", value: "★ 4.7" },
    ],
  },

  {
    id: "redesign",
    title: "Refonte & Modernisation",
    shortTitle: "Refonte",
    description:
      "Donnez une seconde vie à votre site. Audit complet, nouveau design, performances boostées.",
    longDescription:
      "Votre site actuel est lent, daté, peu mobile-friendly ou ne convertit plus ? Nous réalisons un audit 360°, repensons l'expérience utilisateur et reconstruisons votre site avec les technologies modernes — sans perdre votre référencement Google.",
    features: ["Audit UX/UI", "Migration sans downtime", "+200% performance", "SEO préservé"],
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    gradient: "from-amber-500 to-orange-600",

    startingPrice: 1490,
    currency: "€",
    deliveryTime: "3 à 6 semaines",
    ideal: "Sites > 3 ans, sites WordPress lents, sites non responsive, sites avec mauvais SEO",

    deliverables: [
      "Audit technique complet (PDF 30+ pages)",
      "Audit UX/UI avec heatmap et recommandations",
      "Audit SEO (positionnement, backlinks, on-page)",
      "Refonte graphique complète (nouvelle charte)",
      "Migration sans interruption de service",
      "Redirections 301 (préservation du SEO)",
      "Optimisation Core Web Vitals",
      "Compression d'images automatique",
      "Migration vers hébergement haute perf",
      "Backup complet de l'ancien site",
      "Plan de communication du changement",
      "Formation équipe (2h) à la nouvelle interface",
    ],
    technologies: ["Astro / Next.js", "Tailwind CSS", "Cloudflare CDN", "Image optimization", "SEMrush", "Ahrefs"],
    process: [
      { number: "01", title: "Audit 360°", description: "Analyse technique, UX, SEO, contenu, conversion. Restitution détaillée." },
      { number: "02", title: "Stratégie", description: "Recommandations priorisées : quick wins vs refonte profonde. Roadmap claire." },
      { number: "03", title: "Re-design", description: "Maquettes Figma de la nouvelle version, comparaison avant/après." },
      { number: "04", title: "Développement", description: "Reconstruction en parallèle, sans toucher au site live." },
      { number: "05", title: "Migration", description: "Bascule technique, redirections 301, surveillance SEO sur 30 jours." },
    ],
      examples: [
      {
        name: "Blog tech — refonte 2026",
        owner: "Karim S.",
        type: "Refonte blog perso",
        description: "Migration d'un vieux blog Blogger vers Next.js : score Lighthouse 41 → 99, dark mode, recherche.",
        emoji: "💻",
        url: "karim-tech-blog.dev",
      },
      {
        name: "Mariage Marie & Léo",
        owner: "Marie D.",
        type: "Site de mariage",
        description: "Refonte d'un vieux site de mariage Wix : nouveau design romantique, RSVP, plan de table, livre d'or.",
        emoji: "💍",
        url: "marie-et-leo.love",
      },
      {
        name: "Portfolio photographe",
        owner: "Inès R.",
        type: "Portfolio refait",
        description: "Photographe : ancien site lent à 8s de chargement → galerie élégante chargée en < 1s.",
        emoji: "📷",
        url: "ines-photographies.com",
      },
    ],
    faq: [
      { question: "Vais-je perdre mon référencement Google ?", answer: "Non. Nous mettons en place toutes les redirections 301 nécessaires et surveillons les positions pendant 30 jours après migration." },
      { question: "Mon site sera-t-il offline pendant la migration ?", answer: "Non, jamais. La nouvelle version est préparée en parallèle et nous basculons en une nuit." },
      { question: "Que devient mon contenu actuel ?", answer: "Nous migrons l'intégralité de votre contenu (articles, images, pages). Vous pouvez aussi en profiter pour faire le ménage." },
      { question: "À partir de quand verrai-je une amélioration ?", answer: "Performance : immédiate. SEO : généralement amélioration en 4 à 8 semaines après migration." },
    ],
    guarantees: [
      "Audit livré sous 7 jours",
      "Zéro downtime à la migration",
      "Trafic SEO maintenu (engagement contractuel)",
      "Score Lighthouse 90+ ou refonte gratuite",
    ],
    stats: [
      { label: "Refontes réalisées", value: "65+" },
      { label: "Perf moyen avant→après", value: "x3.2" },
      { label: "Trafic SEO préservé", value: "100%" },
    ],
  },

  {
    id: "maintenance",
    title: "Maintenance & Hébergement",
    shortTitle: "Maintenance",
    description:
      "Hébergement haute disponibilité, sauvegardes, sécurité, mises à jour. Vous êtes serein.",
    longDescription:
      "Votre site mérite plus qu'un simple hébergement. Nos plans de maintenance assurent que votre site reste rapide, sécurisé et toujours en ligne. Sauvegardes quotidiennes, mises à jour de sécurité, monitoring 24/7, et support humain à portée de mail.",
    features: ["Uptime 99.9%", "Backups quotidiens", "Support 24/7", "SSL inclus"],
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    gradient: "from-rose-500 to-red-600",

    startingPrice: 49,
    currency: "€",
    deliveryTime: "Mise en service en 24h",
    ideal: "Tout site en production : vitrine, e-commerce, application web",

    deliverables: [
      "Hébergement cloud haute disponibilité",
      "CDN mondial (Cloudflare 200+ POPs)",
      "Certificat SSL renouvelé automatiquement",
      "Sauvegardes quotidiennes (rétention 30 jours)",
      "Restauration en 1 clic en cas de pépin",
      "Monitoring uptime 24/7 (alertes en 1 min)",
      "Pare-feu applicatif (WAF) anti-DDoS",
      "Scan de sécurité hebdomadaire",
      "Mises à jour CMS/dépendances mensuelles",
      "Optimisation performance trimestrielle",
      "Support email prioritaire (réponse < 4h)",
      "Rapport mensuel détaillé",
    ],
    technologies: ["Cloudflare", "AWS / Vercel", "Sentry monitoring", "UptimeRobot", "BackBlaze backups", "WAF Cloudflare"],
    process: [
      { number: "01", title: "Audit initial", description: "Analyse de votre infrastructure actuelle, identification des risques." },
      { number: "02", title: "Migration", description: "Transfert vers notre infrastructure sécurisée, sans interruption." },
      { number: "03", title: "Mise en place", description: "Configuration monitoring, alertes, backups automatiques." },
      { number: "04", title: "Suivi mensuel", description: "Rapport détaillé, optimisations, point téléphonique trimestriel." },
    ],
    examples: [
      {
        name: "Portfolio de Léa",
        owner: "Léa Marchand",
        type: "Portfolio designer",
        description: "Maintenu depuis 2022, 100% uptime, backups automatiques avant chaque nouvelle mise à jour de design.",
        emoji: "🎨",
        url: "lea-design.fr",
      },
      {
        name: "Blog cuisine — Sophie",
        owner: "Sophie Martinez",
        type: "Blog perso à fort trafic",
        description: "Blog cuisine avec 80k visiteurs/mois, hébergement scalable, SSL, sauvegardes quotidiennes.",
        emoji: "🍳",
        url: "sophie-en-cuisine.fr",
      },
      {
        name: "Album famille — privé",
        owner: "Famille Lefebvre",
        type: "Galerie privée",
        description: "Galerie photo familiale privée avec auth, 50 Go d'archives, jamais perdues grâce aux backups.",
        emoji: "📸",
        url: "album.lefebvre-family.com",
      },
    ],
    faq: [
      { question: "Que se passe-t-il en cas de panne ?", answer: "Notre monitoring détecte la panne en 1 min. Notre équipe intervient immédiatement. Restauration en 15 min max." },
      { question: "Mes sauvegardes sont-elles sécurisées ?", answer: "Oui : chiffrées AES-256, stockées dans 3 datacenters géographiquement distincts, rétention 30 jours." },
      { question: "Puis-je résilier à tout moment ?", answer: "Oui, sans engagement. Préavis 30 jours. Vos données vous sont restituées sous tout format." },
      { question: "Le SSL et le nom de domaine sont-ils inclus ?", answer: "SSL : oui, gratuit et auto-renouvelé. Nom de domaine : facturé séparément (~15€/an)." },
    ],
    guarantees: [
      "SLA 99.9% uptime contractuel",
      "Compensation financière si SLA non tenu",
      "Restauration en < 15 minutes",
      "Vos données restent VOS données",
      "Sans engagement de durée",
    ],
    stats: [
      { label: "Sites maintenus", value: "180+" },
      { label: "Uptime moyen 2025", value: "99.97%" },
      { label: "Temps réponse support", value: "< 2h" },
    ],
  },
];
