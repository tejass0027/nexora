import { RevealGroup, RevealItem } from "./Reveal";

/** Numbered steps laid out horizontally on large screens. */
export function StepsRow({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <RevealGroup stagger={0.1} className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-azure-400/60 via-azure-500/30 to-transparent lg:block" />
      {steps.map((s, i) => (
        <RevealItem key={s.title} className="relative">
          <span className="relative grid size-12 place-items-center rounded-full bg-gradient-to-br from-azure-400 to-azure-700 font-display text-xl font-semibold text-white shadow-[0_0_0_8px_var(--color-abyss),0_0_30px_rgb(91_155_240/0.6)]">
            {i + 1}
          </span>
          <h3 className="mt-6 font-display text-xl font-semibold leading-tight text-white sm:text-2xl">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-silver-400">{s.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
