import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onScrollDown: () => void;
  onBookCall?: () => void;
  onViewPricing?: () => void;
}

const HeroSection = ({ onScrollDown }: HeroSectionProps) => {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-between px-6 md:px-16 lg:px-24 pt-8 pb-14 overflow-hidden"
    >
      {/* Top Navigation Bar */}
      <header className="relative z-10 flex items-center justify-between gap-8 max-w-6xl w-full mx-auto">
        <a
          href="#hero-section"
          className="font-heading font-medium text-2xl md:text-3xl text-white tracking-tight whitespace-nowrap shrink-0"
        >
          Asclepius
        </a>
      </header>

      {/* Center Hero Content */}
      <div className="relative z-10 text-center my-auto py-16">
        <p className="font-heading font-medium uppercase text-[17px] text-white/85 tracking-wide mb-3">
          an experience beyond the ordinary
        </p>
        <h1 className="text-[97px] font-heading font-normal text-white tracking-tight leading-[0.92] max-w-4xl mx-auto mb-4 text-balance">
          Welcome to
        </h1>
        <h2 className="text-[84px] font-heading font-medium uppercase text-white tracking-tight leading-[0.92] max-w-4xl mx-auto mb-4">
          ASCLEPIUS 9.0
        </h2>
        <p className="font-heading font-medium uppercase text-lg md:text-2xl text-white/85 tracking-wide mb-10">
          presented by jss
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={onScrollDown}
            className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-all font-body cursor-pointer whitespace-nowrap shrink-0"
          >
            Scroll Down
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
