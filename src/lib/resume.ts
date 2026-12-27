/** Content from the resume in `public/Harsh_resume.pdf`. Update both together. */

export type Job = {
  company: string;
  about?: string;
  url: string;
  role: string;
  dates: string;
  place: string;
  points: string[];
};

export const stats = [
  {
    value: "2,500+",
    label: "concurrent AI chat streams",
    context: "Prototype load test at AIastro.talk, 70ms p95 screen-load latency",
  },
  {
    value: "1,500+",
    label: "biometrics checked per minute",
    context: "Fraud-detection microservice at UIDAI",
  },
  {
    value: "137",
    label: "servers moved off static AWS keys",
    context: "IAM role-based access with automated rotation at Exotel",
  },
];

export const jobs: Job[] = [
  {
    company: "AIastro.talk",
    about: "AI astrology platform",
    url: "https://aiastro.talk",
    role: "Founding Engineer",
    dates: "Aug 2025 – Present",
    place: "Remote",
    points: [
      "Built a prepaid wallet in Go and PostgreSQL with idempotency keys, preventing double charges on retries.",
      "Engineered an LLM fallback chain (Vercel AI Gateway, Gemini, Groq) with automatic failover and OpenTelemetry.",
      "Deployed Apache APISIX as the single entry point, enforcing Google OAuth 2.0 login, route-level authorization, TLS termination and load balancing.",
      "Built real-time AI chat streaming over SSE; a prototype load test handled 2,500+ concurrent streams at 70ms p95 screen-load latency.",
      "Added per-request LLM cost limits and usage-based pricing, targeting a 90% gross margin.",
    ],
  },
  {
    company: "Exotel",
    url: "https://exotel.com",
    role: "Software Development Engineer\u00a01",
    dates: "Feb 2025 – Aug 2025",
    place: "Gurugram",
    points: [
      "Partnered with product, operations and infra teams to migrate an AI call-classification inference service.",
      "Owned onboarding infrastructure end to end, shortening developer setup from 4 weeks to 1 day with a Docker Compose stack unifying 11 microservices.",
      "Accelerated data recovery from 5 days to 30 minutes with a Go batch pipeline over PostgreSQL, AWS Athena and Elasticsearch.",
      "Secured SIP trunking infrastructure by rolling out IAM role-based access across 137 servers, replacing static AWS keys with automated rotation.",
    ],
  },
  {
    company: "UIDAI",
    about: "Unique Identification Authority of India",
    url: "https://uidai.gov.in",
    role: "Software Development Engineer\u00a01",
    dates: "Jul 2023 – Sep 2024",
    place: "Bangalore",
    points: [
      "Created a fraud-detection microservice with AI inference processing 1,500+ biometrics per minute.",
      "Produced fraud-detection events via Kafka for manual review and checks, enhancing fraud identification.",
      "Led the API gateway rollout, deploying Apache APISIX on Kubernetes for 9,000+ daily requests, protected by a Keycloak authorization plugin with JWT verification.",
      "Delivered an Operator Intervention Portal (React, MUI, TailwindCSS) that reduced manual workload, and worked with the operations team to shrink manual Dead Letter Queue processing.",
    ],
  },
];

export const education = {
  school: "Indian Institute of Technology, Kanpur",
  degree: "Bachelor of Technology",
  dates: "Jul 2018 – Jun 2023",
};

export const skills = [
  { group: "Languages & frameworks", items: ["Go", "TypeScript", "SQL", "Node.js", "React.js"] },
  { group: "Backend", items: ["REST APIs", "Microservices", "Agentic AI", "Vercel AI SDK"] },
  { group: "Infrastructure", items: ["AWS", "Docker", "CI/CD", "Prometheus", "Grafana"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "Redis"] },
];

export const achievements = [
  "Ranked in the top 0.5% of 11+ lakh engineering aspirants in JEE Advanced, and 1st in school in the board exams.",
  "Placed in the top 25% of 32,702 participants in Google Code Jam 2022.",
];

export const projects = [
  {
    title: "AI Mind",
    summary:
      "A RAG pipeline over a 2.5 GB multimodal vault, giving sub-second retrieval with citations. A Git hook re-indexes only what changed, through a SQLite job queue.",
    stack: ["Python", "Pinecone", "Gemini", "SQLite"],
    href: "/blog/engineered-ai-mind/",
    cta: "Read the write-up",
  },
  {
    title: "Shorten",
    summary:
      "A Go web crawler with an LLM summarizer: put sh10.in/ in front of a URL to get a summary. Runs on AWS EC2 Auto Scaling Groups provisioned with Terraform.",
    stack: ["Go", "Groq", "Terraform", "AWS", "Prometheus"],
    href: "/projects/shorten/",
    cta: "Read the details",
    external: { href: "https://sh10.in", label: "Open Shorten" },
  },
  {
    title: "SuperPlane",
    summary:
      "Open-source work on a multi-agent software-factory platform. Earned $1,000 in bounties and gigs integrating Claude, Cursor, LogFire and Google Cloud.",
    stack: ["Go", "TypeScript", "React", "Open source"],
    href: "/projects/cursor-integration-for-superplane/",
    cta: "Read about the Cursor integration",
    external: {
      href: "https://github.com/superplanehq/superplane/pulls?q=is%3Apr+state%3Amerged+author%3Aharxhist",
      label: "See merged pull requests",
    },
  },
];
