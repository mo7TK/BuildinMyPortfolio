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
import { FaDatabase, FaJava, FaWindows } from "react-icons/fa6";
import {
  SiExpo,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGitlab,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWordpress,
} from "react-icons/si";

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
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
  username: "mo7TK",
  displayName: "Mohammed El Mimoune Trad Khodja",
  profileUrl: "https://github.com/mo7TK",
};

export const repositories: Repository[] = [];

export const contactConfig: ContactConfig = {
  email: "tradkhodja.mohammed1@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/mimoune-trad-khodja/",
  githubUrl: githubConfig.profileUrl,
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/mo7TK", icon: "github" },
  { label: "LinkedIn", href: contactConfig.linkedinUrl, icon: "linkedin" },
  { label: "Email", href: `mailto:${contactConfig.email}`, icon: "email" },
];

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

const projectItems: Project[] = [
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
    title: "Parkora – Intelligent Parking Management System",
    description:
      "An intelligent parking management system that automates parking-space detection and occupancy monitoring.",
    longDescription: [
      "Parkora is a full-stack intelligent parking management solution designed to automate parking-space detection and simplify occupancy monitoring through computer vision.",
      "The system processes camera feeds to analyze parking-space occupancy using YOLOv8. Detection results are transmitted to the backend to update parking availability information and make it accessible through the application's different interfaces.",
      "The solution consists of two complementary interfaces: a mobile application that allows users to locate parking areas, check availability on a map and view detailed parking layouts; and a web-based management dashboard that provides parking operators with a centralized view of occupancy, camera feeds and usage statistics.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "YOLOv8",
      "MongoDB",
      "WebSockets",
    ],
    category: "Smart Parking / Computer Vision / Full Stack Development",
    image: "/assets/projects/parkora-cover-final.png",
    featured: true,
    websiteUrl: "https://parkoravitrinesite.vercel.app/",
    problem:
      "Automatically detecting parking-space availability from camera feeds.",
    solution:
      "A YOLOv8-based system that analyzes parking occupancy and provides the results through a backend and complementary user interfaces.",
    howItWorks:
      "Camera feeds are analyzed to detect occupancy, detection results are sent to the backend and availability information is exposed to the mobile and web interfaces.",
    keyFeatures: [
      "Automatic vehicle detection and parking-space occupancy analysis from camera feeds using YOLOv8.",
      "Parking availability monitoring with a distinction between free and occupied spaces.",
      "Mobile application featuring an interactive map to locate parking areas and check availability.",
      "Detailed parking layout displaying individual spaces and their occupancy status.",
      "Live camera feed interface with visual overlays showing detection results.",
      "Management dashboard displaying occupancy indicators, statistics and parking information.",
      "Reservation management and monitoring through the management interface.",
    ],
    highlights: [
      "Integration of a computer vision system based on Python and YOLOv8 to automate parking-space occupancy detection.",
      "Full-stack architecture connecting video processing, a FastAPI backend, MongoDB database and multiple user interfaces.",
      "Real-time communication using WebSockets to transmit information between system components.",
      "Cross-platform mobile application developed with React Native, Expo and TypeScript.",
      "Web-based management interface developed with React, Vite and TypeScript.",
      "Unified solution combining intelligent detection, data visualization and parking management within a single ecosystem.",
    ],
    challenges: [
      "Reliably detecting parking-space occupancy from camera images and associating detected vehicles with their corresponding spaces.",
      "Maintaining consistent transmission of detection results between the video-processing system, backend and user interfaces.",
      "Updating availability information to keep the parking occupancy representation current.",
      "Integrating multiple technologies and independent components into a coherent architecture.",
      "Displaying camera feeds, detection results and parking availability indicators simultaneously in the management interface.",
    ],
  },
  {
    id: "furnishup",
    title: "FurnishUp – Furniture Marketplace",
    description:
      "A full-stack furniture marketplace covering the whole buying and selling cycle: catalogue, cart, checkout, seller space, admin back office and an AI assistant connected to the database.",
    longDescription: [
      "FurnishUp is a full-stack marketplace dedicated to buying and selling new and second-hand furniture. Designed and built as a university project, it was taken from UML modelling through to an application deployed online, with a React frontend, an Express REST API and a MongoDB database.",
      "The goal was to bring three roles together on one platform. Visitors browse the catalogue and fill a cart without creating an account, registered users can both buy and sell, and an administrator reviews every listing before it goes live, then tracks activity from a dashboard.",
      "An assistant powered by Google Gemini completes the experience: it turns a question written in natural language into a MongoDB query and replies with real products from the catalogue, displayed directly in the chat.",
    ],
    technologies: [
      "React",
      "React Router",
      "Material UI",
      "Ant Design",
      "Recharts",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Google Gemini",
    ],
    category: "E-commerce / Full Stack Development",
    image: "/assets/projects/furnish-up-cover.jfif",
    githubUrl: "https://github.com/mo7TK/FurnishUp",
    problem:
      "Letting individuals sell furniture online while keeping control over what is published, and following orders that can contain products from several sellers.",
    solution:
      "A marketplace where a single account is enough to buy and sell, with admin approval of listings, shipping tracked product by product and an AI assistant to search the catalogue.",
    keyFeatures: [
      "Catalogue organised by room, with name search and detailed product pages: photos, dimensions, material, colour, condition, discounted price and customer reviews.",
      "Cart available without an account, then automatically merged with the saved cart after login.",
      "Instant purchase or multi-step checkout: delivery address, payment form and order review.",
      "Seller space to publish and edit listings with up to four photos, follow their approval and manage sales.",
      "Order tracking from pending to confirmed to shipped, with a purchase history for each customer.",
      "Admin back office: listing approval, management of products, users and orders, and charts showing activity, revenue and the 5% commission on third-party sales.",
      "AI assistant that explains how the site works and suggests products matching the request.",
    ],
    highlights: [
      "Complete UML design before development: use case, sequence, class and state diagrams.",
      "REST API structured around three Mongoose models (users, products, orders), with JWT authentication and passwords hashed with bcrypt.",
      "Generative AI connected to the application's data, not just a text chatbot.",
      "Application deployed online: frontend on Vercel, API on Render and database on MongoDB Atlas.",
    ],
    challenges: [
      "Keeping the cart consistent between the browser and the database when a visitor logs in, without losing or duplicating items.",
      "Handling multi-seller orders: each product is shipped separately, and the order only becomes shipped once every item has been sent.",
      "Turning the AI model's answers into usable queries: describing the data schema in the prompt, extracting the generated query and filtering out dangerous operations before running it.",
    ],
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

export const projects: Project[] = projectItems
  .filter((project) => project.id !== "secret-bookmaker")
  .concat(projectItems.filter((project) => project.id === "secret-bookmaker"));
export const skills: Skill[] = [
  {
    name: "JavaScript",
    category: "Languages",
    icon: SiJavascript,
    brandColor: "#f7df1e",
    description:
      "Writing the behavior and logic that bring applications to life.",
  },
  {
    name: "TypeScript",
    category: "Languages",
    icon: SiTypescript,
    brandColor: "#3178c6",
    description:
      "Structuring code with clear, maintainable types and contracts.",
  },
  {
    name: "Java",
    category: "Languages",
    icon: FaJava,
    brandColor: "#ed8b00",
  },
  {
    name: "PHP",
    category: "Languages",
    icon: SiPhp,
    brandColor: "#777bb4",
  },
  {
    name: "Python",
    category: "Languages",
    icon: SiPython,
    brandColor: "#3776ab",
  },
  {
    name: "SQL",
    category: "Languages",
    icon: FaDatabase,
    brandColor: "#4479a1",
  },
  {
    name: "React.js",
    category: "Frontend",
    icon: SiReact,
    brandColor: "#61dafb",
    description:
      "Building component-based interfaces for modern web applications.",
  },
  {
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    brandColor: "var(--color-ink)",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: SiTailwindcss,
    brandColor: "#38bdf8",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: SiNodedotjs,
    brandColor: "#339933",
  },
  {
    name: "FastAPI",
    category: "Backend",
    icon: SiFastapi,
    brandColor: "#009688",
  },
  {
    name: "Express.js",
    category: "Backend",
    icon: SiExpress,
    brandColor: "var(--color-ink)",
  },
  {
    name: "React Native",
    category: "Mobile",
    icon: SiReact,
    brandColor: "#61dafb",
  },
  {
    name: "NativeWind",
    category: "Mobile",
    icon: SiTailwindcss,
    brandColor: "#38bdf8",
  },
  {
    name: "Expo",
    category: "Mobile",
    icon: SiExpo,
    brandColor: "var(--color-ink)",
  },
  {
    name: "PostgreSQL",
    category: "Databases",
    icon: SiPostgresql,
    brandColor: "#4169e1",
  },
  {
    name: "MySQL",
    category: "Databases",
    icon: SiMysql,
    brandColor: "#4479a1",
  },
  {
    name: "MongoDB",
    category: "Databases",
    icon: SiMongodb,
    brandColor: "#47a248",
  },
  {
    name: "Git",
    category: "DevOps & Tools",
    icon: SiGit,
    brandColor: "#f05032",
  },
  {
    name: "GitHub",
    category: "DevOps & Tools",
    icon: SiGithub,
    brandColor: "var(--color-ink)",
  },
  {
    name: "GitLab",
    category: "DevOps & Tools",
    icon: SiGitlab,
    brandColor: "#fc6d26",
  },
  {
    name: "Postman",
    category: "DevOps & Tools",
    icon: SiPostman,
    brandColor: "#ff6c37",
  },
  {
    name: "WordPress",
    category: "DevOps & Tools",
    icon: SiWordpress,
    brandColor: "#21759b",
  },
  {
    name: "Vite",
    category: "DevOps & Tools",
    icon: SiVite,
    brandColor: "#646cff",
    description: "Supporting a fast and focused development workflow.",
  },
  {
    name: "Linux",
    category: "Operating Systems",
    icon: SiLinux,
    brandColor: "#fcc624",
  },
  {
    name: "Windows",
    category: "Operating Systems",
    icon: FaWindows,
    brandColor: "#0078d4",
  },
];
export const education: Education[] = [
  {
    title: "Year 1 - Expert Master's in Full-Stack Development",
    organization: "Ynov Lille",
    description:
      "Training focused on the design and development of full-stack applications, covering the entire software lifecycle from requirements analysis through architecture, development and deployment.",
    highlights: [
      "Design of modern web applications, frontend and backend development, REST APIs and software architectures.",
      "Advanced study of SQL and NoSQL databases, Agile / Scrum methodologies, software quality and DevOps practices.",
    ],
    domains: [
      "Full-Stack Development",
      "Software Architecture",
      "DevOps",
      "Cloud",
      "Project Management",
    ],
    technologies: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "SQL",
      "NoSQL",
      "Docker",
      "Kubernetes",
      "Git",
    ],
    status: "in-progress",
    logo: "/assets/education/ynov-lille.png",
    category: "education",
  },
  {
    title: "Master's Degree in Computer Science – Software Engineering",
    organization: "University of Bejaia",
    description:
      "Specialized training in software engineering: requirements analysis, modeling, architecture design and software systems development.",
    highlights: [
      "Advanced study of design methods, software architecture, advanced programming and application lifecycle management.",
      "Final-year internship at the Béjaïa Port Authority (EPB), completed with excellent feedback.",
    ],
    domains: [
      "Software Engineering",
      "Software Architecture",
      "UML Design",
      "Software Development",
      "Systems Engineering",
    ],
    technologies: [
      "Java",
      "Python",
      "JavaScript",
      "UML",
      "SQL",
      "NoSQL",
      "Git",
    ],
    status: "completed",
    logo: "/assets/education/university-bejaia.png",
    category: "education",
  },
  {
    title: "Bachelor's Degree in Computer Science – Computer Systems",
    organization: "University of Bejaia",
    description:
      "General computer science training focused on programming fundamentals, algorithms, operating systems, networking and data management.",
    highlights: [
      "Strong foundations in algorithms, programming, data structures and database design.",
      "Company internship at Sonatrach (TRC), introducing network infrastructure, communication equipment and routing mechanisms.",
    ],
    domains: [
      "Algorithms",
      "Programming",
      "Computer Systems",
      "Networks",
      "Databases",
    ],
    technologies: ["C", "Java", "Python", "SQL", "Linux", "Cisco", "Routing"],
    status: "completed",
    logo: "/assets/education/university-bejaia.png",
    category: "education",
  },
];
export const experience: Experience[] = [
  {
    title: "Software Development Intern",
    organization: "Port de Béjaïa",
    location: "Bejaia · On-site",
    startDate: "Mar 2026",
    endDate: "May 2026",
    duration: "3 mos",
    description:
      "Contributed to the design and development of an intelligent parking management system for the Port of Béjaïa, based on computer vision and live video streams.",
    highlights: [
      "Developed parking-space detection and occupancy monitoring from camera feeds.",
      "Integrated real-time detection results between the video-processing service, backend and user interfaces.",
    ],
    technologies: [
      "Computer Vision",
      "Image Processing",
      "Video Processing",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "React Native",
      "NoSQL",
      "OpenCV",
      "WebSocket",
    ],
    logo: "/assets/experience/port-bejaia.png",
    category: "experience",
    link: "https://www.linkedin.com/company/28485132/",
  },
  {
    title: "IT Intern – Networks and Systems",
    organization: "Sonatrach",
    location: "Bejaia · On-site",
    startDate: "Apr 2024",
    endDate: "May 2024",
    duration: "2 mos",
    description:
      "Internship within Sonatrach – TRC, contributing to activities related to IT infrastructure and networks.",
    highlights: [
      "Discovered and analyzed the company's network infrastructure.",
      "Observed and worked with network equipment.",
      "Studied routing mechanisms and analyzed routing tables.",
      "Participated in activities related to database management.",
    ],
    technologies: [
      "Computer Networking",
      "Routing",
      "Network Administration",
      "Enterprise IT Infrastructure",
    ],
    logo: "/assets/experience/sonatrach.png",
    category: "experience",
    link: "https://www.linkedin.com/company/17221/",
  },
];
