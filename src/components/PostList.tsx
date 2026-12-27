import Link from "next/link";
import { formatDate, getPosts } from "@/lib/posts";

export function PostList({ as: Title = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <ul className="stack">
      {getPosts("blog").map((post) => (
        <li key={post.slug} className="card post">
          {post.image && <img src={post.image} alt="" width={1600} height={1013} loading="lazy" />}
          <div>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <Title>
              <Link className="cover" href={`/blog/${post.slug}/`}>
                {post.title}
              </Link>
            </Title>
            <p>{post.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
