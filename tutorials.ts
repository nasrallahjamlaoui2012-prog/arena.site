export type Plan = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  currency: string;
  period: string;
  featured?: boolean;
  features: { label: string; included: boolean }[];
  cta: string;
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Idéal pour démarrer",
    price: 690,
    currency: "€",
    period: "projet",
    features: [
      { label: "Site vitrine jusqu'à 5 pages", included: true },
      { label: "Design responsive moderne", included: true },
      { label: "Formulaire de contact", included: true },
      { label: "SEO de base", included: true },
      { label: "Hébergement 1 an offert", included: true },
      { label: "Espace administrateur", included: false },
      { label: "E-commerce intégré", included: false },
      { label: "Support prioritaire 24/7", included: false },
    ],
    cta: "Choisir Starter",
  },
  {
    id: "pro",
    name: "Professional",
    tagline: "Le plus populaire",
    price: 1890,
    currency: "€",
    period: "projet",
    featured: true,
    features: [
      { label: "Jusqu'à 15 pages personnalisées", included: true },
      { label: "Design premium sur mesure", included: true },
      { label: "Animations & interactions avancées", included: true },
      { label: "SEO avancé + Analytics", included: true },
      { label: "Hébergement 1 an offert", included: true },
      { label: "Espace administrateur (CMS)", included: true },
      { label: "Blog & système d'articles", included: true },
      { label: "Support prioritaire 24/7", included: false },
    ],
    cta: "Choisir Pro",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Solution complète",
    price: 4900,
    currency: "€",
    period: "projet",
    features: [
      { label: "Pages illimitées", included: true },
      { label: "Application web sur mesure", included: true },
      { label: "E-commerce complet", included: true },
      { label: "API & intégrations tierces", included: true },
      { label: "Hébergement haute dispo 1 an", included: true },
      { label: "Dashboard admin avancé", included: true },
      { label: "App mobile (option)", included: true },
      { label: "Support prioritaire 24/7", included: true },
    ],
    cta: "Choisir Enterprise",
  },
];
