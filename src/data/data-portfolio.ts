import type {
  AboutHighlight,
  CVConfig,
  ContactConfig,
  Education,
  Experience,
  GitHubConfig,
  NavigationItem,
  Project,
  Repository,
  Skill,
  SocialLink,
} from "../types/types-portfolio";

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "GitHub", href: "#activity" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

export const cvConfig: CVConfig = {
  filePath: "/assets/cv/cv.pdf",
  previewImage: "/assets/cv/cv-preview.png",
  title: "Mohammed El Mimoune Trad Khodja CV",
  downloadFileName: "Mohammed-El-Mimoune-Trad-Khodja-CV.pdf",
};

export const githubConfig: GitHubConfig = {
  username: "",
  profileUrl: "",
};

export const repositories: Repository[] = [];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "", icon: "github" },
  { label: "LinkedIn", href: "", icon: "linkedin" },
  { label: "Email", href: "", icon: "email" },
];

export const contactConfig: ContactConfig = {
  email: "",
  linkedinUrl: "",
  githubUrl: "",
};

export const aboutHighlights: AboutHighlight[] = [
  {
    title: "Problem solving",
    description:
      "Breaking complex technical challenges into clear, useful solutions.",
    marker: "01",
  },
  {
    title: "Full-stack thinking",
    description:
      "Connecting product ideas, interfaces and software foundations into one system.",
    marker: "02",
  },
  {
    title: "Continuous learning",
    description:
      "Growing through computer science, software development and hands-on building.",
    marker: "03",
  },
];

export const projects: Project[] = [
  {
    id: "secret-bookmaker",
    title: "Secret Bookmaker – Paris sociaux temps réel",
    description:
      "PWA multijoueur de paris sociaux entre amis avec cotes dynamiques, votes à l'aveugle et mini-jeux temps réel.",
    subtitle:
      "Projet personnel (solo) – PWA multijoueur temps réel de paris sociaux et mini-jeux",
    longDescription: [
      "Secret Bookmaker est une Progressive Web App (PWA) full-stack de paris sociaux entre amis, conçue et déployée en solo de l'API jusqu'au VPS de production.",
      "Les joueurs rejoignent un groupe privé par lien d'invitation, misent leurs Coins virtuels à l'aveugle sur des paris personnalisés à cotes dynamiques, puis assistent ensemble à une salle de révélation synchronisée en temps réel via WebSocket où les cartes se retournent une à une.",
      "L'application enrichit l'expérience avec un véritable écosystème de mini-jeux et d'interactions : duels 1v1 avec gestion des litiges, roue quotidienne de défis, Boutique Noire de gages individuels ou collectifs, Roulette Russe, Bombe à retardement multijoueur et outils complets de modération UGC.",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Motion",
      "PWA",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL 16",
      "Alembic",
      "WebSocket",
      "Docker Compose",
      "Nginx",
    ],
    category: "Jeux",
    year: 2026,
    status: "finished",
    image: "/assets/projects/secret-bookmaker-placeholder.svg",
    featured: true,
    keyFeatures: [
      "Sessions privées par code/lien d’invitation, authentification sans friction (JWT), classement et économie virtuelle (1 000 Coins, faillites et système de RSA)",
      "Création de paris personnalisés (2 à 4 choix à cotes dynamiques) et votes à l’aveugle",
      "Salle de révélation dramatique synchronisée en temps réel via WebSocket natif FastAPI avec animations Motion et confettis",
      "Duels 1v1 avec mise, déclaration de victoire, contestation et arbitrage des litiges",
      "Mini-jeux sociaux temps réel : Roue quotidienne de défis, Roulette Russe et Bombe à retardement multijoueur",
      "Boutique Noire : gages individuels (avec paiement de rançon) et gages collectifs bloquant la session",
      "Panel d’administration de session, modération UGC (signalements, expulsion) et suppression de compte conforme aux exigences stores",
      "PWA installable avec déduplication des requêtes GET en vol et déploiement Docker Compose + Nginx SSL",
    ],
    highlights: [
      "Backend Python 100% asynchrone : FastAPI + SQLAlchemy 2.0 Async + asyncpg + PostgreSQL 16 + migrations Alembic",
      "Temps réel natif via WebSocket FastAPI avec proxy Nginx sans buffering et gestion des reconnexions",
      "Frontend moderne React 19 + Vite + Tailwind CSS v4 + Motion + vite-plugin-pwa",
      "Déploiement production durci sur VPS : Docker Compose multi-conteneurs, Nginx reverse proxy, SSL Let’s Encrypt, GZip, rate limiting anti-DoS et headers de sécurité",
    ],
    challenges: [
      "Synchronisation fiable d’états multijoueurs temps réel via WebSocket (révélation étape par étape, bombe à retardement, gages bloquants)",
      "Garantie de la cohérence transactionnelle de l’économie virtuelle en contexte asynchrone (mises, cotes, gains, duels et rançons)",
      "Configuration Nginx production combinant API REST rate-limitée, WebSockets persistants (WSS) et distribution de la PWA",
    ],
  },
  {
    id: "parkora",
    title: "Parkora",
    description: "An intelligent parking availability detection system.",
    detailedDescription:
      "Parkora uses a camera to analyze a parking area and detect the availability of parking spaces with computer vision. The system communicates real-time parking information to a mobile application.",
    technologies: ["Python", "YOLOv8", "OpenCV", "React Native"],
    category: "Computer vision / Mobile",
    image: "/assets/projects/parkora-placeholder.svg",
    featured: true,
    problem: "Detecting parking space availability from a camera feed.",
    solution:
      "A computer-vision-based system that analyzes the parking area and communicates availability to a mobile application.",
    howItWorks:
      "A camera analyzes the parking area, while the detection system identifies available spaces and sends the information to the mobile app.",
  },
  {
    id: "webedu",
    title: "WebEdu",
    description:
      "A platform designed to help Algerian students access previous exams and educational resources.",
    detailedDescription:
      "WebEdu is an educational resource platform focused on helping Algerian students access previous exams and learning materials.",
    technologies: ["React", "Express.js", "MongoDB", "Tailwind CSS", "Vite"],
    category: "Education platform",
    image: "/assets/projects/webedu-placeholder.svg",
  },
];
export const skills: Skill[] = [
  {
    name: "React",
    category: "Frontend",
    icon: "R",
    description:
      "Building component-based interfaces for modern web applications.",
  },
  {
    name: "JavaScript",
    category: "Core development",
    icon: "JS",
    description:
      "Writing the behavior and logic that bring applications to life.",
  },
  {
    name: "TypeScript",
    category: "Core development",
    icon: "TS",
    description:
      "Structuring code with clear, maintainable types and contracts.",
  },
  {
    name: "Vite",
    category: "Build tooling",
    icon: "V",
    description: "Supporting a fast and focused development workflow.",
  },
];
export const education: Education[] = [
  {
    title: "Licence in Informatique / Systèmes Informatiques",
    category: "education",
    description:
      "Academic background in computer science and software development.",
  },
  {
    title: "Master 2 / Génie Logiciel",
    category: "education",
    description: "Advanced academic focus in software engineering.",
  },
];
export const experience: Experience[] = [];
