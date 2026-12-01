import { RevealGroup, RevealItem } from "./Reveal";

/** Numbered steps laid out horizontally on large screens. */
export function StepsRow({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <RevealGroup stagger={0.1} className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-navy-900/30 via-silver-300 to-transparent lg:block" />
      {steps.map((s, i) => (
        <RevealItem key={s.title} className="relative">
          <span className="relative grid size-12 place-items-center rounded-full bg-navy-900 font-display text-xl text-white shadow-[0_0_0_8px_white]">
            {i + 1}
          </span>
          <h3 className="mt-6 font-display text-2xl leading-tight text-navy-950">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
