import {
  BarChart3,
  Briefcase,
  GitBranch,
  Layers,
  MapPin,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { COMPETENCIES, OPERATING_FRAMEWORK } from "../data/resumeData";

const ICONS = {
  "b2b-sales": Briefcase,
  "crm-pipeline": Layers,
  "market-research": BarChart3,
  "client-acquisition": Target,
  "cross-functional": GitBranch,
  "stakeholder-mgmt": Users,
};

const THREE_PILLARS = [
  {
    title: "B2B & B2C Consultative Sales",
    description:
      "Full-cycle territory acquisition from cold prospecting and on-site risk evaluations to tailored proposals and monthly quota execution.",
    icon: Briefcase,
    chips: ["Enterprise Sales", "On-Site Demos", "B2C Conversion", "Account Expansion"],
  },
  {
    title: "Market Intelligence & Positioning",
    description:
      "Primary survey design and enterprise competitor benchmarking translated into management-facing positioning decks.",
    icon: TrendingUp,
    chips: ["Competitor Audits", "Primary Surveys", "Product Strategy", "Executive Decks"],
  },
  {
    title: "CRM & Cross-Team Delivery",
    description:
      "Structured stage-gating, real-time CRM lead dashboards, and sales-operations-logistics coordination across concurrent projects.",
    icon: Layers,
    chips: ["CRM Dashboards", "Stage-Gating", "Ops & Logistics", "Stakeholder Sync"],
  },
];

const STAT_CARDS = [
  {
    number: "2+ yrs",
    label: "Sales & Coordination",
    detail: "Across enterprise B2B, retail B2C, SaaS research, and project delivery.",
  },
  {
    number: "7.8 / 10",
    label: "M.B.A. in Marketing",
    detail: "Paired with a B.B.A. in Marketing (2019–2022) for 5 years of domain depth.",
  },
  {
    number: "4 roles",
    label: "Cross-Industry Execution",
    detail: "Security solutions, B2B SaaS, commercial operations, and financial services.",
  },
];

function handleGlowMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function Competencies() {
  return (
    <div id="competencies" className="no-print">
      {/* 1. Three Pillars ("Marketing first, in every role") */}
      <section className="border-b border-[#231c50]/10 bg-[#fbf8f2] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-head text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-[#17132e] sm:text-[2.8rem]">
              Marketing first, <span className="grad-text italic">in every role.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#58546f] sm:text-[17px]">
              Combining academic marketing rigor with frontline field sales, CRM discipline, and
              cross-functional project execution.
            </p>
          </div>

          <div className="mt-11 grid gap-6 lg:grid-cols-3">
            {THREE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  onMouseMove={handleGlowMove}
                  className="sr-card sr-card-glow flex flex-col justify-between rounded-[30px] p-7 sm:p-8"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#ff6b4a] text-[#17132e] shadow-[0_8px_22px_-8px_rgba(255,107,74,0.45)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 font-head text-[23px] leading-[1.15] font-semibold tracking-[-0.01em] text-[#17132e]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-[#58546f]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {pillar.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full bg-[#f5eee2] px-3 py-1.5 text-[13px] font-medium text-[#17132e]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Proof Stats with Warm Amber Corner Orbs (#f5eee2) */}
      <section className="border-b border-[#231c50]/10 bg-[#f5eee2] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {STAT_CARDS.map((stat) => (
              <article
                key={stat.label}
                className="sr-card relative overflow-hidden rounded-[26px] p-7 sm:p-8"
              >
                {/* Warm Amber Quarter-Circle Corner Orb */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#ffb547]/35"
                />
                <p className="font-head text-4xl leading-none font-semibold tracking-[-0.03em] text-[#17132e] tabular-nums sm:text-[48px]">
                  {stat.number}
                </p>
                <h3 className="mt-4 text-base font-semibold text-[#17132e]">
                  {stat.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#58546f]">
                  {stat.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#231c50]/11 bg-white px-4 py-2 text-xs font-semibold text-[#58546f] shadow-2xs">
              <MapPin className="h-3.5 w-3.5 text-[#c93a18]" />
              Based in Surat, Gujarat &bull; Fluent in English, Hindi &amp; Gujarati
            </span>
          </div>
        </div>
      </section>

      {/* 3. Six Core Competencies Bento (Dark #17132e Hover Invert!) */}
      <section className="border-b border-[#231c50]/10 bg-[#fbf8f2] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#c93a18] uppercase">
              Core Competencies
            </span>
            <h2 className="mt-2 font-head text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-[#17132e] sm:text-[2.8rem]">
              Six ways I create <span className="grad-text italic">commercial impact.</span>
            </h2>
          </div>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETENCIES.map((comp) => {
              const Icon = ICONS[comp.id] || Briefcase;
              return (
                <article
                  key={comp.id}
                  className="group flex flex-col justify-between rounded-[24px] border border-[#231c50]/11 bg-white p-7 shadow-[0_1px_0_rgba(35,28,80,0.05),0_24px_40px_-28px_rgba(35,28,80,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#17132e] hover:bg-[#17132e]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#ff6b4a] text-[#17132e] shadow-[0_8px_22px_-8px_rgba(255,107,74,0.4)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.12em] text-[#58546f] uppercase transition-colors group-hover:text-[#ff6b4a]">
                        {comp.category}
                      </span>
                    </div>
                    <h3 className="mt-5 font-head text-[22px] leading-snug font-semibold text-[#17132e] transition-colors group-hover:text-white">
                      {comp.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#58546f] transition-colors group-hover:text-[#cfcae8]">
                      {comp.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#231c50]/10 pt-3.5 transition-colors group-hover:border-white/15">
                    <span className="text-xs font-medium text-[#58546f] transition-colors group-hover:text-[#cfcae8]">
                      Applied at:{" "}
                      <strong className="font-semibold text-[#17132e] transition-colors group-hover:text-white">
                        {comp.evidence}
                      </strong>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Ascending 4-Step Process Flow (#f5eee2) */}
      <section className="border-b border-[#231c50]/10 bg-[#f5eee2] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#c93a18] uppercase">
              Operating Rhythm
            </span>
            <h2 className="mt-2 font-head text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-[#17132e] sm:text-[2.8rem]">
              How pipeline turns into <span className="grad-text italic">signed revenue.</span>
            </h2>
          </div>

          <div className="mt-12 grid items-end gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OPERATING_FRAMEWORK.map((item, idx) => {
              const isLast = idx === OPERATING_FRAMEWORK.length - 1;
              const minHeights = [
                "lg:min-h-[210px]",
                "lg:min-h-[250px]",
                "lg:min-h-[290px]",
                "lg:min-h-[330px]",
              ];
              return (
                <article
                  key={item.step}
                  className={`flex flex-col justify-between rounded-[26px] p-6 shadow-[0_24px_40px_-28px_rgba(35,28,80,0.3)] transition-transform duration-300 hover:-translate-y-1.5 ${
                    minHeights[idx]
                  } ${
                    isLast
                      ? "bg-[#17132e] text-white"
                      : "border border-[#231c50]/11 bg-white text-[#17132e]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#ff6b4a] font-head text-xl font-semibold text-[#17132e] ring-8 ring-[#ff6b4a]/20">
                      {idx + 1}
                    </span>
                    <span
                      className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${
                        isLast ? "text-[#ffb547]" : "text-[#58546f]"
                      }`}
                    >
                      Stage {item.step}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3
                      className={`font-head text-[22px] leading-tight font-semibold ${
                        isLast ? "text-white" : "text-[#17132e]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isLast ? "text-[#cfcae8]" : "text-[#58546f]"
                      }`}
                    >
                      {item.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
