import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import logo from "../../public/brand/nexora-logo.png";

/** The official NEXORA badge (white circle). Exported for reuse at other sizes. */
export function LogoBadge({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <Image
      src={logo}
      alt=""
      width={size}
      height={size}
      priority
      className={clsx(
        "shrink-0 rounded-full shadow-[0_0_0_1px_rgb(203_210_220/0.7),0_6px_16px_-8px_rgb(10_24_51/0.5)]",
        className,
      )}
    />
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
      <LogoBadge className="transition-transform duration-500 ease-luxe group-hover:scale-105" />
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
