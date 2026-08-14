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
  threejs,
  studio,
  indie,
  startup,
  p1,
  p2,
  p3,
  p4,
  a1,
  a2,
  a3,
} from "../assets";

export const profile = {
  name: "Vineet Singh",
  firstName: "Vineet",
  roles: "Full Stack Web, AI Enthusiast & iOS Dev",
  tagline:
    "I build web applications, AI solutions <br className='sm:block hidden' /> and native iOS apps",
  email: "vineetchaudhary0103@gmail.com",
  socials: {
    github: "https://github.com/vineetsingh013",
    linkedin: "https://linkedin.com/in/vineetsingh013",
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
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full Stack Web Developer",
    icon: web,
  },
  {
    title: "AI & Machine Learning",
    icon: backend,
  },
  {
    title: "iOS App Developer",
    icon: mobile,
  },
  {
    title: "Problem Solver",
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
    name: "Three JS",
    icon: threejs,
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

const experiences = [
  {
    title: "Full Stack & AI Developer",
    company_name: "Freelance",
    icon: studio,
    iconBg: "#6c373a",
    date: "2026 - Present",
    points: [
      "Building end-to-end web applications and AI-powered features for clients across industries.",
      "Collaborating with designers and product owners to ship polished, responsive experiences.",
      "Integrating large language models and intelligent features into production systems.",
      "Contributing to open source projects focused on AI tooling and developer experience.",
    ],
  },
  {
    title: "iOS App Developer",
    company_name: "Independent",
    icon: indie,
    iconBg: "#486999",
    date: "2025 - 2026",
    points: [
      "Designed and shipped native iOS apps with Swift and Flutter, from concept to App Store.",
      "Implemented clean architecture, offline-first storage and delightful micro-interactions.",
      "Iterated on app store screenshots and release notes to improve discoverability.",
    ],
  },
  {
    title: "Web Developer Intern",
    company_name: "Startup",
    icon: startup,
    iconBg: "#9a7d1d",
    date: "2024",
    points: [
      "Built responsive user interfaces and REST APIs while learning industry best practices.",
      "Collaborated with cross-functional teams to deliver features on tight timelines.",
      "Participated in code reviews and adopted modern frontend tooling.",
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

const projects = [
  {
    name: "AI Chat Assistant",
    description:
      "A smart conversational assistant powered by large language models with streaming responses, memory and rich tool support.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "ai/ml",
        color: "green-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
    ],
    image: p1,
    source_code_link: "https://github.com/vineetsingh013",
  },
  {
    name: "Fitness Tracker App",
    description:
      "A mobile fitness companion for tracking workouts, steps and goals with rich charts, streaks and smart reminders.",
    tags: [
      {
        name: "flutter",
        color: "blue-text-gradient",
      },
      {
        name: "firebase",
        color: "green-text-gradient",
      },
      {
        name: "ios",
        color: "pink-text-gradient",
      },
    ],
    image: p2,
    source_code_link: "https://github.com/vineetsingh013",
  },
  {
    name: "E-Commerce Platform",
    description:
      "A full stack e-commerce store with carts, secure payments, an admin dashboard and real-time inventory tracking.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: p3,
    source_code_link: "https://github.com/vineetsingh013",
  },
  {
    name: "Task Manager Dashboard",
    description:
      "A collaborative task management dashboard with kanban boards, team invites, analytics and progress insights.",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "redux",
        color: "green-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
    ],
    image: p4,
    source_code_link: "https://github.com/vineetsingh013",
  },
];

export { services, technologies, experiences, testimonials, projects };