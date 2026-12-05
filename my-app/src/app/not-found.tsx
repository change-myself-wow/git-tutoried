export default function NotFound() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-xl flex-col items-center gap-6 px-8 py-24 text-center">
        <p className="text-7xl font-semibold tracking-tight text-black dark:text-zinc-50">
          404
        </p>
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          页面不存在
        </h1>
        <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
          你访问的地址可能已被移动、删除，或者从未存在过。
        </p>
      </main>
    </div>
  );
}
