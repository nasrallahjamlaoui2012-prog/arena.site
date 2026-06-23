export type Step = {
  number: string;
  title: string;
  description: string;
  duration: string;
  icon: string;
};

export const PROCESS: Step[] = [
  {
    number: "01",
    title: "Découverte & Stratégie",
    description:
      "On comprend votre business, vos objectifs et vos utilisateurs. Cahier des charges précis.",
    duration: "2-3 jours",
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
  {
    number: "02",
    title: "Design & Maquettes",
    description:
      "Wireframes puis maquettes haute fidélité sur Figma. Itérations jusqu'à validation parfaite.",
    duration: "5-7 jours",
    icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
  },
  {
    number: "03",
    title: "Développement",
    description:
      "Code propre, testé et documenté. Suivez l'avancement en temps réel sur notre plateforme.",
    duration: "2-4 semaines",
    icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
  },
  {
    number: "04",
    title: "Tests & Optimisation",
    description:
      "Tests multi-navigateurs, mobile, accessibilité, performance Lighthouse 95+.",
    duration: "3-5 jours",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    number: "05",
    title: "Lancement & Suivi",
    description:
      "Mise en ligne, formation à l'admin, support continu. Votre succès est notre mission.",
    duration: "Continu",
    icon: "M5 10l7-7m0 0l7 7m-7-7v18",
  },
];

export const STATS = [
  { value: "180+", label: "Projets livrés" },
  { value: "98%", label: "Clients satisfaits" },
  { value: "12+", label: "Ans d'expérience" },
  { value: "24/7", label: "Support disponible" },
];

export const TESTIMONIALS = [
  {
    name: "Sophie Martinez",
    role: "CEO, Atelier Boutique",
    avatar: "SM",
    color: "from-pink-500 to-violet-600",
    text: "Une équipe à l'écoute, créative et ultra réactive. Notre nouveau site a triplé nos ventes en 3 mois.",
    rating: 5,
  },
  {
    name: "Karim Benali",
    role: "Fondateur, Nova Finance",
    avatar: "KB",
    color: "from-cyan-500 to-blue-600",
    text: "Du design à la mise en production, tout a été géré avec un professionnalisme impressionnant. Je recommande !",
    rating: 5,
  },
  {
    name: "Léa Dubois",
    role: "Directrice marketing",
    avatar: "LD",
    color: "from-emerald-500 to-cyan-600",
    text: "Code propre, performances exceptionnelles, support irréprochable. Le partenaire idéal pour notre transformation digitale.",
    rating: 5,
  },
];
