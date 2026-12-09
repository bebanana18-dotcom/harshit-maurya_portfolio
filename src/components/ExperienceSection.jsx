import { useMemo, useState } from "react";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCES } from "../data/resumeData";

const FILTERS = [
  "All Roles",
  "B2B & Enterprise Sales",
  "B2C & Retail Sales",
  "Marketing & Strategy",
  "Operations & CRM",
];

function handleGlowMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState("All Roles");

  const filteredExperiences = useMemo(() => {
    if (activeFilter === "All Roles") return EXPERIENCES;
    return EXPERIENCES.filter((exp) => exp.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="experience"
      className="no-print border-b border-[#231c50]/10 bg-[#fbf8f2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#c93a18] uppercase">
              Professional Experience
            </span>
            <h2 className="mt-2 font-head text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-[#17132e] sm:text-[2.8rem]">
              Track record across <span className="grad-text italic">sales &amp; strategy.</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#58546f]">
              Proven execution across enterprise security, B2B SaaS market intelligence,
              cross-functional project coordination, and retail financial services.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#17132e] text-white shadow-sm"
                      : "border border-[#231c50]/14 bg-white text-[#58546f] hover:border-[#c93a18]/40 hover:text-[#17132e]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-11 space-y-6">
          {filteredExperiences.map((exp) => (
            <article
              key={exp.id}
              onMouseMove={handleGlowMove}
              className="sr-card sr-card-glow rounded-[28px] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#231c50]/10 pb-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-head text-2xl font-semibold text-[#17132e]">
                      {exp.role}
                    </h3>
                    <span className="rounded-full bg-[#ffe7dd] px-3 py-1 text-xs font-semibold text-[#c93a18]">
                      {exp.sector}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#58546f]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#17132e]">
                      <Building2 className="h-4 w-4 text-[#ff6b4a]" />
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#58546f]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#231c50]/11 bg-[#f5eee2] px-4 py-1.5 text-xs font-semibold text-[#17132e]">
                  <Calendar className="h-3.5 w-3.5 text-[#c93a18]" />
                  {exp.period}
                </div>
              </div>

              <p className="mt-4 text-[15px] font-medium text-[#58546f]">{exp.summary}</p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {exp.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-2xl bg-[#f5eee2]/80 p-4 text-sm leading-relaxed text-[#17132e]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c93a18]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#231c50]/11 bg-white px-3 py-1 text-[11px] font-semibold text-[#58546f]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
