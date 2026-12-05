import Link from "next/link";
import { getPosts, type Post } from "@/lib/posts";

function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex flex-col gap-3 rounded-lg border border-black/[.08] p-6 transition-colors hover:border-black/[.25] hover:bg-black/[.02] dark:border-white/[.145] dark:hover:border-white/[.3] dark:hover:bg-white/[.03]"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
          {post.title}
        </h2>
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
      </div>
      <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
        {post.excerpt}
      </p>
      <span className="text-sm font-medium text-black dark:text-zinc-50">
        阅读全文 →
      </span>
    </Link>
  );
}

export default async function BlogList() {
  const posts = await getPosts();

  return (
    <div className="flex flex-col gap-6">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
