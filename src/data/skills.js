import {
  FiCpu,
  FiActivity,
  FiUploadCloud
} from "react-icons/fi"

import {
  FaReact ,
  FaMobileAlt,
  FaServer,
  FaDatabase,
  FaTools,
} from "react-icons/fa"

export const skills = [
  {
    label: "Frontend",
    icon: FaReact,
    tags: [
      "React JS",
      "TypeScript",
      "Redux",
      "Zustand",
      "Context API",
      "React Hooks",
      "Recharts"
    ]
  },
  {
    label: "Mobile",
    icon: FaMobileAlt,
    tags: [
      "React Native",
      "Expo",
      "iOS",
      "Android",
      "Cross-platform UX"
    ]
  },
  {
    label: "Backend",
    icon: FaServer,
    tags: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "Django REST"
    ]
  },
  {
    label: "Database",
    icon: FaDatabase,
    tags: [
      "PostgreSQL",
      "MySQL"
    ]
  },
  {
    label: "Tools",
    icon: FaTools,
    tags: [
      "Git",
      "GitHub",
      "postman",
      "JIRA",
      "Agile/Scrum",
      "VS Code"
    ]
  },
   {
    label: "Concepts",
    icon: FiCpu,
    tags: [
      "SaaS Architecture",
      "RBAC",
      "Lazy Loading",
      "Memoization",
      "SPA"
    ]
  },
  
  {
    label: "DevOps & Deployment",
    icon: FiUploadCloud,
    tags: [
      "Docker (basic)",
      "CI/CD Pipelines",
      "Vercel / Netlify",
      "Render / Railway",
      "Environment Management"
    ]
  },
  {
    label: "Performance Optimization",
    icon: FiActivity,
    tags: [
      "Code Splitting",
      "Lazy Loading",
      "Memoization",
      "API Optimization",
      "Caching Strategies"
    ]
  }
]