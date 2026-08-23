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
} from "../types/portfolio";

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
