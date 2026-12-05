import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "关于 | Next.js",
  description: "了解 Next.js 是什么，以及这个页面是如何创建的。",
};

const features = [
  {
    title: "App Router",
    desc: "基于文件系统的路由：在 app 目录下新建文件夹并放入 page.tsx，就会生成对应的路由。",
  },
  {
    title: "Server Components",
    desc: "组件默认在服务端渲染，只把必要的结果发送给浏览器，减少客户端 JavaScript 体积。",
  },
  {
    title: "Client Components",
    desc: "需要交互或使用浏览器 API 时，在文件顶部加上 \"use client\" 即可切换为客户端组件。",
  },
  {
    title: "内置优化",
    desc: "提供 next/image 图片优化、next/font 字体加载、next/link 客户端导航等开箱即用的能力。",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-8 py-24 px-8">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            关于 Next.js
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Next.js 是一个基于 React 的全栈框架，由 Vercel 维护。它把路由、渲染、数据获取和构建优化整合在一起，让你可以用一套约定搭建现代 Web 应用。
          </p>
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
            核心特性
          </h2>
          <ul className="flex flex-col gap-4">
            {features.map((item) => (
              <li
                key={item.title}
                className="rounded-lg border border-black/[.08] p-4 dark:border-white/[.145]"
              >
                <h3 className="font-medium text-black dark:text-zinc-50">
                  {item.title}
                </h3>
                <p className="mt-1 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
            这个页面是怎么来的
          </h2>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            在 <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">src/app/about/</code>{" "}
            目录下创建 <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">page.tsx</code>{" "}
            并默认导出一个组件，就得到了 <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">/about</code>{" "}
            路由。它会自动被根布局{" "}
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">layout.tsx</code>{" "}
            包裹。
          </p>
        </section>

        <Link
          href="/"
          className="self-start rounded-full border border-solid border-black/[.08] px-5 py-2 text-base font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
        >
          返回首页
        </Link>
      </main>
    </div>
  );
}
