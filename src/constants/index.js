import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  python,
  hcl,
  osmosys,
  infosys,
  cast,
  fitness,
  dp900,
  a1,
  a2,
  a3,
} from "../assets";

export const profile = {
  name: "Vineet Singh",
  firstName: "Vineet",
  roles: "Full Stack Web, AI Enthusiast & iOS Dev",
  email: "vineet.chaudhary013@gmail.com",
  phone: "+91-7417443684",
  phoneHref: "tel:+917417443684",
  location: "Noida, Uttar Pradesh, India",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Noida,Uttar+Pradesh,India",
  socials: {
    github: "https://github.com/vineetsingh013",
    linkedin: "https://www.linkedin.com/in/vineetsingh013/",
  },
  education: {
    school: "Galgotias University",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    score: "CGPA: 8.8 / 10.00",
    period: "Oct 2021 - June 2025",
    location: "Noida, Uttar Pradesh",
  },
};

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "certifications",
    title: "Certifications",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full Stack Developer",
    icon: web,
  },
  {
    title: "Backend & API Developer",
    icon: backend,
  },
  {
    title: "iOS App Developer",
    icon: mobile,
  },
  {
    title: "Automation & Problem Solver",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

export const skillsSummary = [
  {
    category: "Languages",
    items: ["Java", "Python", "C#", "JavaScript", "SQL"],
  },
  {
    category: "Technologies & Tools",
    items: [
      "Git",
      "GitHub",
      "ASP.NET Core",
      "React.js",
      "Node.js",
      "Express.js",
      "SwiftUI",
      "REST APIs",
      "Docker",
      "Linux",
      "Postman",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Concepts",
    items: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "REST Architecture",
      "Software Testing",
      "SDLC",
    ],
  },
];

const experiences = [
  {
    title: "Graduate Engineer Trainee",
    company_name: "HCLTech",
    icon: hcl,
    iconBg: "#6c373a",
    date: "Aug 2025 - Present",
    location: "Noida",
    points: [
      "Automated deployment and system administration workflows using Bash scripting, improving operational efficiency across 7,000+ production RHEL servers.",
      "Debugged production issues by analyzing application logs, system behavior, and software dependencies while collaborating with engineering teams.",
      "Supported software deployments and cloud infrastructure across AWS and Azure environments, contributing to a 15% reduction in infrastructure costs.",
    ],
  },
  {
    title: "Associate Software Engineer Intern",
    company_name: "Osmosys Software Solutions",
    icon: osmosys,
    iconBg: "#486999",
    date: "Jan 2025 - July 2025",
    location: "Remote",
    points: [
      "Developed, tested, and maintained scalable RESTful APIs using ASP.NET Core and C#, implementing backend business logic and robust error handling.",
      "Optimized SQL queries and integrated Dapper ORM, improving database performance by 30% and significantly reducing API response times.",
      "Designed, implemented, tested, and integrated backend features within Agile Scrum teams, ensuring reliable software delivery.",
    ],
  },
  {
    title: "iOS Developer Intern",
    company_name: "Infosys",
    icon: infosys,
    iconBg: "#9a7d1d",
    date: "June 2024 - July 2024",
    location: "Mysore",
    points: [
      "Developed and integrated core features for a Library Management System using Swift, SwiftUI, and REST APIs following object-oriented programming principles.",
      "Implemented, tested, and integrated new application features within Agile Scrum sprints, contributing to 95% on-time delivery of software releases.",
      "Collaborated with cross-functional teams to improve application performance by 30% and reduce defects by 25%.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Vineet delivered our web platform ahead of schedule. Clean code, great communication and a real eye for detail. Highly recommended!",
    name: "Aarav Sharma",
    designation: "Product Lead",
    company: "TechNova",
    image: a1,
  },
  {
    testimonial:
      "Working with Vineet on our iOS app was a breeze. He understands both product and engineering, and the result looks stunning.",
    name: "Priya Verma",
    designation: "Founder",
    company: "AppCraft",
    image: a2,
  },
  {
    testimonial:
      "Vineet integrated AI features into our existing stack seamlessly. Smart, proactive and genuinely passionate about what he does.",
    name: "Rohan Mehta",
    designation: "CTO",
    company: "DataWorks",
    image: a3,
  },
];

export const projects = [
  {
    name: "CASTERCOM",
    slug: "castercom",
    tagline: "iOS app for the e-sports community",
    description:
      "An iOS application built with Swift and SwiftUI for the e-sports community, delivering real-time news, tournament updates, and interactive user experiences.",
    details:
      "CASTERCOM is a native iOS application designed for the e-sports community. It keeps players and fans connected to the games they love with real-time news, live tournament updates, and interactive features. Built with Swift and SwiftUI following the Model-View-ViewModel architecture, the app emphasizes usability, performance, and a responsive interface that feels great on every iPhone.",
    features: [
      "Real-time e-sports news and tournament updates",
      "Personalized alerts for favorite games and teams",
      "Interactive user experiences with responsive SwiftUI layouts",
      "REST API integration with clean networking layer",
      "Performance-focused with smooth, fluid animations",
    ],
    tags: [
      { name: "swift", color: "blue-text-gradient" },
      { name: "swiftui", color: "green-text-gradient" },
      { name: "rest api", color: "pink-text-gradient" },
    ],
    image: cast,
    status: "coming-soon",
    liveLink: null,
    source_code_link: "https://github.com/vineetsingh013",
    theme: {
      name: "esports",
      accent: "#e2b93b",
      accentSoft: "rgba(226, 185, 59, 0.12)",
      borderSoft: "rgba(226, 185, 59, 0.4)",
      gradientFrom: "#4a2326",
      gradientTo: "#9a7d1d",
      glow: "rgba(226, 185, 59, 0.35)",
    },
  },
  {
    name: "FITNESS BY OWN",
    slug: "fitness-by-own",
    tagline: "Full-stack fitness web application",
    description:
      "A full-stack fitness web application built with React.js, Node.js, and Express.js following REST architecture, with real-time exercise recommendations.",
    details:
      "Fitness By Own is a full-stack web application that helps users reach their fitness goals. Following REST architecture with React.js, Node.js, and Express.js, it integrates external APIs to deliver real-time exercise recommendations and keeps users engaged with dynamic content. A clean, responsive interface makes planning workouts simple from any device.",
    features: [
      "Full-stack React.js + Node.js + Express.js application",
      "REST architecture with clean, scalable API design",
      "External API integration for real-time exercise recommendations",
      "Dynamic content and personalized workout suggestions",
      "Responsive, mobile-friendly interface",
    ],
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "node", color: "green-text-gradient" },
      { name: "express", color: "pink-text-gradient" },
    ],
    image: fitness,
    status: "live",
    liveLink: "https://github.com/vineetsingh013",
    source_code_link: "https://github.com/vineetsingh013",
    theme: {
      name: "fitness",
      accent: "#4ade80",
      accentSoft: "rgba(74, 222, 128, 0.12)",
      borderSoft: "rgba(74, 222, 128, 0.4)",
      gradientFrom: "#064e3b",
      gradientTo: "#22c55e",
      glow: "rgba(74, 222, 128, 0.35)",
    },
  },
];

