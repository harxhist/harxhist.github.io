import Link from "next/link";
import { DotMatrix } from "@/components/DotMatrix";
import { JsonLd } from "@/components/JsonLd";
import { PostList } from "@/components/PostList";
import { ProjectList } from "@/components/ProjectList";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/metadata";
import { jobs, stats } from "@/lib/resume";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default function Home() {
  return (
    <Shell active="Home">
      <JsonLd
        data={{
          "@type": "Person",
          name: site.name,
          url: site.url,
          jobTitle: site.role,
          sameAs: [site.github, site.linkedin, site.x],
        }}
      />
      <section className="panel hero">
        <h1>
          <DotMatrix text={site.name} />
        </h1>
        <div className="hero-foot">
          <p className="lead">{site.summary}</p>
          <div>
            <p className="where">
              {site.location}
              <br />
              {site.availability}
            </p>
            <p className="buttons">
              <a className="button primary" href={site.resume}>
                Get resume
              </a>
              <a className="button" href={site.call}>
                Book a call
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="panel" aria-labelledby="scale">
        <h2 id="scale">Built for load</h2>
        <ul className="stats">
          {stats.map((stat) => (
            <li key={stat.value} className="card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              <small>{stat.context}</small>
            </li>
          ))}
        </ul>
      </section>

      <div className="split">
        <section className="panel" aria-labelledby="experience">
          <h2 id="experience">Experience</h2>
          <ul className="stack">
            {jobs.map((job) => (
              <li key={job.company} className="card job-short">
                <h3>{job.role}</h3>
                <p>{job.company}</p>
                <small>
                  {job.dates}, {job.place}
                </small>
              </li>
            ))}
          </ul>
          <p className="more">
            <Link href="/cv/">Read the full CV</Link>
          </p>
        </section>
        <section className="panel" aria-labelledby="projects">
          <h2 id="projects">Projects and open source</h2>
          <ProjectList />
        </section>
      </div>

      <section className="panel" aria-labelledby="writing">
        <h2 id="writing">Writing</h2>
        <PostList />
      </section>

      <section className="panel contact" aria-labelledby="contact">
        <h2 id="contact">Get in touch</h2>
        <ul className="stats">
          <li className="card">
            <h3>Hiring?</h3>
            <p>Send me the role. My resume has the details.</p>
            <p className="actions">
              {site.emailHref ? (
                <a href={site.emailHref}>{site.email}</a>
              ) : (
                <a href={site.linkedin}>Message me on LinkedIn</a>
              )}
            </p>
          </li>
          <li className="card">
            <h3>Rather talk?</h3>
            <p>Pick a 15-minute slot that suits you.</p>
            <p className="actions">
              <a href={site.call}>Book a call</a>
            </p>
          </li>
          <li className="card">
            <h3>Want to see code?</h3>
            <p>My projects and open-source work are on GitHub.</p>
            <p className="actions">
              <a href={site.github}>github.com/{site.handle}</a>
            </p>
          </li>
        </ul>
      </section>
    </Shell>
  );
}
