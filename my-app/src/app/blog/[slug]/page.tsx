import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "文章不存在 | Next.js" };
  }

  return {
    title: `${post.title} | Next.js`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-8 py-24 px-8">
        <article className="flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.author}</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-black/[.06] px-2 py-0.5 dark:bg-white/[.08]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="flex flex-col gap-4">
            {post.content.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-8 text-zinc-600 dark:text-zinc-400"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
