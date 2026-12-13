export default function ProjectCard({ project }) {
  return (
    <article className="group border-b border-stone-200 pb-5 transition-all duration-500 hover:-translate-y-2 hover:border-lime-500 dark:border-violet-400/10 dark:hover:border-cyan-300/50">
      <div className="mb-5 aspect-[4/3] overflow-hidden rounded-sm bg-gradient-to-br from-lime-200 via-stone-200 to-orange-200 p-6 transition-all duration-700 group-hover:rotate-1 group-hover:scale-[1.03] dark:bg-[linear-gradient(135deg,#17134b,#0b3152_55%,#2a1244)] dark:shadow-[inset_0_0_50px_rgba(34,211,238,0.06),0_20px_60px_rgba(0,0,0,0.25)]">
        <div className="flex h-full flex-col justify-between border border-stone-950/20 p-5 transition-transform duration-700 group-hover:scale-[0.96] dark:border-white/20">
          <span className="text-xs font-bold uppercase tracking-[0.16em]">{project.category}</span>
          <h3 className="text-4xl font-semibold tracking-[-0.06em]">{project.title}</h3>
        </div>
      </div>
      <p className="text-sm leading-6 text-stone-600 dark:text-stone-300">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
        {project.techStack.map((technology) => (
          <li key={technology} className="rounded-full border border-stone-300 px-3 py-1 text-xs transition-all duration-300 hover:-translate-y-1 hover:border-lime-600 hover:bg-lime-100 dark:border-stone-700 dark:hover:bg-lime-950">
            {technology}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-5 text-sm font-semibold">
        <a href={project.live} target="_blank" rel="noreferrer" className="underline underline-offset-4">Live project</a>
        <a href={project.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">GitHub</a>
      </div>
    </article>
  );
}
