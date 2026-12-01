import { audiences } from "@/lib/content";

export function AudienceMarquee() {
  const items = [...audiences, ...audiences];
  return (
    <section aria-label="Who NEXORA serves" className="border-y border-silver-200 bg-silver-50 py-7">
      <div className="container-luxe flex flex-col items-center gap-5 md:flex-row md:gap-10">
        <p className="shrink-0 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-600">
          Built for
        </p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
            {items.map((item, i) => (
              <li
                key={`${item}-${i}`}
                aria-hidden={i >= audiences.length}
                className="flex items-center gap-12 whitespace-nowrap font-display text-2xl text-navy-800 sm:text-[1.7rem]"
              >
                {item}
                <span className="size-1.5 rotate-45 bg-silver-400" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
