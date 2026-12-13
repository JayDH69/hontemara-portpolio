import SectionTitle from "../../components/SectionTitle";

export const metadata = {
  title: "About | Jhepy Hontemara",
  description: "Biography, education, skills, and career goals for Jhepy Hontemara.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <SectionTitle eyebrow="About" title="Curious by nature, thoughtful by practice." />

      <section className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="max-w-3xl text-2xl leading-relaxed tracking-[-0.02em] transition-all duration-700 hover:translate-x-2 sm:text-3xl">
            I&apos;m Jhepy Hontemara, a designer and creative developer focused on
            building clear, inclusive, and memorable digital experiences.
          </p>
          <p className="mt-8 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300">
            My practice combines visual design, interface strategy, and frontend
            development. I enjoy working closely with people, turning complex
            ideas into simple systems that feel natural to use.
          </p>
        </div>

        <aside className="grid gap-8 rounded-2xl border border-stone-200 p-6 dark:border-stone-800">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Education</h2>
            <p className="mt-3 font-semibold">Bachelor of Arts, Digital Design</p>
            <p className="mt-1 text-sm text-stone-500">Copenhagen School of Design · 2022–2026</p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Core skills</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Design systems</li>
              <li>Frontend development</li>
              <li>UX and information architecture</li>
              <li>Prototyping and user testing</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Career goal</h2>
            <p className="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-300">
              To grow as a product-minded creative developer and help teams
              create useful technology that also carries a strong point of view.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
