import SectionTitle from "../../components/SectionTitle";
import SkillBadge from "../../components/SkillBadge";
import { skills } from "../../data/skills";

export const metadata = {
  title: "Skills & Resume | Jhepy Hontemara",
  description: "Technical skills, design strengths, tools, and resume.",
};

export default function SkillsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <SectionTitle
        eyebrow="Skills & Resume"
        title="Tools of my trade"
        description="A practical toolkit for design, development, and collaboration."
      />

      <div className="mt-10 flex justify-end">
        <a
          href="/jhepy-hontemara-resume.txt"
          download
          className="rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:rotate-1 hover:bg-lime-400 hover:text-stone-950 active:scale-95 dark:bg-lime-300 dark:text-stone-950"
        >
          Download resume
        </a>
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <SkillBadge skill={skill} key={skill.name} />
        ))}
      </ul>

      <section className="mt-16 grid gap-8 border-t border-stone-200 pt-10 md:grid-cols-3 dark:border-stone-800">
        {[
          ["Experience", "3+ years", "Freelance and team-based creative projects"],
          ["Focus", "Digital products", "Accessible, responsive, and maintainable interfaces"],
          ["Location", "Copenhagen", "Open to remote collaboration"],
        ].map(([label, value, detail]) => (
          <article key={label}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">{label}</p>
            <p className="mt-3 text-2xl font-semibold">{value}</p>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">{detail}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
