import { ArrowUpRight } from "lucide-react";
import type { TeamId } from "./TeamPage";

export type FooterLinkType = "Privacy" | "Terms" | "Contact";

interface CtaFooterProps {
  onBookCall?: () => void;
  onViewPricing?: () => void;
  onFooterLinkClick?: (link: FooterLinkType) => void;
  onSelectTeam?: (teamId: TeamId) => void;
}

const CtaFooter = ({
  onFooterLinkClick,
  onSelectTeam,
}: CtaFooterProps) => {
  const footerLinks: FooterLinkType[] = ["Privacy", "Terms", "Contact"];

  const teamItems: { id: TeamId; label: string }[] = [
    { id: "team-a", label: "TEAM A" },
    { id: "team-b", label: "TEAM B" },
    { id: "team-c", label: "TEAM C" },
    { id: "team-d", label: "TEAM D" },
    { id: "team-e", label: "TEAM E" },
  ];

  return (
    <section
      id="cta-section"
      className="relative min-h-screen flex flex-col justify-end py-32 pb-12 px-6 md:px-16 lg:px-24 text-center overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-10 my-auto pt-16">
        <p className="font-heading font-medium uppercase text-lg md:text-2xl text-white/85 tracking-wide mb-3">
          FEATURED EVENT
        </p>
        <h3 className="text-5xl md:text-6xl lg:text-7xl font-heading font-medium uppercase text-white tracking-tight leading-[0.92] max-w-3xl mx-auto mb-4">
          MINUTE MEDICINE
        </h3>
        <p className="text-white/85 font-body font-medium uppercase tracking-wide text-sm md:text-base max-w-xl mx-auto mb-2">
          THINK FAST. DIAGNOSE FAST
        </p>
        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-xl mx-auto">
          A race against the Clock where Medical Knowledge meets quick Thinking
        </p>
      </div>

      {/* Teams Strip */}
      <div className="relative z-10 max-w-6xl w-full mx-auto mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6">
        {teamItems.map((team) => (
          <div key={team.id}>
            <p className="mb-1">
              <button
                type="button"
                onClick={() => onSelectTeam?.(team.id)}
                className="liquid-glass-strong rounded-full px-5 py-2 text-white font-body text-xs font-medium inline-flex items-center gap-1.5 hover:bg-white/10 transition-all cursor-pointer whitespace-nowrap"
              >
                {team.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-10 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/40 font-body font-light text-xs">
          &copy; 2026 Studio. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => {
                if (onFooterLinkClick) {
                  e.preventDefault();
                  onFooterLinkClick(link);
                }
              }}
              className="text-white/40 hover:text-white/70 font-body font-light text-xs transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CtaFooter;
