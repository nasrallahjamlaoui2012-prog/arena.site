export type Project = {
  id: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  gradient: string;
  emoji: string;
  url?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Nova Finance",
    category: "Application web",
    tech: ["React", "Node.js", "PostgreSQL"],
    description: "Dashboard financier temps réel avec graphiques interactifs.",
    gradient: "from-cyan-500 via-blue-600 to-violet-600",
    emoji: "📊",
  },
  {
    id: "p2",
    title: "Atelier Boutique",
    category: "E-commerce",
    tech: ["Next.js", "Stripe", "Tailwind"],
    description: "Boutique de mode avec paiement Stripe et CMS personnalisé.",
    gradient: "from-pink-500 via-fuchsia-600 to-violet-700",
    emoji: "🛍️",
  },
  {
    id: "p3",
    title: "FitTrack Pro",
    category: "Application mobile",
    tech: ["React Native", "Firebase", "TypeScript"],
    description: "App fitness avec suivi GPS, plans personnalisés et social.",
    gradient: "from-emerald-500 via-teal-600 to-cyan-700",
    emoji: "💪",
  },
  {
    id: "p4",
    title: "Le Petit Bistrot",
    category: "Site vitrine",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "Restaurant avec réservation en ligne et menu animé.",
    gradient: "from-amber-500 via-orange-600 to-red-600",
    emoji: "🍴",
  },
  {
    id: "p5",
    title: "EduLearn LMS",
    category: "Plateforme SaaS",
    tech: ["Vue.js", "Python", "MongoDB"],
    description: "Plateforme e-learning avec cours, quiz et certificats.",
    gradient: "from-indigo-500 via-purple-600 to-pink-600",
    emoji: "🎓",
  },
  {
    id: "p6",
    title: "GreenHome IoT",
    category: "Application web",
    tech: ["Angular", "Go", "InfluxDB"],
    description: "Pilotage domotique intelligent avec analyse de données.",
    gradient: "from-green-500 via-emerald-600 to-teal-700",
    emoji: "🌿",
  },
];
