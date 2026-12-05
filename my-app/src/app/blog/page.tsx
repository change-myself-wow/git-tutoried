import type { Metadata } from "next";
import BlogList from "@/components/BlogList";

export const metadata: Metadata = {
  title: "博客 | Next.js",
  description: "两篇关于 Next.js 的文章：路由基础与组件选择。",
};

export default function BlogPage() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-10 py-24 px-8">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            博客
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            这里收录了两篇关于 Next.js 的短文，点击卡片查看全文。
          </p>
        </header>

        <BlogList />
      </main>
    </div>
  );
}
