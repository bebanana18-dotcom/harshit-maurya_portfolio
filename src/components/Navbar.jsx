import { useEffect, useState } from "react";
import { Download, FileText, Menu, X } from "lucide-react";
import { PROFILE } from "../data/resumeData";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Capabilities", href: "#competencies" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function BrandEmblem() {
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
      <circle cx="12" cy="23" r="8.5" fill="#ffb547" />
      <circle cx="18" cy="17.5" r="8.5" fill="#ff6b4a" opacity="0.92" />
      <circle cx="24" cy="12" r="8.5" fill="#17132e" />
    </svg>
  );
}

export default function Navbar({ onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 10);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, y / maxScroll) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top 3px Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 right-0 left-0 z-50 h-[3px] origin-left"
        style={{
          background: "linear-gradient(120deg, #e4502f, #b8286a)",
          transform: `scaleX(${scrollProgress})`,
        }}
      />

      <header className="no-print sticky top-3 z-40 mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
        <div
          className={`flex min-h-[64px] items-center justify-between rounded-full border border-[#231c50]/12 bg-[#fbf8f2]/90 px-4 py-2 backdrop-blur-md transition-shadow duration-300 sm:px-6 ${
            stuck ? "shadow-[0_14px_34px_-18px_rgba(35,28,80,0.35)]" : ""
          }`}
        >
          <a
            href="#overview"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <BrandEmblem />
            <span className="font-head text-lg font-semibold tracking-tight text-[#17132e] transition-colors group-hover:text-[#c93a18]">
              {PROFILE.name}
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="sr-nav-link rounded-full px-3 py-2 text-[14px] font-medium text-[#58546f] transition-colors hover:text-[#17132e]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#231c50]/14 bg-white px-4 py-2 text-[13px] font-semibold text-[#17132e] transition hover:-translate-y-0.5 hover:border-[#c93a18]/40"
            >
              <FileText className="h-3.5 w-3.5 text-[#c93a18]" />
              View Resume
            </button>
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeFileName}
              className="sr-btn-coral inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-full border border-[#231c50]/14 bg-white p-2 text-[#17132e] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-[#231c50]/12 bg-white p-4 shadow-xl md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#17132e] hover:bg-[#f5eee2]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2 border-t border-[#231c50]/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#231c50]/14 bg-white px-4 py-2.5 text-sm font-semibold text-[#17132e]"
              >
                <FileText className="h-4 w-4 text-[#c93a18]" />
                View Interactive Resume
              </button>
              <a
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumeFileName}
                className="sr-btn-coral inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
