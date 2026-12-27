import { Blog, Cv, Home, Person, ProjectsPage, Social } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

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

const home: Home = {
  path: "/",
  image: "/og.png",
  label: "Home",
  title: `${person.name} – ${person.role}`,
  description:
    "Backend engineer specializing in distributed systems and high-throughput infrastructure.",
  headline: <>Building bridges with code</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Shorten</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured project
        </Text>
      </Row>
    ),
    href: "/projects/shorten",
  },
  subline: (
    <>Backend engineer specializing in distributed systems and high-throughput infrastructure.</>
  ),
};

const cv: Cv = {
  path: "/cv",
  label: "CV",
  title: `CV – ${person.name}`,
  description: `Experience, skills and education of ${person.name}, ${person.role} in ${person.location}`,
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
        Backend engineer specializing in distributed systems and high-throughput infrastructure, with
        experience building large-scale platforms at UIDAI (serving 1.42B citizens), Exotel, and a
        bootstrapped AI SaaS. Expertise in Go, PostgreSQL, Redis and AWS, with a focus on cloud-native
        services. Open to remote and relocation.
      </>
    ),
  },
  work: {
    display: true, 
    title: "Work Experience",
    // Keep in step with public/Harsh_resume.pdf
    experiences: [
      {
        company: "AIastro.talk",
        timeframe: "Aug 2025 – Present",
        role: "Founding Engineer, Remote",
        achievements: [
          "Built a prepaid wallet in Go and PostgreSQL with idempotency keys, preventing double charges on retries.",
          "Engineered an LLM fallback chain (Vercel AI Gateway, Gemini, Groq) with automatic failover and OpenTelemetry.",
          "Deployed Apache APISIX as the single entry point, enforcing Google OAuth 2.0 login, route-level authorization, TLS termination and load balancing.",
          "Built real-time AI chat streaming over SSE; a prototype load test handled 2,500+ concurrent streams at 70ms p95 screen-load latency.",
          "Added per-request LLM cost limits and usage-based pricing, targeting a 90% gross margin.",
        ],
      },
      {
        company: "Exotel",
        timeframe: "Feb 2025 – Aug 2025",
        role: "Software Development Engineer 1, Gurugram",
        achievements: [
          "Partnered with product, operations and infra teams to migrate an AI call-classification inference service.",
          "Owned onboarding infrastructure end to end, shortening developer setup from 4 weeks to 1 day with a Docker Compose stack unifying 11 microservices.",
          "Accelerated data recovery from 5 days to 30 minutes with a Go batch pipeline over PostgreSQL, AWS Athena and Elasticsearch.",
          "Secured SIP trunking infrastructure by rolling out IAM role-based access across 137 servers, replacing static AWS keys with automated rotation.",
        ],
      },
      {
        company: "Unique Identification Authority of India",
        timeframe: "Jul 2023 – Sep 2024",
        role: "Software Development Engineer 1, Bangalore",
        achievements: [
          "Created a fraud-detection microservice with AI inference processing 1,500+ biometrics per minute.",
          "Produced fraud-detection events via Kafka for manual review and checks, enhancing fraud identification.",
          "Led the API gateway rollout, deploying Apache APISIX on Kubernetes for 9,000+ daily requests, protected by a Keycloak authorization plugin with JWT verification.",
          "Delivered an Operator Intervention Portal (React, MUI, TailwindCSS) that reduced manual workload, and worked with the operations team to shrink manual Dead Letter Queue processing.",
        ],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      {
        name: "Indian Institute of Technology, Kanpur",
        description: <>Bachelor of Technology, Jul 2018 – Jun 2023</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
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
  achievements: {
    title: "Achievements",
    items: [
      "Ranked in the top 0.5% of 11+ lakh engineering aspirants in JEE Advanced, and 1st in school in the board exams.",
      "Placed in the top 25% of 32,702 participants in Google Code Jam 2022.",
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

export { person, social, home, cv, blog, projects };
