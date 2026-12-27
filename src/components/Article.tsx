import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { formatDate, type Post } from "@/lib/posts";
import { site } from "@/lib/site";
import { JsonLd } from "./JsonLd";
import { Mdx } from "./Mdx";
import { Shell } from "./Shell";

export function Article({ kind, post }: { kind: "blog" | "projects"; post: Post }) {
  const section = kind === "blog" ? "Blog" : "Projects";
  return (
    <Shell active={section}>
      <JsonLd
        data={{
          "@type": kind === "blog" ? "BlogPosting" : "CreativeWork",
          headline: post.title,
          description: post.summary,
          datePublished: post.publishedAt,
          url: `${site.url}/${kind}/${post.slug}/`,
          image: `${site.url}${post.image ?? "/og.png"}`,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      <article className="panel article">
        <header>
          <Link className="back" href={`/${kind}/`}>
            <FiArrowLeft aria-hidden="true" /> {section}
          </Link>
          <h1>{post.title}</h1>
          <p className="lead">{post.summary}</p>
          <p className="actions">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.link && (
              <a href={post.link}>
                View project <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </p>
        </header>
        {post.video ? (
          <video
            className="cover-media"
            src={post.video}
            poster={post.image}
            width={1920}
            height={1080}
            controls
            playsInline
            preload="none"
            aria-label={`${post.title} demo`}
          />
        ) : (
          post.image && <img className="cover-media" src={post.image} alt="" fetchPriority="high" />
        )}
        <Mdx source={post.content} />
      </article>
    </Shell>
  );
}
