import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { site } from "@/lib/site";

const pages = [
  { href: "/", label: "Home" },
  { href: "/cv/", label: "CV" },
  { href: "/projects/", label: "Projects" },
  { href: "/blog/", label: "Blog" },
];

const profiles = [
  { href: site.github, label: "GitHub", Icon: FiGithub },
  { href: site.linkedin, label: "LinkedIn", Icon: FiLinkedin },
  { href: site.emailHref, label: "Email", Icon: FiMail },
].filter(({ href }) => href);

export function Shell({
  active,
  children,
}: {
  active?: "Home" | "CV" | "Projects" | "Blog";
  children: React.ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="dock">
        <nav aria-label="Main">
          {pages.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={label === active ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="dock-profiles">
          {profiles.map(({ href, label, Icon }) => (
            <a key={href} href={href} aria-label={label}>
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <span>{site.name}</span>
        <span>
          <a href={site.github}>GitHub</a> <a href={site.linkedin}>LinkedIn</a> <a href={site.x}>X</a>
          {site.emailHref && <a href={site.emailHref}>Email</a>}
        </span>
      </footer>
    </>
  );
}
