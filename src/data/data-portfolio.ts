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
  linkedinUrl: "https://www.linkedin.com/in/mohammed-trad-khodja/",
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

export const projects: Project[] = [
  {
    id: "parkora",
    title: "Parkora – Intelligent Parking Management System",
    description:
      "A smart parking platform that detects free spaces from a camera feed and shows them live in a mobile app, with online reservation and a management back office.",
    longDescription: [
      "Parkora is a smart parking platform that shows drivers which spaces are free before they arrive. A camera films the car park, a computer vision model determines the state of each space, and the result appears live on a map and on an interactive plan of the car park.",
      "The platform brings three roles together. Drivers find, reserve and navigate to a car park from the mobile app. Managers supervise their own car park, its reservations and its live video from a web back office. The administrator creates the car parks and manages manager and client accounts.",
      "The approach relies on a camera rather than a sensor in every space: one video feed covers many spaces, and a new car park is added by outlining its spaces on an image, without changing the server or the mobile app.",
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
      "OpenCV",
      "MongoDB",
      "WebSockets",
      "JWT",
    ],
    category: "Smart Parking / Computer Vision / Full Stack Development",
    image: "/assets/projects/parkora-cover-final.png",
    featured: true,
    websiteUrl: "https://parkoravitrinesite.vercel.app/",
    websiteLabel: "Discover more about Parkora",
    problem:
      "Drivers look for a space without knowing what is available, managers have no real-time view of their car park, and solutions based on physical sensors require costly installation work for every space.",
    solution:
      "A camera-based system that detects occupancy automatically, shares it live with drivers and gives managers a single tool to supervise their car park and its reservations.",
    howItWorks:
      "YOLOv8 locates the vehicles in the image, then a geometric test checks which spaces they occupy. The FastAPI server combines these results with current reservations and sends the state of each space (free, occupied or reserved) to the app over WebSocket.",
    keyFeatures: [
      "Interactive map of car parks and a list of nearby ones sorted using the driver's position.",
      "Live plan of the car park, with each space shown as free, occupied or reserved.",
      "Reservation by time slot, with the space chosen directly on the plan, plus tracking, history and cancellation.",
      "Favourite car parks and directions to the entrance through Google Maps.",
      "Manager area: live video with detection results overlaid, statistics, reservations, opening hours and rates.",
      "Administrator area to create car parks, assign managers and manage client accounts.",
    ],
    highlights: [
      "Complete chain built end to end, from the camera image to the driver's phone.",
      "One WebSocket channel per car park, so each update only reaches the users viewing it.",
      "Resilient live display: the server keeps the last known state and the app reconnects automatically.",
      "Protected access: JWT authentication, separate administrator and manager areas, and a secret key for data sent by the detection module.",
      "Interactive OpenCV tool for outlining each space in four clicks, adapted to the camera's perspective.",
    ],
    challenges: [
      "Training a YOLO model on miniature cars so that the system could be tested on a scale model, where vehicles look different from those in standard datasets.",
      "Assigning each vehicle to the right space despite perspective: its bounding box can overlap several spaces, so both its centre and its ground contact point are tested against each outlined area.",
      "Keeping detection live on standard hardware by analysing one frame in five and reusing the last result in between.",
      "Preventing double bookings by checking that time slots do not overlap before confirming a reservation.",
    ],
  },
  {
    id: "btb-basketball",
    title: "BTB – Basketball Club Management Platform",
    description:
      "A bilingual website and member area for a basketball club in Béjaïa: online registration, matches, training sessions, player files, payments and finances, with access adapted to each role.",
    longDescription: [
      "BTB is a full-stack web application for Basketball Team Béjaïa, a club with teams from under-9s to veterans. It was developed as a team project and combines a public website with a private member area.",
      "The public site presents upcoming matches, open training sessions and age categories, and lets new players register online. Once their request is approved by the club's board, they get access to the member area.",
      "The member area adapts to ten roles, from president and treasurer to coach and player. Each person only sees the pages and data they need, and these rules are enforced on the server and in the database, not only in the interface.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Zod",
      "Recharts",
      "jsPDF",
    ],
    category: "Sports Club Management / Full Stack Development",
    image: "/assets/projects/btb-basketball-cover.webp",
    websiteUrl: "https://basket-ball-team-bejaia.vercel.app/",
    problem:
      "A club has to handle registrations, medical forms, schedules and fees paid in instalments for many age groups, while keeping its players' personal data private.",
    solution:
      "A single platform where families register online, the board approves requests and tracks payments, coaches plan sessions, and players follow their schedule and their file.",
    howItWorks:
      "Next.js renders the pages and handles sensitive actions through server routes that check the session, the role and the submitted data. Supabase provides authentication, the PostgreSQL database and private file storage, protected by row-level security rules.",
    keyFeatures: [
      "Online registration with the age category calculated automatically, parent details required for minors and a PDF form ready to print.",
      "Approval of new players by the board, with a file tracking the documents each player has submitted.",
      "Match and training calendars, recurring sessions and a choice of which sessions appear on the public home page.",
      "Payments in one or several instalments, with status tracking and PDF export.",
      "Finance dashboard with charts showing amounts collected, amounts due and the breakdown by category.",
      "Notifications sent to the players and staff concerned when a match, a session or a payment is recorded.",
    ],
    highlights: [
      "Interface available in French and Arabic, including a full right-to-left layout.",
      "Permissions enforced at two levels: in the server routes and through PostgreSQL row-level security.",
      "Private documents served through temporary signed links instead of public addresses.",
      "Responsive design with light and dark modes.",
    ],
    challenges: [
      "Preventing members from changing their own role or approving themselves, since row-level rules do not filter columns: a database trigger checks every profile update.",
      "Making sure a double click never records two instalments, by updating a payment only if it has not changed in the meantime.",
      "Keeping dates, times and names readable when French, Arabic and numbers are mixed in a right-to-left page.",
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
];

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
