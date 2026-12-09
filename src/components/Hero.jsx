import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROFILE } from "../data/resumeData";

const FLOATING_PILLS = [
  { title: "B2B Acquisition", sub: "SIS V Protect • Enterprise", bobClass: "animate-bob-1" },
  { title: "Market Research", sub: "NatRIX Software • Strategy", bobClass: "animate-bob-2" },
  { title: "CRM Pipelines", sub: "Dolphy India • Dashboards", bobClass: "animate-bob-3" },
  { title: "B2C Retail Sales", sub: "HDB Financial • Field Ops", bobClass: "animate-bob-4" },
];

export default function Hero({ onOpenResume }) {
  const [copiedField, setCopiedField] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  return (
    <section
      id="overview"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="no-print relative overflow-hidden border-b border-[#231c50]/10 bg-[#fbf8f2] pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      {/* SquadRise Hairline Grid + Drifting Aurora Wash */}
      <div aria-hidden="true" className="sr-grid-overlay pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="animate-aurora-1 pointer-events-none absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full bg-[#ff6b4a]/16 blur-[70px]"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-2 pointer-events-none absolute top-10 right-0 h-[400px] w-[460px] rounded-full bg-[#ffb547]/26 blur-[70px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#231c50]/12 bg-white px-4 py-1.5 text-[13px] font-semibold text-[#17132e] shadow-2xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0f9d6b] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0f9d6b]" />
              </span>
              MBA &amp; BBA in Marketing &bull; Open for Sales &amp; Strategy Roles
            </div>

            <h1 className="mt-6 font-head text-[2.65rem] leading-[1.08] font-semibold tracking-[-0.025em] text-[#17132e] sm:text-6xl lg:text-[4rem]">
              Sales &amp; marketing strategist,{" "}
              <span className="grad-text italic">ready to scale.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.62] text-[#58546f] sm:text-[18.5px]">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumeFileName}
                className="sr-btn-coral group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold"
              >
                <Download className="h-4 w-4" />
                Download Resume
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#231c50]/14 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#17132e] shadow-2xs transition hover:-translate-y-0.5 hover:border-[#c93a18]/35"
              >
                <FileText className="h-4 w-4 text-[#c93a18]" />
                Interactive Resume
              </button>
            </div>

            {/* 3-item Trust Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#58546f]">
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#c93a18]" />
                MBA &amp; BBA Marketing
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0f9d6b]" />
                2+ Years B2B &amp; B2C Sales
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#c93a18]" />
                Surat, Gujarat
              </span>
            </div>
          </div>

          {/* Right Column: SquadRise Stage Diagram (Conic Border Card + SVG Wires + Floating Pills) */}
          <div className="relative lg:col-span-6">
            <div className="relative grid items-center gap-5 sm:grid-cols-12">
              {/* Conic-gradient animated Dossier Card */}
              <div
                className="sr-conic-frame relative z-10 sm:col-span-7"
                style={{
                  transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -8}px, 0)`,
                  transition: "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
                }}
              >
                <div className="rounded-[24px] bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#58546f] uppercase">
                      Candidate Profile
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f9d6b]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#0f9d6b]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0f9d6b]" />
                      Verified
                    </span>
                  </div>

                  <h2 className="mt-2 font-head text-2xl font-semibold tracking-tight text-[#17132e]">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#c93a18]">
                    {PROFILE.headline}
                  </p>

                  <div className="mt-4 space-y-2 border-y border-[#231c50]/10 py-3.5 text-[11.5px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="shrink-0 text-[#58546f]">Postgraduate</span>
                      <span className="whitespace-nowrap font-semibold text-[#17132e]">
                        MBA Marketing (7.8 CGPA)
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="shrink-0 text-[#58546f]">Undergraduate</span>
                      <span className="whitespace-nowrap font-semibold text-[#17132e]">
                        BBA Marketing (6.33 CGPA)
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="shrink-0 text-[#58546f]">Languages</span>
                      <span className="whitespace-nowrap font-semibold text-[#17132e]">
                        EN &bull; HI &bull; GU
                      </span>
                    </div>
                  </div>

                  {/* Quick Copy Email / Phone */}
                  <div className="mt-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-[#f5eee2] px-3 py-2 text-xs">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="flex min-w-0 items-center gap-1.5 truncate font-medium text-[#17132e] hover:text-[#c93a18]"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#c93a18]" />
                        <span className="truncate">{PROFILE.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.email, "email")}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#58546f] shadow-2xs hover:text-[#17132e]"
                      >
                        {copiedField === "email" ? (
                          <>
                            <Check className="h-3 w-3 text-[#0f9d6b]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 rounded-xl bg-[#f5eee2] px-3 py-2 text-xs">
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                        className="flex items-center gap-1.5 font-medium text-[#17132e] hover:text-[#c93a18]"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#c93a18]" />
                        <span>{PROFILE.phone}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.phone, "phone")}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#58546f] shadow-2xs hover:text-[#17132e]"
                      >
                        {copiedField === "phone" ? (
                          <>
                            <Check className="h-3 w-3 text-[#0f9d6b]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                      style={{ background: "linear-gradient(120deg, #e4502f, #b8286a)" }}
                    >
                      4 verified roles matched
                    </span>
                    <a
                      href="#experience"
                      className="text-xs font-semibold text-[#c93a18] hover:underline"
                    >
                      Explore &rarr;
                    </a>
                  </div>
                </div>
              </div>

              {/* Curved Dashed SVG Connector Wires (Desktop) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 340"
                className="pointer-events-none absolute top-4 left-[53%] z-0 hidden h-[320px] w-[120px] sm:block"
                fill="none"
              >
                <path
                  id="wire0"
                  d="M0 155 C45 155, 55 40, 115 40"
                  stroke="#e4502f"
                  strokeOpacity="0.55"
                  strokeWidth="1.6"
                  strokeDasharray="5 5"
                />
                <path
                  d="M0 165 C45 165, 55 125, 115 125"
                  stroke="#e4502f"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  strokeDasharray="5 5"
                />
                <path
                  d="M0 175 C45 175, 55 210, 115 210"
                  stroke="#e4502f"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  strokeDasharray="5 5"
                />
                <path
                  d="M0 185 C45 185, 55 295, 115 295"
                  stroke="#e4502f"
                  strokeOpacity="0.55"
                  strokeWidth="1.6"
                  strokeDasharray="5 5"
                />
                <circle r="4.5" fill="#ff6b4a">
                  <animateMotion dur="4.6s" repeatCount="indefinite">
                    <mpath href="#wire0" />
                  </animateMotion>
                </circle>
              </svg>

              {/* Floating Bobbing Role Pills */}
              <div
                className="relative z-10 flex flex-col gap-3 sm:col-span-5"
                style={{
                  transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 12}px, 0)`,
                  transition: "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
                }}
              >
                {FLOATING_PILLS.map((pill) => (
                  <div
                    key={pill.title}
                    className={`${pill.bobClass} flex items-center justify-between gap-2.5 rounded-full border border-[#231c50]/11 bg-white px-4 py-2.5 shadow-[0_14px_30px_-18px_rgba(35,28,80,0.35)]`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0f9d6b]" />
                      <div className="leading-tight">
                        <p className="text-xs font-semibold text-[#17132e]">{pill.title}</p>
                        <p className="text-[11px] text-[#58546f]">{pill.sub}</p>
                      </div>
                    </div>
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ background: "linear-gradient(120deg, #e4502f, #b8286a)" }}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
