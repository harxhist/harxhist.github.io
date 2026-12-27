import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/cv/", "/projects/", "/blog/"].map((path) => ({ url: site.url + path }));
  const posts = (["blog", "projects"] as const).flatMap((kind) =>
    getPosts(kind).map((post) => ({
      url: `${site.url}/${kind}/${post.slug}/`,
      lastModified: post.publishedAt,
    })),
  );
  return [...pages, ...posts];
}
