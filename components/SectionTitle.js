export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="grid gap-5 border-b border-stone-200 pb-8 transition-colors duration-500 md:grid-cols-3 dark:border-stone-800">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">{eyebrow}</p>
      <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{title}</h2>
      {description ? (
        <p className="max-w-sm text-sm leading-6 text-stone-600 md:justify-self-end dark:text-stone-300">
          {description}
        </p>
      ) : null}
    </div>
  );
}
