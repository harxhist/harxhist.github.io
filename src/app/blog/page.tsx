import { DotMatrix } from "@/components/DotMatrix";
import { PostList } from "@/components/PostList";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Notes on systems and things I build, by Harsh Rajput.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <Shell active="Blog">
      <section className="panel hero compact">
        <h1>
          <DotMatrix text="Blog" />
        </h1>
      </section>
      <section className="panel" aria-label="All posts">
        <PostList as="h2" />
      </section>
    </Shell>
  );
}
