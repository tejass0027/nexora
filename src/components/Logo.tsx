import Link from "next/link";
import clsx from "clsx";

/**
 * Temporary NEXORA mark. Replace the <LogoMark /> SVG with the official logo
 * (e.g. <Image src="/logo.svg" ... />) once the file is added to /public.
 */
function LogoMark({ tone }: { tone: "light" | "dark" }) {
  const id = `nx-silver-${tone}`;
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f6f9" />
          <stop offset="45%" stopColor="#aab4c3" />
          <stop offset="100%" stopColor="#e2e6ed" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill={tone === "light" ? "rgb(255 255 255 / 0.06)" : "#0a1833"}
        stroke={`url(#${id})`}
        strokeWidth="1.2"
      />
      {/* Two pillars joined by a bridge — the "N" */}
      <path
        d="M12 28V12l16 16V12"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="NEXORA Skilltech — home"
      className={clsx("group inline-flex items-center gap-3", className)}
    >
      <LogoMark tone={tone} />
      <span className="flex flex-col leading-none">
        <span
          className={clsx(
            "text-[1.05rem] font-extrabold tracking-[0.28em]",
            tone === "light" ? "text-white" : "text-navy-900",
          )}
        >
          NEXORA
        </span>
        <span
          className={clsx(
            "mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.42em]",
            tone === "light" ? "text-silver-400" : "text-silver-600",
          )}
        >
          Skilltech
        </span>
      </span>
    </Link>
  );
}
