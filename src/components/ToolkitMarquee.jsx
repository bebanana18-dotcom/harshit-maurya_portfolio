import {
  BarChart3,
  Briefcase,
  Compass,
  FileSpreadsheet,
  GitBranch,
  Layers,
  ShieldCheck,
  Target,
  Truck,
  Users,
} from "lucide-react";
import { TOOLKIT_ROW_ONE, TOOLKIT_ROW_TWO } from "../data/resumeData";

function CoralSparkle() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 text-[#c93a18]"
      aria-hidden="true"
    >
      <path
        d="M12 2.5L14.1 9.9L21.5 12L14.1 14.1L12 21.5L9.9 14.1L2.5 12L9.9 9.9L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="18.2" cy="5.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

const ROW_TWO_ICONS = {
  layers: Layers,
  target: Target,
  chart: BarChart3,
  shield: ShieldCheck,
  compass: Compass,
  briefcase: Briefcase,
  gitbranch: GitBranch,
  truck: Truck,
  users: Users,
  file: FileSpreadsheet,
};

function PillBadge({ label, badgeType, iconKey }) {
  const IconComp = iconKey ? ROW_TWO_ICONS[iconKey] || Layers : null;

  return (
    <div className="mx-2 flex shrink-0 items-center gap-3 rounded-full border border-[#231c50]/10 bg-white px-4 py-2.5 shadow-[0_8px_22px_-16px_rgba(35,28,80,0.3)] transition duration-200 hover:-translate-y-[3px] hover:scale-[1.04] hover:border-[#ff6b4a]/60">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5eee2]">
        {badgeType === "sparkle" ? (
          <CoralSparkle />
        ) : (
          <IconComp className="h-3.5 w-3.5 text-[#c93a18]" />
        )}
      </span>
      <span className="whitespace-nowrap text-[14px] font-semibold tracking-tight text-[#17132e]">
        {label}
      </span>
    </div>
  );
}

export default function ToolkitMarquee() {
  const rowOneLoop = [...TOOLKIT_ROW_ONE, ...TOOLKIT_ROW_ONE];
  const rowTwoLoop = [...TOOLKIT_ROW_TWO, ...TOOLKIT_ROW_TWO];

  return (
    <section
      aria-label="Marketing and sales toolkit"
      className="no-print border-b border-[#231c50]/10 bg-[#f5eee2] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[12.8px] font-semibold tracking-[0.08em] text-[#58546f] uppercase">
          Capabilities, Channels &amp; Systems I Work With
        </p>
      </div>

      <div className="marquee-group marq-mask relative mt-7 overflow-hidden">
        <div className="animate-marquee-left py-1.5">
          {rowOneLoop.map((item, idx) => (
            <PillBadge
              key={`r1-${idx}-${item.label}`}
              label={item.label}
              badgeType="sparkle"
            />
          ))}
        </div>

        <div className="animate-marquee-right mt-3 py-1.5">
          {rowTwoLoop.map((item, idx) => (
            <PillBadge
              key={`r2-${idx}-${item.label}`}
              label={item.label}
              iconKey={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
