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
  "View CV": "Voir le CV",
  "Download CV": "Télécharger le CV",
  "opens in a new tab": "s'ouvre dans un nouvel onglet",
  "Find me on": "Retrouvez-moi sur",
  "Open to possibilities": "Ouvert aux opportunités",
  "Tap me for a style upgrade": "Un clic, un nouveau look !",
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
  "Academic foundations behind my work.":
    "Les fondations académiques de mon parcours.",
  "A summary of the academic training that shaped my approach to computer science and software development.":
    "Un aperçu de la formation académique qui a façonné ma démarche en informatique et en développement logiciel.",
  "Year 1 - Expert Master's in Full-Stack Development":
    "Mastère 1 Expert Développement Fullstack",
  "Master's Degree in Computer Science – Software Engineering":
    "Master en informatique – Génie Logiciel",
  "Bachelor's Degree in Computer Science – Computer Systems":
    "Licence en informatique – Systèmes Informatiques",
  "University of Bejaia": "Université de Béjaïa",
  "Degree obtained": "Diplôme obtenu",
  "Training focused on the design and development of full-stack applications, covering the entire software lifecycle from requirements analysis through architecture, development and deployment.":
    "Formation axée sur la conception et le développement d'applications Full Stack, couvrant l'ensemble du cycle de vie logiciel, de l'analyse des besoins à l'architecture, au développement et au déploiement.",
  "Design of modern web applications, frontend and backend development, REST APIs and software architectures.":
    "Conception d'applications web modernes, développement frontend et backend, API REST et architectures logicielles.",
  "Advanced study of SQL and NoSQL databases, Agile / Scrum methodologies, software quality and DevOps practices.":
    "Approfondissement des bases de données SQL et NoSQL, des méthodologies Agile / Scrum, de la qualité logicielle et des pratiques DevOps.",
  "Specialized training in software engineering: requirements analysis, modeling, architecture design and software systems development.":
    "Formation spécialisée en ingénierie logicielle : analyse des besoins, modélisation, conception d'architectures et développement de systèmes logiciels.",
  "Advanced study of design methods, software architecture, advanced programming and application lifecycle management.":
    "Approfondissement des méthodes de conception, de l'architecture logicielle, de la programmation avancée et de la gestion du cycle de vie des applications.",
  "Final-year internship at the Béjaïa Port Authority (EPB), completed with excellent feedback.":
    "Stage de fin d'études à l'Entreprise Portuaire de Béjaïa (EPB), validé avec d'excellents retours.",
  "General computer science training focused on programming fundamentals, algorithms, operating systems, networking and data management.":
    "Formation généraliste en informatique, axée sur les fondamentaux de la programmation, l'algorithmique, les systèmes d'exploitation, les réseaux et la gestion des données.",
  "Strong foundations in algorithms, programming, data structures and database design.":
    "Acquisition de solides bases en algorithmique, programmation, structures de données et conception de bases de données.",
  "Company internship at Sonatrach (TRC), introducing network infrastructure, communication equipment and routing mechanisms.":
    "Stage en entreprise chez Sonatrach (TRC), avec une découverte des infrastructures réseaux, des équipements de communication et des mécanismes de routage.",
  "Software Engineering": "Génie logiciel",
  "Full-Stack Development": "Développement Full Stack",
  "Software Architecture": "Architecture logicielle",
  "Project Management": "Gestion de projet",
  "UML Design": "Conception UML",
  "Software Development": "Développement logiciel",
  "Systems Engineering": "Ingénierie des systèmes",
  Algorithms: "Algorithmique",
  Programming: "Programmation",
  "Computer Systems": "Systèmes informatiques",
  Networks: "Réseaux",
  Routing: "Routage",
  Domains: "Domaines",
  Tools: "Outils",
  "Education milestones will appear here as they are added.":
    "Les étapes de ma formation apparaîtront ici au fur et à mesure.",
  "Learn more": "En savoir plus",
  "Learning, building, moving forward.": "Apprendre, construire, avancer.",
  "An evolving timeline of the academic foundations behind my work. Professional experience can be added here as it becomes part of the story.":
    "Une chronologie évolutive des fondations académiques de mon travail. L'expérience professionnelle pourra être ajoutée ici au fil du temps.",
  "Development milestones will appear here as they are added.":
    "Les étapes de mon parcours apparaîtront ici au fur et à mesure.",
  "Professional experience and internships.":
    "Expérience professionnelle et stages.",
  "Internship experience in software development, computer vision, networking and IT systems.":
    "Expérience de stage en développement logiciel, vision par ordinateur, réseaux et systèmes informatiques.",
  "Software Development Intern": "Stagiaire en développement logiciel",
  "IT Intern – Networks and Systems":
    "Stagiaire en informatique – Réseaux et systèmes",
  "Port de Béjaïa": "Port de Béjaïa",
  "Bejaia · On-site": "Béjaïa · Sur site",
  "3 mos": "3 mois",
  "2 mos": "2 mois",
  "Contributed to the design and development of an intelligent parking management system for the Port of Béjaïa, based on computer vision and live video streams.":
    "Participation à la conception et au développement d'un système intelligent de gestion du stationnement pour le port de Béjaïa, reposant sur la vision par ordinateur et l'exploitation des flux vidéo.",
  "Developed parking-space detection and occupancy monitoring from camera feeds.":
    "Développement de la détection des places de stationnement et du suivi de leur occupation à partir des flux vidéo.",
  "Integrated real-time detection results between the video-processing service, backend and user interfaces.":
    "Intégration des résultats de détection en temps réel entre le service de traitement vidéo, le backend et les interfaces utilisateur.",
  "Computer Vision": "Vision par ordinateur",
  "Image Processing": "Traitement d'images",
  "Video Processing": "Traitement vidéo",
  "Internship within Sonatrach – TRC, contributing to activities related to IT infrastructure and networks.":
    "Stage au sein de Sonatrach – TRC, avec une participation aux activités liées à l'infrastructure informatique et aux réseaux.",
  "Discovered and analyzed the company's network infrastructure.":
    "Découverte et analyse de l'infrastructure réseau de l'entreprise.",
  "Observed and worked with network equipment.":
    "Observation et manipulation d'équipements réseau.",
  "Studied routing mechanisms and analyzed routing tables.":
    "Étude des mécanismes de routage et analyse des tables de routage.",
  "Participated in activities related to database management.":
    "Participation aux activités liées à la gestion des bases de données.",
  "Computer Networking": "Réseaux informatiques",
  "Network Administration": "Administration réseau",
  "Enterprise IT Infrastructure": "Infrastructure informatique d'entreprise",
  experience: "expérience",
  "Explore the code behind the work.": "Explorez le code derrière ces projets.",
  "GitHub contribution activity": "Activité de contributions GitHub",
  "GitHub contributions for this year": "Contributions GitHub de cette année",
  "GitHub contributions could not be loaded.":
    "Les contributions GitHub n'ont pas pu être chargées.",
  "Loading contributions...": "Chargement des contributions...",
  Loading: "Chargement",
  Unavailable: "Indisponible",
  connected: "connecté",
  "Less to more": "De moins à plus",
  Less: "Moins",
  More: "Plus",
  Mon: "Lun",
  Wed: "Mer",
  Fri: "Ven",
  "Visit GitHub profile": "Voir le profil GitHub",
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
  "Copy email address": "Copier l'adresse e-mail",
  Copied: "Copié",
  "Choose a channel to start the conversation.":
    "Choisissez un canal pour commencer la conversation.",
  "View details": "Voir les détails",
  Featured: "À la une",
  "Explore project": "Explorer le projet",
  "Live Demo": "Démo en ligne",
  "Discover more about Parkora": "Découvrir plus sur Parkora",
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
  Languages: "Langages",
  Frontend: "Frontend",
  Backend: "Backend",
  Mobile: "Mobile",
  Databases: "Bases de données",
  "DevOps & Tools": "Outils",
  "Operating Systems": "Systèmes d'exploitation",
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
  "Parkora – Intelligent Parking Management System":
    "Parkora – Système intelligent de gestion du stationnement",
  "An intelligent parking management system that automates parking-space detection and occupancy monitoring.":
    "Un système intelligent de gestion du stationnement qui automatise la détection des places et le suivi de leur occupation.",
  "Final-year project (team of two) – Computer vision-based smart parking system":
    "Projet de fin d'études (en binôme) – Système de stationnement intelligent basé sur la vision par ordinateur",
  "Parkora is a full-stack intelligent parking management solution designed to automate parking-space detection and simplify occupancy monitoring through computer vision.":
    "Parkora est une solution full-stack de gestion intelligente du stationnement, conçue pour automatiser la détection des places disponibles et faciliter leur suivi grâce à la vision par ordinateur.",
  "The system processes camera feeds to analyze parking-space occupancy using YOLOv8. Detection results are transmitted to the backend to update parking availability information and make it accessible through the application's different interfaces.":
    "Le système exploite les flux vidéo de caméras pour analyser l'occupation des places de stationnement à l'aide de YOLOv8. Les résultats de détection sont transmis au backend afin de mettre à jour les informations de disponibilité et de les rendre accessibles aux différentes interfaces de l'application.",
  "The solution consists of two complementary interfaces: a mobile application that allows users to locate parking areas, check availability on a map and view detailed parking layouts; and a web-based management dashboard that provides parking operators with a centralized view of occupancy, camera feeds and usage statistics.":
    "La solution s'articule autour de deux interfaces complémentaires : une application mobile permettant aux utilisateurs de localiser les parkings, consulter leur disponibilité sur une carte et visualiser le plan détaillé des places ; et une interface web destinée aux gestionnaires, offrant une vue centralisée sur l'occupation du parking, les flux des caméras et les statistiques de fréquentation.",
  "Smart Parking / Computer Vision / Full Stack Development":
    "Stationnement intelligent / Vision par ordinateur / Développement full-stack",
  "Automatically detecting parking-space availability from camera feeds.":
    "Détecter automatiquement la disponibilité des places de stationnement à partir des flux des caméras.",
  "A YOLOv8-based system that analyzes parking occupancy and provides the results through a backend and complementary user interfaces.":
    "Un système basé sur YOLOv8 qui analyse l'occupation du parking et transmet les résultats via un backend et des interfaces utilisateur complémentaires.",
  "Camera feeds are analyzed to detect occupancy, detection results are sent to the backend and availability information is exposed to the mobile and web interfaces.":
    "Les flux des caméras sont analysés pour détecter l'occupation, les résultats sont envoyés au backend et les informations de disponibilité sont mises à disposition des interfaces mobile et web.",
  "Automatic vehicle detection and parking-space occupancy analysis from camera feeds using YOLOv8.":
    "Détection automatique des véhicules et analyse de l'occupation des places à partir des flux vidéo des caméras avec YOLOv8.",
  "Parking availability monitoring with a distinction between free and occupied spaces.":
    "Suivi de la disponibilité des places avec distinction entre places libres et occupées.",
  "Mobile application featuring an interactive map to locate parking areas and check availability.":
    "Application mobile avec carte interactive permettant de localiser les parkings et consulter leur disponibilité.",
  "Detailed parking layout displaying individual spaces and their occupancy status.":
    "Plan détaillé du parking affichant individuellement les places et leur état d'occupation.",
  "Live camera feed interface with visual overlays showing detection results.":
    "Visualisation des flux caméra en direct avec superposition des résultats de détection.",
  "Management dashboard displaying occupancy indicators, statistics and parking information.":
    "Tableau de bord gestionnaire présentant les indicateurs d'occupation, les statistiques et les informations du parking.",
  "Reservation management and monitoring through the management interface.":
    "Gestion et suivi des réservations depuis l'interface de gestion.",
  "Integration of a computer vision system based on Python and YOLOv8 to automate parking-space occupancy detection.":
    "Intégration d'un système de vision par ordinateur basé sur Python et YOLOv8 pour automatiser la détection de l'occupation des places.",
  "Full-stack architecture connecting video processing, a FastAPI backend, MongoDB database and multiple user interfaces.":
    "Architecture full-stack reliant le traitement vidéo, une API backend FastAPI, une base de données MongoDB et plusieurs interfaces utilisateur.",
  "Real-time communication using WebSockets to transmit information between system components.":
    "Communication temps réel via WebSockets pour la transmission des informations entre les composants du système.",
  "Cross-platform mobile application developed with React Native, Expo and TypeScript.":
    "Développement d'une application mobile multiplateforme avec React Native, Expo et TypeScript.",
  "Web-based management interface developed with React, Vite and TypeScript.":
    "Développement d'une interface web de gestion avec React, Vite et TypeScript.",
  "Unified solution combining intelligent detection, data visualization and parking management within a single ecosystem.":
    "Conception d'une solution réunissant détection intelligente, visualisation des données et gestion du stationnement au sein d'un même écosystème.",
  "Reliably detecting parking-space occupancy from camera images and associating detected vehicles with their corresponding spaces.":
    "Détection fiable de l'occupation des places à partir des images des caméras et association des véhicules aux emplacements correspondants.",
  "Maintaining consistent transmission of detection results between the video-processing system, backend and user interfaces.":
    "Transmission cohérente des résultats de détection entre le système de traitement vidéo, le backend et les interfaces utilisateur.",
  "Updating availability information to keep the parking occupancy representation current.":
    "Actualisation des disponibilités afin de maintenir une représentation à jour de l'occupation du parking.",
  "Integrating multiple technologies and independent components into a coherent architecture.":
    "Intégration de plusieurs technologies et composants indépendants dans une architecture cohérente.",
  "Displaying camera feeds, detection results and parking availability indicators simultaneously in the management interface.":
    "Visualisation simultanée des flux vidéo, des détections et des indicateurs de disponibilité dans l'interface de gestion.",
  "FurnishUp – Furniture Marketplace": "FurnishUp – Marketplace de meubles",
  "A full-stack furniture marketplace covering the whole buying and selling cycle: catalogue, cart, checkout, seller space, admin back office and an AI assistant connected to the database.":
    "Une marketplace de meubles full-stack couvrant tout le cycle d'achat et de vente : catalogue, panier, commande, espace vendeur, back-office administrateur et assistant IA connecté à la base de données.",
  "FurnishUp is a full-stack marketplace dedicated to buying and selling new and second-hand furniture. Designed and built as a university project, it was taken from UML modelling through to an application deployed online, with a React frontend, an Express REST API and a MongoDB database.":
    "FurnishUp est une marketplace full-stack dédiée à l'achat et à la vente de meubles neufs et d'occasion. Conçue et réalisée dans le cadre d'un projet universitaire, elle a été menée de la modélisation UML jusqu'à une application déployée en ligne, avec un frontend React, une API REST Express et une base de données MongoDB.",
  "The goal was to bring three roles together on one platform. Visitors browse the catalogue and fill a cart without creating an account, registered users can both buy and sell, and an administrator reviews every listing before it goes live, then tracks activity from a dashboard.":
    "L'objectif était de réunir trois rôles sur une même plateforme. Les visiteurs parcourent le catalogue et remplissent un panier sans créer de compte, les utilisateurs inscrits peuvent à la fois acheter et vendre, et un administrateur vérifie chaque annonce avant sa mise en ligne, puis suit l'activité depuis un tableau de bord.",
  "An assistant powered by Google Gemini completes the experience: it turns a question written in natural language into a MongoDB query and replies with real products from the catalogue, displayed directly in the chat.":
    "Un assistant propulsé par Google Gemini complète l'expérience : il traduit une question en langage naturel en requête MongoDB et répond avec de vrais produits du catalogue, affichés directement dans la conversation.",
  "Letting individuals sell furniture online while keeping control over what is published, and following orders that can contain products from several sellers.":
    "Permettre aux particuliers de vendre des meubles en ligne tout en gardant le contrôle sur ce qui est publié, et suivre des commandes pouvant contenir des produits de plusieurs vendeurs.",
  "A marketplace where a single account is enough to buy and sell, with admin approval of listings, shipping tracked product by product and an AI assistant to search the catalogue.":
    "Une marketplace où un seul compte suffit pour acheter et vendre, avec validation des annonces par l'administrateur, expédition suivie produit par produit et assistant IA pour interroger le catalogue.",
  "Catalogue organised by room, with name search and detailed product pages: photos, dimensions, material, colour, condition, discounted price and customer reviews.":
    "Catalogue organisé par pièce, avec recherche par nom et fiches produit détaillées : photos, dimensions, matériau, couleur, état, prix réduit et avis clients.",
  "Cart available without an account, then automatically merged with the saved cart after login.":
    "Panier accessible sans compte, puis fusionné automatiquement avec le panier enregistré après la connexion.",
  "Instant purchase or multi-step checkout: delivery address, payment form and order review.":
    "Achat immédiat ou commande en plusieurs étapes : adresse de livraison, formulaire de paiement et récapitulatif.",
  "Seller space to publish and edit listings with up to four photos, follow their approval and manage sales.":
    "Espace vendeur pour publier et modifier des annonces avec jusqu'à quatre photos, suivre leur validation et gérer les ventes.",
  "Order tracking from pending to confirmed to shipped, with a purchase history for each customer.":
    "Suivi des commandes, de l'attente à la confirmation puis à l'expédition, avec un historique d'achats pour chaque client.",
  "Admin back office: listing approval, management of products, users and orders, and charts showing activity, revenue and the 5% commission on third-party sales.":
    "Back-office administrateur : validation des annonces, gestion des produits, des utilisateurs et des commandes, et graphiques présentant l'activité, les revenus et la commission de 5 % sur les ventes des autres vendeurs.",
  "AI assistant that explains how the site works and suggests products matching the request.":
    "Assistant IA qui explique le fonctionnement du site et propose des produits correspondant à la demande.",
  "Complete UML design before development: use case, sequence, class and state diagrams.":
    "Conception UML complète avant le développement : diagrammes de cas d'utilisation, de séquence, de classes et d'états-transitions.",
  "REST API structured around three Mongoose models (users, products, orders), with JWT authentication and passwords hashed with bcrypt.":
    "API REST structurée autour de trois modèles Mongoose (utilisateurs, produits, commandes), avec authentification JWT et mots de passe hachés avec bcrypt.",
  "Generative AI connected to the application's data, not just a text chatbot.":
    "IA générative reliée aux données de l'application, et pas un simple chatbot textuel.",
  "Application deployed online: frontend on Vercel, API on Render and database on MongoDB Atlas.":
    "Application déployée en ligne : frontend sur Vercel, API sur Render et base de données sur MongoDB Atlas.",
  "Keeping the cart consistent between the browser and the database when a visitor logs in, without losing or duplicating items.":
    "Garder un panier cohérent entre le navigateur et la base de données lorsqu'un visiteur se connecte, sans perdre ni dupliquer d'articles.",
  "Handling multi-seller orders: each product is shipped separately, and the order only becomes shipped once every item has been sent.":
    "Gérer les commandes multi-vendeurs : chaque produit est expédié séparément, et la commande ne passe à l'état « Envoyée » qu'une fois tous les articles envoyés.",
  "Turning the AI model's answers into usable queries: describing the data schema in the prompt, extracting the generated query and filtering out dangerous operations before running it.":
    "Transformer les réponses du modèle d'IA en requêtes exploitables : décrire le schéma de données dans le prompt, extraire la requête générée et filtrer les opérations dangereuses avant de l'exécuter.",
  "E-commerce / Full Stack Development":
    "E-commerce / Développement full-stack",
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
