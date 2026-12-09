import { Download, Printer, X } from "lucide-react";
import {
  COMPETENCIES,
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  PROFILE,
  PROJECTS,
} from "../data/resumeData";

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#17132e]/75 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Resume"
    >
      <div className="print-only-resume relative my-4 w-full max-w-4xl rounded-[26px] bg-white shadow-2xl">
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-t-[26px] border-b border-[#231c50]/10 bg-[#f5eee2] px-6 py-4">
          <div>
            <p className="font-head text-base font-semibold text-[#17132e]">
              {PROFILE.name} — Curriculum Vitae
            </p>
            <p className="text-xs text-[#58546f]">
              Executive resume preview &bull; Print or download original PDF
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#231c50]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#17132e] hover:border-[#c93a18]/40"
            >
              <Printer className="h-3.5 w-3.5 text-[#c93a18]" />
              Print
            </button>
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeFileName}
              className="sr-btn-coral inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#231c50]/15 bg-white p-1.5 text-[#58546f] hover:text-[#17132e]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 text-[#17132e] sm:p-10">
          <header className="border-b-2 border-[#17132e] pb-4 text-center">
            <h1 className="font-head text-2xl font-semibold tracking-wide text-[#17132e] uppercase sm:text-3xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-xs font-bold tracking-wider text-[#c93a18] uppercase sm:text-sm">
              {PROFILE.headline}
            </p>
            <p className="mt-1.5 text-xs text-[#58546f]">
              {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
            </p>
          </header>

          <section className="mt-6">
            <h2 className="border-b border-[#231c50]/12 pb-1 text-xs font-bold tracking-widest text-[#17132e] uppercase">
              Professional Summary
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#58546f] sm:text-sm">
              {PROFILE.summary}
            </p>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-[#231c50]/12 pb-1 text-xs font-bold tracking-widest text-[#17132e] uppercase">
              Core Competencies
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {COMPETENCIES.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl bg-[#f5eee2] px-3 py-1.5 text-center text-xs font-semibold text-[#17132e]"
                >
                  {c.title}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-[#231c50]/12 pb-1 text-xs font-bold tracking-widest text-[#17132e] uppercase">
              Work Experience
            </h2>
            <div className="mt-3 space-y-5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#17132e]">
                      {exp.role} | {exp.company}
                    </h3>
                    <span className="text-xs font-semibold text-[#c93a18]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs italic text-[#58546f]">{exp.location}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#58546f]">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-[#231c50]/12 pb-1 text-xs font-bold tracking-widest text-[#17132e] uppercase">
              Academic Research Projects
            </h2>
            <div className="mt-3 space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <h3 className="text-xs font-bold text-[#17132e] sm:text-sm">
                    {proj.title} — {proj.subtitle} ({proj.year})
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#58546f]">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-[#231c50]/12 pb-1 text-xs font-bold tracking-widest text-[#17132e] uppercase">
              Education
            </h2>
            <div className="mt-3 space-y-2">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-1 text-xs sm:flex-row sm:items-baseline"
                >
                  <span className="font-bold text-[#17132e]">{edu.degree}</span>
                  <span className="text-[#58546f]">
                    {edu.institution} | {edu.period} |{" "}
                    <strong className="font-semibold text-[#17132e]">{edu.score}</strong>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="border-b border-[#231c50]/12 pb-1 text-xs font-bold tracking-widest text-[#17132e] uppercase">
              Languages
            </h2>
            <p className="mt-2 text-xs text-[#58546f]">
              {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(" • ")}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
