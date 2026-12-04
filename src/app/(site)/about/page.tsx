import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { BridgeDiagram } from "@/components/about/BridgeDiagram";
import { audiences, missionVision, problemPoints, values } from "@/lib/content";
import { X } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NEXORA Skilltech is an internship and skill development platform connecting students and educational institutions with industries.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        scene="bridge"
        crumb="About Us"
        eyebrow="About NEXORA"
        title={
          <>
            Built to bridge <span className="text-silver">education</span> and
            industry.
          </>
        }
        intro="NEXORA Skilltech is an emerging internship and skill development platform focused on connecting students and educational institutions with industries."
      />

      {/* Who we are */}
      <section className="bg-abyss py-24 sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who We Are"
              title={
                <>
                  Real experience should be{" "}
                  <span className="text-silver">within reach</span> of every
                  student.
                </>
              }
            />
          </div>
          <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-silver-400 sm:text-lg lg:col-span-6 lg:col-start-7 lg:pt-14">
            <p>
              Engineering and diploma students learn a great deal in the classroom —
              but the step from theory to the shop floor or the tech team is where many
              get stuck. Finding a genuine internship is harder than it should be.
            </p>
            <p>
              NEXORA Skilltech was created to make that step simpler and more
              trustworthy. We work with industry partners to offer{" "}
              <strong className="font-semibold text-white">
                genuine, industry-oriented internship opportunities
              </strong>
              , guide students before they begin, and monitor their progress until they
              finish.
            </p>
            <p>
              The result: students who gain practical knowledge and industrial exposure,
              colleges with a trusted pathway for their students, and industries with
              interns who arrive prepared.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-navy-950 py-24 sm:py-28">
        <div className="container-luxe">
          <RevealGroup className="grid gap-6 lg:grid-cols-2">
            {missionVision.map(({ icon: Icon, label, text }, i) => (
              <RevealItem
                key={label}
                className={
                  i === 0
                    ? "grain relative overflow-hidden rounded-3xl bg-navy-950 p-10 text-white sm:p-14"
                    : "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-10 sm:p-14"
                }
              >
                {i === 0 && (
                  <div aria-hidden="true" className="absolute -right-24 -top-24 size-80 rounded-full bg-navy-500/30 blur-3xl" />
                )}
                <div className="relative">
                  <span
                    className={
                      i === 0
                        ? "grid size-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.06]"
                        : "grid size-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03]"
                    }
                  >
                    <Icon className={i === 0 ? "size-6 text-silver-200" : "size-6 text-silver-200"} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p
                    className={
                      i === 0
                        ? "mt-10 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-300"
                        : "mt-10 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-azure-300"
                    }
                  >
                    {label}
                  </p>
                  <p
                    className={
                      i === 0
                        ? "mt-4 font-display text-xl font-medium leading-snug text-white sm:text-2xl"
                        : "mt-4 font-display text-xl font-medium leading-snug text-white sm:text-2xl"
                    }
                  >
                    {text}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* The bridge */}
      <section className="grain relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
        <div className="container-luxe relative">
          <SectionHeading
            tone="light"
            align="center"
            eyebrow="What We Do"
            title={
              <>
                One bridge, <span className="text-silver">three sides.</span>
              </>
            }
            intro="NEXORA sits at the centre — connecting students who need real experience, colleges that want trusted pathways and industries looking for prepared talent."
          />
          <div className="mt-16">
            <BridgeDiagram />
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="bg-abyss py-24 sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why We Exist"
              title={
                <>
                  The problem we&apos;re{" "}
                  <span className="text-silver">here to solve.</span>
                </>
              }
              intro="Many engineering students struggle to find genuine internships. Some end up choosing fake internship providers or programmes that offer only certificates without meaningful practical exposure."
            />
          </div>
          <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {problemPoints.map((p) => (
              <RevealItem
                key={p}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-[0.95rem] leading-relaxed text-silver-400"
              >
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.035]">
                  <X className="size-3.5 text-silver-500" aria-hidden="true" />
                </span>
                {p}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Values */}
      <section className="bg-navy-950 py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="What We Stand For"
            title={
              <>
                Principles we <span className="text-silver">won&apos;t compromise.</span>
              </>
            }
          />
          <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <RevealItem
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-8 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgb(10_24_51/0.45)]"
              >
                <span className="font-display text-5xl font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgb(147_189_246/0.45)] transition-colors duration-500 group-hover:text-azure-500/30">
                  0{i + 1}
                </span>
                <Icon className="mt-8 size-6 text-azure-200" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver-400">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-abyss py-20">
        <div className="container-luxe">
          <Reveal className="flex flex-col items-center gap-8 text-center">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-silver-400">
              Who we serve
            </p>
            <ul className="flex flex-wrap justify-center gap-3">
              {audiences.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 font-display text-xl text-white"
                >
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
