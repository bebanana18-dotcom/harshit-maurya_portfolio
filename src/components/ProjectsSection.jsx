import { useState } from "react";
import { BookOpenCheck, Compass, FileSpreadsheet, Sparkles } from "lucide-react";
import { PROJECTS } from "../data/resumeData";

const CASE_STUDIES = [
  ...PROJECTS,
  {
    id: "natrix-benchmarking",
    title: "Enterprise B2B SaaS Benchmarking",
    subtitle: "NatRIX Software Pvt. Ltd. Strategy Brief",
    year: "2025",
    domain: "Competitive Market Intelligence",
    summary:
      "Ran competitor benchmarking across enterprise B2B software players, surfacing positioning gaps and synthesizing primary and secondary market intelligence into management-facing strategy decks.",
    methodology: [
      "Competitive feature & messaging matrix across enterprise B2B software peers",
      "Synthesis of primary & secondary intelligence for product leadership",
      "Actionable positioning inputs adopted for next-quarter product strategy",
    ],
    deliverable: "Executive Competitor Benchmarking & Positioning Deck",
  },
];

export default function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = CASE_STUDIES[selectedIndex];

  return (
    <section
      id="projects"
      className="no-print border-b border-[#231c50]/10 bg-[#f5eee2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.14em] text-[#c93a18] uppercase">
            Research &amp; Case Studies
          </span>
          <h2 className="mt-2 font-head text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-[#17132e] sm:text-[2.8rem]">
            Applied research that <span className="grad-text italic">informs strategy.</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#58546f]">
            Select any research initiative or strategy engagement below to inspect the methodology
            and executive deliverable.
          </p>
        </div>

        {/* SquadRise Asymmetric Showcase (.tgrid2) */}
        <div className="mt-11 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Dark Spotlight Card (#17132e + Coral Corner Glow + Dot Matrix + Amber Ribbon) */}
          <div className="sr-dot-matrix relative flex flex-col justify-between overflow-hidden rounded-[34px] bg-[#17132e] p-7 text-white shadow-[0_28px_60px_-28px_rgba(23,19,46,0.55)] sm:p-10 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,107,74,0.48),transparent_70%)]"
            />

            {/* Amber Rotated Ribbon */}
            <span className="absolute top-6 right-6 rotate-3 rounded-full bg-[#ffb547] px-3 py-1 text-[10.5px] font-bold tracking-[0.12em] text-[#17132e] uppercase">
              CASE 0{selectedIndex + 1} &bull; {active.year}
            </span>

            <div className="relative z-10 pr-24">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#ffb547]">
                <Sparkles className="h-3.5 w-3.5" />
                {active.domain}
              </span>

              <h3 className="mt-5 font-head text-3xl leading-tight font-semibold text-white sm:text-4xl">
                {active.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#cfcae8]">{active.subtitle}</p>

              <blockquote className="mt-6 font-head text-lg leading-[1.45] font-medium italic text-white/95 sm:text-[22px]">
                &ldquo;{active.summary}&rdquo;
              </blockquote>
            </div>

            <div className="relative z-10 mt-8 space-y-3 border-t border-white/15 pt-6">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#ff6b4a] uppercase">
                Methodology &amp; Key Pillars
              </p>
              <ul className="space-y-2.5">
                {active.methodology.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#cfcae8]">
                    <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b4a]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold text-white">
                Deliverable: <span className="text-[#ffb547]">{active.deliverable}</span>
              </div>
            </div>
          </div>

          {/* Right Selectable Stack (3 Cards) */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {CASE_STUDIES.map((proj, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`group flex w-full cursor-pointer flex-col justify-between rounded-[22px] border bg-white p-6 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[#ff6b4a] shadow-[0_0_0_4px_rgba(255,107,74,0.16),0_20px_40px_-24px_rgba(35,28,80,0.3)]"
                      : "border-[#231c50]/11 hover:-translate-y-1 hover:border-[#c93a18]/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5eee2] px-3 py-1 text-[11px] font-semibold text-[#17132e]">
                      {idx === 0 ? (
                        <Compass className="h-3.5 w-3.5 text-[#c93a18]" />
                      ) : (
                        <FileSpreadsheet className="h-3.5 w-3.5 text-[#c93a18]" />
                      )}
                      {proj.year}
                    </span>
                    <span className="text-xs font-semibold text-[#c93a18]">
                      {isActive ? "Viewing brief" : "View brief →"}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-head text-xl font-semibold text-[#17132e]">
                      {proj.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#58546f]">{proj.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
