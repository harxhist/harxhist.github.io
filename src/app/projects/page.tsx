import { DotMatrix } from "@/components/DotMatrix";
import { ProjectList } from "@/components/ProjectList";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Projects and open-source work by Harsh Rajput: AI Mind, Shorten and SuperPlane.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <Shell active="Projects">
      <section className="panel hero compact">
        <h1>
          <DotMatrix text="Projects" />
        </h1>
      </section>
      <section className="panel" aria-label="All projects">
        <ProjectList as="h2" />
      </section>
    </Shell>
  );
}
