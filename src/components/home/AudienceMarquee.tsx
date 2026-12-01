import { audiences } from "@/lib/content";

export function AudienceMarquee() {
  const items = [...audiences, ...audiences];
  return (
    <section aria-label="Who NEXORA serves" className="relative border-y border-white/[0.06] bg-abyss py-8">
      <div className="container-luxe flex flex-col items-center gap-5 md:flex-row md:gap-10">
        <p className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-azure-300">Built for</p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
            {items.map((item, i) => (
              <li
                key={`${item}-${i}`}
                aria-hidden={i >= audiences.length}
                className="flex items-center gap-12 whitespace-nowrap font-display text-xl font-medium text-silver-200 sm:text-2xl"
              >
                {item}
                <span
                  className="size-1.5 rounded-full bg-azure-400 shadow-[0_0_10px_2px_rgb(91_155_240/0.7)]"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
