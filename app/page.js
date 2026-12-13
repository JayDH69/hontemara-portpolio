import Image from "next/image";
import Link from "next/link";
import SectionTitle from "../components/SectionTitle";

export default function Home() {
  return (
    <main>
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col justify-between px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="relative">
          <div className="pointer-events-none absolute -right-20 -top-20 hidden h-64 w-64 rounded-full border border-violet-300/10 motion-safe:animate-[spin_18s_linear_infinite] lg:block dark:block">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
          </div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-stone-500 transition-all duration-500 hover:tracking-[0.32em] dark:text-cyan-300/70">
            Independent designer &amp; developer
          </p>
          <h1 className="max-w-5xl text-6xl font-semibold leading-[0.88] tracking-[-0.06em] transition-all duration-700 hover:tracking-[-0.04em] sm:text-8xl lg:text-[132px]">
            I make digital
            <br />
            experiences <span className="text-lime-600 dark:bg-gradient-to-r dark:from-violet-300 dark:via-fuchsia-300 dark:to-cyan-300 dark:bg-clip-text dark:text-transparent">matter.</span>
          </h1>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
          <div className="flex items-center gap-5">
            <Image
              src="/avatar.svg"
              alt="Portrait illustration of Jhepy Hontemara"
              width={72}
              height={72}
              className="rounded-full border border-stone-300 shadow-none transition-all duration-700 hover:rotate-6 hover:scale-110 dark:border-violet-300/30 dark:shadow-[0_0_35px_rgba(139,92,246,0.28)]"
              priority
            />
            <p className="max-w-sm text-base leading-7 text-stone-600 dark:text-stone-300">
              Based in Copenhagen. Helping ambitious brands find clarity,
              character, and a place in the world.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-full bg-stone-950 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:rotate-1 hover:bg-lime-400 hover:text-stone-950 active:scale-95 dark:bg-stone-50 dark:text-stone-950"
            >
              View my work
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-lime-600 hover:bg-lime-50 active:scale-95 dark:border-stone-700 dark:hover:border-lime-300 dark:hover:bg-lime-950"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-t border-stone-200 px-5 py-20 sm:px-8 lg:px-12 dark:border-stone-800">
        <SectionTitle
          eyebrow="Selected work"
          title="Projects"
          description="A collection of current and future work."
        />
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 px-6 py-16 text-center dark:border-violet-400/20">
          <p className="text-2xl font-semibold tracking-tight">No projects yet</p>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
            New work is coming soon.
          </p>
        </div>
      </section>
    </main>
  );
}
