import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";

type Language = "en" | "fr";

const translations: Record<string, string> = {
  "Available to build what's next": "Disponible pour construire la suite",
  "Full-Stack Developer": "Développeur Full-Stack",
  "I build modern web applications and software solutions with thoughtful interfaces and dependable foundations.":
    "Je crée des applications web modernes et des solutions logicielles avec des interfaces réfléchies et des bases fiables.",
  "View Projects": "Voir les projets",
  "Find me on": "Retrouvez-moi sur",
  "Open to possibilities": "Ouvert aux opportunités",
  "build meaningful products": "construire des produits utiles",
  "connecting ideas...": "connexion des idées...",
  "useful products / thoughtful systems":
    "produits utiles / systèmes réfléchis",
  "Building with curiosity and intent.":
    "Construire avec curiosité et intention.",
  "I am Mohammed El Mimoune Trad Khodja, a Full-Stack Developer with a background in software development and computer science.":
    "Je suis Mohammed El Mimoune Trad Khodja, développeur Full-Stack avec une formation en développement logiciel et en informatique.",
  "I am interested in building modern applications, solving technical problems and creating useful digital products. I enjoy understanding how the pieces fit together, from the first idea to the software foundations that make it real.":
    "Je m'intéresse à la création d'applications modernes, à la résolution de problèmes techniques et à la conception de produits numériques utiles. J'aime comprendre comment les éléments s'assemblent, de la première idée aux fondations logicielles qui la concrétisent.",
  "Problem solving": "Résolution de problèmes",
  "Full-stack thinking": "Vision full-stack",
  "Continuous learning": "Apprentissage continu",
  "Breaking complex technical challenges into clear, useful solutions.":
    "Transformer des défis techniques complexes en solutions claires et utiles.",
  "Connecting product ideas, interfaces and software foundations into one system.":
    "Relier les idées produit, les interfaces et les fondations logicielles en un seul système.",
  "Growing through computer science, software development and hands-on building.":
    "Progresser grâce à l'informatique, au développement logiciel et à la pratique.",
  "Tools I use to turn ideas into software.":
    "Les outils que j'utilise pour transformer les idées en logiciels.",
  "A focused set of technologies I have worked with so far, organized by where they fit in the development workflow.":
    "Un ensemble ciblé de technologies que j'ai utilisées, organisé selon leur place dans le flux de développement.",
  "Projects built to solve real problems.":
    "Des projets conçus pour résoudre de vrais problèmes.",
  "A closer look at the systems and products I have worked on. More detail will be added as each project evolves.":
    "Un aperçu des systèmes et produits sur lesquels j'ai travaillé. Plus de détails seront ajoutés au fil de leur évolution.",
  "Learning, building, moving forward.": "Apprendre, construire, avancer.",
  "An evolving timeline of the academic foundations behind my work. Professional experience can be added here as it becomes part of the story.":
    "Une chronologie évolutive des fondations académiques de mon travail. L'expérience professionnelle pourra être ajoutée ici au fil du temps.",
  "Development milestones will appear here as they are added.":
    "Les étapes de mon parcours apparaîtront ici au fur et à mesure.",
  "Explore the code behind the work.": "Explorez le code derrière ces projets.",
  "GitHub is where my experiments, projects and continued learning can take shape. Add the profile details below when they are ready to share.":
    "GitHub est l'espace où prennent forme mes expériences, mes projets et mon apprentissage continu. Les détails du profil seront ajoutés lorsqu'ils seront prêts à être partagés.",
  "GitHub profile link placeholder": "Lien du profil GitHub à ajouter",
  "not connected": "non connecté",
  "Contribution activity will appear after a GitHub profile is configured.":
    "L'activité de contribution apparaîtra après la configuration d'un profil GitHub.",
  "A closer look at my development journey.":
    "Un regard plus précis sur mon parcours de développement.",
  "View the current CV in your browser or download it for later. The file path and download name are configured in one place so the document can be replaced without changing the interface.":
    "Consultez mon CV dans votre navigateur ou téléchargez-le. Le chemin et le nom du fichier sont configurés au même endroit pour pouvoir le remplacer sans modifier l'interface.",
  "CV preview": "Aperçu du CV",
  "Replace this placeholder when the PDF preview is available.":
    "Remplacez cet espace réservé lorsque l'aperçu PDF sera disponible.",
  "Have an idea worth building?": "Vous avez une idée à construire ?",
  "I am open to thoughtful conversations about software, digital products and the problems they can solve. Reach out through the channel that works best for you.":
    "Je suis ouvert aux échanges autour des logiciels, des produits numériques et des problèmes qu'ils peuvent résoudre. Contactez-moi par le canal qui vous convient le mieux.",
  "Email address placeholder": "Adresse e-mail à ajouter",
  "Choose a channel to start the conversation.":
    "Choisissez un canal pour commencer la conversation.",
  "View details": "Voir les détails",
  Featured: "À la une",
  "Explore project": "Explorer le projet",
  "Live Demo": "Démo en ligne",
  "View repository": "Voir le dépôt",
  Problem: "Problème",
  Solution: "Solution",
  "How it works": "Fonctionnement",
  Results: "Résultats",
  "Main challenges": "Principaux défis",
  "Technical stack": "Distribution technique",
  "Key features": "Fonctionnalités clés",
  Highlights: "Points forts",
  "Technical challenges": "Défis techniques",
  "In production": "En production",
  Finished: "Terminé",
  "In progress": "En cours",
  Open: "Ouvrir",
  Share: "Partager",
  "Link copied": "Lien copié",
  Projects: "Projets",
  "Previous projects": "Projets précédents",
  "Next projects": "Projets suivants",
  "Read case study": "Lire l'étude de cas",
  "Date to be added": "Date à ajouter",
  Present: "Présent",
  education: "formation",
  Frontend: "Frontend",
  "Core development": "Développement principal",
  "Build tooling": "Outils de build",
  "Computer vision / Mobile": "Vision par ordinateur / Mobile",
  "Education platform": "Plateforme éducative",
  "Building component-based interfaces for modern web applications.":
    "Créer des interfaces à base de composants pour des applications web modernes.",
  "Writing the behavior and logic that bring applications to life.":
    "Écrire le comportement et la logique qui donnent vie aux applications.",
  "Structuring code with clear, maintainable types and contracts.":
    "Structurer le code avec des types et des contrats clairs et maintenables.",
  "Supporting a fast and focused development workflow.":
    "Soutenir un flux de développement rapide et ciblé.",
  "An intelligent parking availability detection system.":
    "Un système intelligent de détection des places de stationnement disponibles.",
  "A platform designed to help Algerian students access previous exams and educational resources.":
    "Une plateforme conçue pour aider les étudiants algériens à accéder aux anciens examens et aux ressources éducatives.",
  "Detecting parking space availability from a camera feed.":
    "Détecter la disponibilité des places depuis un flux caméra.",
  "A computer-vision-based system that analyzes the parking area and communicates availability to a mobile application.":
    "Un système basé sur la vision par ordinateur qui analyse le parking et communique les disponibilités à une application mobile.",
  "A camera analyzes the parking area, while the detection system identifies available spaces and sends the information to the mobile app.":
    "Une caméra analyse le parking, tandis que le système identifie les places disponibles et envoie l'information à l'application mobile.",
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>(() =>
    window.localStorage.getItem("portfolio-language") === "fr" ? "fr" : "en",
  );

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("portfolio-language", language);
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: (text) => (language === "fr" ? (translations[text] ?? text) : text),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}