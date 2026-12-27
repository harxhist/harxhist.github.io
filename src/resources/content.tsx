import { Blog, Cv, Person, ProjectsPage, Social } from "@/types";

const person: Person = {
  firstName: "Harsh",
  lastName: "Rajput",
  name: "Harsh Rajput",
  role: "Backend Engineer",
  avatar: "/images/avatar.jpg",
  email: "harxhist@gmail.com",
  location: "Bangalore, India",
  languages: ["English", "Hindi"],
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/harxhist",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/harxhist",
    essential: true,
  },
  {
    name: "Twitter",
    icon: "twitter",
    link: "https://www.x.com/harxhist",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Resume",
    icon: "document",
    link: "/Harsh_resume.pdf",
    essential: true,
  },
];

const cv: Cv = {
  path: "/",
  label: "CV",
  title: `${person.name} – ${person.role}`,
  description:
    "Backend engineer specializing in distributed systems and high-throughput infrastructure.",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/harxhist/15min",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I build high-throughput distributed systems with Go, PostgreSQL and AWS.
      </>
    ),
  },
  work: {
    display: true, 
    title: "Experience",
    // Short version of public/Harsh_resume.pdf
    experiences: [
      {
        company: "AIastro.talk",
        timeframe: "Aug 2025 – Present",
        role: "Founding Engineer, Remote",
      },
      {
        company: "Exotel",
        timeframe: "Feb 2025 – Aug 2025",
        role: "Software Development Engineer 1, Gurugram",
      },
      {
        company: "Unique Identification Authority of India",
        timeframe: "Jul 2023 – Sep 2024",
        role: "Software Development Engineer 1, Bangalore",
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Indian Institute of Technology, Kanpur",
        description: <>Bachelor of Technology, Jul 2018 – Jun 2023</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Skills",
    skills: [
      {
        title: "Languages & Frameworks",
        tags: [
          { name: "Go", icon: "golang" },
          { name: "TypeScript", icon: "typescript" },
          { name: "SQL" },
          { name: "Node.js", icon: "nodejs" },
          { name: "React.js", icon: "react" },
        ],
      },
      {
        title: "Backend",
        tags: [
          { name: "REST APIs" },
          { name: "Microservices" },
          { name: "Agentic AI" },
          { name: "Vercel AI SDK" },
        ],
      },
      {
        title: "Infrastructure",
        tags: [
          { name: "AWS", icon: "aws" },
          { name: "Docker", icon: "docker" },
          { name: "CI/CD" },
          { name: "Prometheus", icon: "prometheus" },
          { name: "Grafana", icon: "grafana" },
        ],
      },
      {
        title: "Data",
        tags: [
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "MySQL", icon: "mysql" },
          { name: "Redis", icon: "redis" },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Blog",
  description: `Notes on systems, memory, and things I build — by ${person.name}`,
};

const projects: ProjectsPage = {
  path: "/projects",
  label: "Projects",
  title: "Projects",
  description: `Projects and open-source work by ${person.name}`,
};

export { person, social, cv, blog, projects };
