import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 px-5 py-10 sm:px-8 lg:px-12 dark:border-violet-400/10 dark:bg-[#070913]/45">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-xl font-black tracking-tight transition-transform duration-300 hover:-translate-y-1">
          JH<span className="text-lime-600 dark:text-lime-300">.</span>
        </Link>
        <div className="flex gap-6 text-sm text-stone-500 dark:text-stone-400 [&>a]:transition-all [&>a]:duration-300 [&>a:hover]:-translate-y-1 [&>a:hover]:text-lime-700 dark:[&>a:hover]:text-lime-300">
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          <Link href="/contact">Email</Link>
        </div>
        <p className="text-xs text-stone-500">© 2026 Jhepy Hontemara</p>
      </div>
    </footer>
  );
}
