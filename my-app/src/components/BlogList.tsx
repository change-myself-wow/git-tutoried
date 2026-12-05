import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPosts, type Post } from "@/lib/posts";

function BlogCard({ post }: { post: Post }) {
  const href = `/blog/${post.slug}`;

  return (
    <Card className="transition-all duration-200 hover:-translate-y-1 hover:ring-foreground/25 hover:shadow-lg">
      <Image
        src={post.image}
        alt={post.title}
        width={800}
        height={400}
        sizes="(max-width: 768px) 100vw, 768px"
        className="h-40 w-full object-cover"
      />
      <CardHeader>
        <CardTitle className="text-xl font-semibold">
          <Link href={href} className="hover:underline">
            {post.title}
          </Link>
        </CardTitle>
        <CardDescription className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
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
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
          {post.excerpt}
        </p>
      </CardContent>
      <CardFooter className="justify-end">
        <Button size="sm" render={<Link href={href} />}>
          阅读全文
        </Button>
      </CardFooter>
    </Card>
  );
}

export default async function BlogList() {
  const posts = await getPosts();

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
      <div className="flex justify-center">
        <Button render={<Link href="/" />}>返回首页</Button>
      </div>
    </div>
  );
}
