import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { pageMetadata } from "@/lib/metadata";
import { getPost, getPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts("projects").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPost("projects", slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.summary,
    path: `/projects/${slug}/`,
    image: post.image,
    type: "article",
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost("projects", slug);
  if (!post) notFound();
  return <Article kind="projects" post={post} />;
}
