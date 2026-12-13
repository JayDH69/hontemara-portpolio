"use client";

import { useMemo, useState } from "react";
import ProjectCard from "../../components/ProjectCard";
import SectionTitle from "../../components/SectionTitle";
import { projects } from "../../data/projects";

export default function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Web", "Branding", "Product", "Editorial"];

  const filteredProjects = useMemo(() => {
    if (category === "All") return projects;
    return projects.filter((project) => project.category === category);
  }, [category]);

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <SectionTitle
        eyebrow="Projects"
        title="Work with purpose"
        description="Selected branding, digital product, and editorial projects."
      />

      <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter projects by category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-1 active:scale-95 ${
              category === item
                ? "border-stone-950 bg-stone-950 text-white dark:border-lime-300 dark:bg-lime-300 dark:text-stone-950"
                : "border-stone-300 hover:border-stone-950 dark:border-stone-700"
            }`}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </main>
  );
}
