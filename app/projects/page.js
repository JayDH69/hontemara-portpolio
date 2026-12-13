import SectionTitle from "../../components/SectionTitle";

export const metadata = {
  title: "Projects | Jhepy Hontemara",
  description: "Selected projects by Jhepy Hontemara.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <SectionTitle
        eyebrow="Projects"
        title="Work in progress"
        description="New projects will appear here soon."
      />
      <div className="mt-10 min-h-72 rounded-2xl border border-dashed border-stone-300 px-6 py-16 text-center dark:border-violet-400/20">
        <p className="text-4xl font-semibold tracking-tight">No projects yet</p>
        <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
          Check back for future work.
        </p>
      </div>
    </main>
  );
}