export const certifications = [
  {
    name: "Microsoft Certified: Azure Data Fundamentals",
    slug: "dp-900",
    shortName: "DP-900",
    tagline: "Foundational data concepts on Microsoft Azure",
    description:
      "Earned the Microsoft Azure Data Fundamentals certification, validating foundational knowledge of core data concepts and how they are implemented using Microsoft Azure data services. The certification covers relational and non-relational data, and analytics workloads on Azure.",
    details:
      "DP-900 is Microsoft's entry-level data certification that proves a working understanding of core data concepts — databases, data types, storage formats — and how Azure implements them. It covers how to describe core data concepts, how to work with relational and non-relational data on Azure, and how to describe analytics workloads such as data warehousing, real-time analytics, and data visualization with Power BI.",
    topics: [
      "Core data concepts: relational, non-relational and analytics data",
      "Relational data on Azure: Azure SQL, Azure Database for PostgreSQL & MySQL",
      "Non-relational data: Azure Cosmos DB, Blob & File Storage",
      "Analytics workloads: Azure Synapse Analytics, Azure Data Lake, Power BI",
    ],
    skills: [
      "Data modeling fundamentals",
      "Azure SQL and NoSQL services",
      "Data ingestion and storage",
      "Reporting & visualization concepts",
    ],
    tags: [
      { name: "azure", color: "blue-text-gradient" },
      { name: "data", color: "green-text-gradient" },
      { name: "dp-900", color: "pink-text-gradient" },
    ],
    issuer: "Microsoft",
    date: "2025",
    image: dp900,
    status: "issued",
    credentialLink: null,
    theme: {
      name: "cloud",
      accent: "#60a5fa",
      accentSoft: "rgba(96, 165, 250, 0.12)",
      borderSoft: "rgba(96, 165, 250, 0.4)",
      gradientFrom: "#172554",
      gradientTo: "#3b82f6",
      glow: "rgba(96, 165, 250, 0.35)",
    },
  },
];

export { services, technologies, experiences, testimonials };