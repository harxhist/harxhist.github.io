import rehypeShiki from "@shikijs/rehype";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";

function BlogToc({ children }: { children: React.ReactNode }) {
  return (
    <nav className="toc" aria-label="In this post">
      {children}
    </nav>
  );
}

function BlogTocItem({
  level = 1,
  index,
  href,
  children,
}: {
  level?: 1 | 2 | 3;
  index: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} data-level={level}>
      <span>{index}</span> {children}
    </a>
  );
}

const components = {
  BlogToc,
  BlogTocItem,
  // Wide tables scroll inside their own box instead of stretching the page.
  Table: (props: React.ComponentProps<"table">) => (
    <div className="scroll" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
  img: ({ alt = "", ...props }: React.ComponentProps<"img">) => (
    <img className="figure" alt={alt} loading="lazy" {...props} />
  ),
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote
        source={source}
        components={components}
        options={{
          // Posts are our own files, so JSX expressions such as level={2} are safe to run.
          blockJS: false,
          mdxOptions: {
            rehypePlugins: [
              rehypeSlug,
              [
                rehypeShiki,
                {
                  theme: "vesper",
                  fallbackLanguage: "text",
                  // The theme's comment grey is too faint to read on our background.
                  colorReplacements: { "#8b8b8b94": "#8f9c94" },
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}
