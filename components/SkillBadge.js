export default function SkillBadge({ skill }) {
  return (
    <li className="flex items-center justify-between rounded-xl border border-stone-200 px-5 py-4 transition-colors duration-150 hover:border-lime-500 active:scale-[0.98] dark:border-violet-400/15 dark:bg-white/[0.02] dark:hover:border-cyan-300/40 dark:hover:bg-violet-400/[0.06]">
      <div>
        <p className="font-semibold">{skill.name}</p>
        <p className="mt-1 text-xs text-stone-500">{skill.category}</p>
      </div>
      <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-semibold text-lime-900 dark:bg-lime-300 dark:text-lime-950">
        {skill.level}
      </span>
    </li>
  );
}
