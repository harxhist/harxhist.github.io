import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Post = {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  video?: string;
  link?: string;
  content: string;
};

export function getPosts(kind: "blog" | "projects"): Post[] {
  const dir = path.join(process.cwd(), "content", kind);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf-8"));
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        publishedAt: data.publishedAt,
        summary: data.summary,
        image: data.image,
        video: data.video,
        link: data.link,
        content,
      };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPost(kind: "blog" | "projects", slug: string) {
  return getPosts(kind).find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
