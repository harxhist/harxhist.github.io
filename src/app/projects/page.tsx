import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { baseURL, cv, person, projects } from "@/resources";
import { Projects } from "@/components/projects/Projects";

export async function generateMetadata() {
  return Meta.generate({
    title: projects.title,
    description: projects.description,
    baseURL: baseURL,
    image: "/og.png",
    path: projects.path,
  });
}

export default function ProjectsPage() {
  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={projects.path}
        title={projects.title}
        description={projects.description}
        image={"/og.png"}
        author={{
          name: person.name,
          url: `${baseURL}${cv.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" marginLeft="24">
        {projects.title}
      </Heading>
      <Projects />
    </Column>
  );
}
