export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  image: string;
  content: string[];
};

const mockPosts: Post[] = [
  {
    slug: "app-router-file-routing",
    title: "App Router 的文件路由",
    date: "2026-12-01",
    author: "张三",
    tags: ["路由", "App Router"],
    excerpt: "文件夹即路由，page.tsx 让路由段可访问，动态段用方括号命名。",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
    content: [
      "在 App Router 中，路由由 app 目录的文件夹结构决定。一个文件夹代表一个路由段，其中的 page.tsx 让该段成为可访问的页面。例如 src/app/blog/page.tsx 对应的就是 /blog。",
      "动态路由用方括号命名文件夹，如 app/blog/[slug]/page.tsx 会匹配 /blog/hello。页面组件通过 params 拿到路径参数，注意在 Next.js 15 及以上版本中 params 是 Promise，需要 await 后取值。",
      "每个路由段还可以放置 layout.tsx、loading.tsx、error.tsx 等约定文件，分别提供共享布局、加载状态与错误边界，页面本身只需要关注自己的内容。",
      "配合 generateStaticParams，可以在构建时为已知的 slug 预生成静态页面；访问未列出的 slug 时再回退到运行时渲染或返回 404。",
    ],
  },
  {
    slug: "server-vs-client-components",
    title: "服务端组件与客户端组件怎么选",
    date: "2026-12-03",
    author: "李四",
    tags: ["RSC", "性能"],
    excerpt: "默认用服务端组件，只在需要交互时加 \"use client\"。",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
    content: [
      "App Router 中的组件默认是服务端组件（Server Component）：它们在服务端渲染，不会把组件代码打包进浏览器，因此适合读取数据、访问数据库或渲染大量静态内容。",
      "只有需要交互（onClick、useState、useEffect）或使用浏览器 API 时，才在文件顶部加上 \"use client\" 切换为客户端组件。把交互部分拆成小的客户端组件，是常见的最佳实践。",
      "简单判断标准：能用服务端组件完成的就留在服务端，把客户端组件的范围压到最小，页面体积和首屏性能都会更好。",
      "需要注意的是，客户端组件不能直接访问数据库或服务端专属 API，这类逻辑应留在服务端组件或 Server Action 中。",
    ],
  },
];

// 模拟服务端查询数据：真实项目里这里会换成数据库或接口调用
export async function getPosts(): Promise<Post[]> {
  "use cache";
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockPosts;
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug);
}
