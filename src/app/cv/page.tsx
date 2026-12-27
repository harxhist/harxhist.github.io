import { DotMatrix } from "@/components/DotMatrix";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/metadata";
import { achievements, education, jobs, skills } from "@/lib/resume";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "CV",
  description: `Experience, skills and education of ${site.name}, ${site.role.toLowerCase()}.`,
  path: "/cv/",
});

export default function CvPage() {
  return (
    <Shell active="CV">
      <section className="panel hero compact">
        <h1>
          <DotMatrix text="CV" />
        </h1>
        <div className="hero-foot">
          <p className="lead">{site.summary}</p>
          <p className="buttons">
            <a className="button primary" href={site.resume}>
              Download PDF
            </a>
            <a className="button" href={site.call}>
              Book a call
            </a>
          </p>
        </div>
      </section>

      <section className="panel" aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <ol className="stack">
          {jobs.map((job) => (
            <li key={job.company} className="card job">
              <div>
                <h3>{job.role}</h3>
                <p>
                  <a href={job.url}>{job.company}</a>
                </p>
                {job.about && <small>{job.about}</small>}
                <small>{job.dates}</small>
                <small>{job.place}</small>
              </div>
              <ul className="points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel" aria-labelledby="skills">
        <h2 id="skills">Technical skills</h2>
        <dl className="skills">
          {skills.map(({ group, items }) => (
            <div key={group} className="card">
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="split even">
        <section className="panel" aria-labelledby="education">
          <h2 id="education">Education</h2>
          <div className="card job-short">
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <small>{education.dates}</small>
          </div>
        </section>
        <section className="panel" aria-labelledby="achievements">
          <h2 id="achievements">Achievements</h2>
          <ul className="card points">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </Shell>
  );
}
