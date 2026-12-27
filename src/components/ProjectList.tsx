import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/lib/resume";

export function ProjectList({ as: Title = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <ul className="stack">
      {projects.map((project) => (
        <li key={project.title} className="card project">
          <Title>{project.title}</Title>
          <p>{project.summary}</p>
          <ul className="tags" aria-label="Built with">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="actions">
            <Link href={project.href}>{project.cta}</Link>
            {project.external && (
              <a href={project.external.href}>
                {project.external.label} <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
