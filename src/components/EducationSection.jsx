import { Award, GraduationCap, Languages } from "lucide-react";
import { EDUCATION, LANGUAGES } from "../data/resumeData";

export default function EducationSection() {
  const degrees = EDUCATION.filter((e) => e.featured);
  const schooling = EDUCATION.filter((e) => !e.featured);

  return (
    <section
      id="education"
      className="no-print border-b border-[#231c50]/10 bg-[#fbf8f2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.14em] text-[#c93a18] uppercase">
            Academic Foundation
          </span>
          <h2 className="mt-2 font-head text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-[#17132e] sm:text-[2.8rem]">
            BBA &amp; MBA in <span className="grad-text italic">Marketing.</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#58546f]">
            Five years of dedicated business and marketing specialization linking buyer psychology
            with commercial sales performance.
          </p>
        </div>

        {/* MBA & BBA Cards with SquadRise Pastel Header Illustrations (.ill.i1 / .ill.i2) */}
        <div className="mt-11 grid gap-6 md:grid-cols-2">
          {degrees.map((edu, index) => {
            const isMba = index === 0;
            return (
              <article
                key={edu.degree}
                className="sr-card overflow-hidden rounded-[30px]"
              >
                <div
                  className={`flex items-center justify-between px-7 py-5 ${
                    isMba ? "bg-[#ffe7dd]" : "bg-[#fff1cf]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#ff6b4a] text-[#17132e] shadow-xs">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#17132e] shadow-2xs">
                      {edu.period}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#17132e] px-3.5 py-1 text-xs font-semibold text-white">
                    {edu.score}
                  </span>
                </div>

                <div className="p-7 sm:p-8">
                  <h3 className="font-head text-2xl font-semibold text-[#17132e] sm:text-[26px]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#c93a18]">
                    {edu.institution}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#58546f]">
                    {edu.focus}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Schooling & Languages Strip */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="sr-card rounded-[26px] p-6 sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#17132e]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ffe7dd] text-[#c93a18]">
                <Award className="h-4 w-4" />
              </span>
              Foundational Schooling
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {schooling.map((item) => (
                <div
                  key={item.degree}
                  className="rounded-2xl bg-[#f5eee2] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#17132e]">
                      {item.degree}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#c93a18]">
                      {item.score}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#58546f]">{item.institution}</p>
                  <p className="mt-1 text-[11px] font-medium text-[#58546f]">
                    Class of {item.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="sr-card rounded-[26px] p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#17132e]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ddf3e8] text-[#0f9d6b]">
                <Languages className="h-4 w-4" />
              </span>
              Languages &amp; Fluency
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#58546f]">
              Multi-lingual fluency supporting leadership decks and regional Gujarat field sales.
            </p>
            <div className="mt-4 space-y-2.5">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between rounded-2xl bg-[#f5eee2] px-4 py-2.5"
                >
                  <span className="text-sm font-semibold text-[#17132e]">
                    {lang.name}
                  </span>
                  <span className="rounded-full bg-white px-3 py-0.5 text-xs font-medium text-[#58546f]">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
