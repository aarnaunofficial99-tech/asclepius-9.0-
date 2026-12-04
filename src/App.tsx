/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, type FormEvent } from "react";
import { X, Check, ArrowUpRight } from "lucide-react";
import HeroSection from "./components/HeroSection";
import CtaFooter, { type FooterLinkType } from "./components/CtaFooter";
import TeamPage, { TEAMS, type TeamId } from "./components/TeamPage";

type ActiveModal =
  | null
  | { type: "call" }
  | { type: "pricing" }
  | { type: "legal"; topic: FooterLinkType };

const BACKGROUND_VIDEO_SRC =
  "/assets/aistudio/From_Klickpin.com-_1092122978546970829-pin-id-1092122978546970829_0a068c28.mp4";

function getTeamFromHash(): TeamId | null {
  const hash = window.location.hash.replace("#", "") as TeamId;
  return TEAMS.some((t) => t.id === hash) ? hash : null;
}

export default function App() {
  const [activeTeamId, setActiveTeamId] = useState<TeamId | null>(() =>
    getTeamFromHash()
  );
  const [modal, setModal] = useState<ActiveModal>(null);
  const [callSubmitted, setCallSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectNote, setProjectNote] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      setActiveTeamId(getTeamFromHash());
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateToTeam = (teamId: TeamId) => {
    window.location.hash = teamId;
    setActiveTeamId(teamId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateHome = () => {
    window.history.pushState(null, "", window.location.pathname);
    setActiveTeamId(null);
    setTimeout(() => {
      const el = document.getElementById("cta-section");
      el?.scrollIntoView({ behavior: "smooth" });
    }, 30);
  };

  const handleCallSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setCallSubmitted(true);
  };

  const closeModal = () => {
    setModal(null);
    setCallSubmitted(false);
  };

  const scrollToCta = () => {
    const el = document.getElementById("cta-section");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const activeTeam = activeTeamId
    ? TEAMS.find((t) => t.id === activeTeamId) ?? null
    : null;

  return (
    <div className="relative min-h-screen bg-black text-white font-body">
      {/* Single Shared Background Video */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          src={BACKGROUND_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div
          className="absolute top-0 left-0 right-0"
          style={{
            height: "200px",
            background: "linear-gradient(to bottom, black, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "200px",
            background: "linear-gradient(to top, black, transparent)",
          }}
        />
      </div>

      {/* Pages */}
      <div className="relative z-10">
        {activeTeam ? (
          <TeamPage
            team={activeTeam}
            onBack={navigateHome}
            onSelectTeam={navigateToTeam}
            onBookCall={() => {
              setCallSubmitted(false);
              setModal({ type: "call" });
            }}
          />
        ) : (
          <>
            <HeroSection
              onScrollDown={scrollToCta}
              onBookCall={() => {
                setCallSubmitted(false);
                setModal({ type: "call" });
              }}
              onViewPricing={() => setModal({ type: "pricing" })}
            />

            <CtaFooter
              onBookCall={() => {
                setCallSubmitted(false);
                setModal({ type: "call" });
              }}
              onViewPricing={() => setModal({ type: "pricing" })}
              onFooterLinkClick={(topic) => setModal({ type: "legal", topic })}
              onSelectTeam={navigateToTeam}
            />
          </>
        )}
      </div>

      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-6"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="liquid-glass-strong rounded-3xl max-w-lg w-full p-8 text-left bg-black/70"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="font-heading font-medium text-3xl text-white tracking-tight">
                  {modal.type === "call" && "Book a Strategy Call"}
                  {modal.type === "pricing" && "Studio Pricing"}
                  {modal.type === "legal" && modal.topic}
                </h3>
                <p className="text-white/50 text-xs font-light mt-1">
                  {modal.type === "call" &&
                    "30-minute discovery session with our design team."}
                  {modal.type === "pricing" &&
                    "Transparent engagements tailored to launch velocity."}
                  {modal.type === "legal" && "Studio · 2026"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="rounded-full p-2 text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modal.type === "call" &&
              (callSubmitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="text-white text-base font-medium mb-1">
                    Request received
                  </p>
                  <p className="text-white/60 text-sm font-light mb-6">
                    We&apos;ll send calendar times to {email} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium hover:bg-white/90 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCallSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs text-white/60 mb-1.5 font-light">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/60 mb-1.5 font-light">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/60 mb-1.5 font-light">
                      Project Scope (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={projectNote}
                      onChange={(e) => setProjectNote(e.target.value)}
                      placeholder="New marketing site, product launch, or design refresh..."
                      className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 resize-none"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="rounded-full px-5 py-2.5 text-sm text-white/70 hover:text-white transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium flex items-center gap-2 hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Confirm Request
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              ))}

            {modal.type === "pricing" && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-sm font-medium text-white">
                      Launch Sprint
                    </span>
                    <span className="text-lg font-medium text-white tabular-nums">
                      $4,800
                    </span>
                  </div>
                  <p className="text-xs text-white/60 font-light">
                    Custom landing page, motion system, and responsive build in
                    10 days.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-sm font-medium text-white">
                      Full Studio Retainer
                    </span>
                    <span className="text-lg font-medium text-white tabular-nums">
                      $9,500 / mo
                    </span>
                  </div>
                  <p className="text-xs text-white/60 font-light">
                    Continuous product design, AI-assisted prototyping, and
                    frontend engineering.
                  </p>
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setCallSubmitted(false);
                      setModal({ type: "call" });
                    }}
                    className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium flex items-center gap-2 hover:bg-white/90 transition-colors cursor-pointer"
                  >
                    Book a Call
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {modal.type === "legal" && (
              <div className="space-y-3 text-sm text-white/70 font-light leading-relaxed">
                {modal.topic === "Privacy" && (
                  <p>
                    We collect only the contact details you submit when booking
                    a strategy call and never sell or share your information
                    with third parties.
                  </p>
                )}
                {modal.topic === "Terms" && (
                  <p>
                    All project timelines, deliverables, and intellectual
                    property transfers are governed by a straightforward statement
                    of work agreed prior to kickoff.
                  </p>
                )}
                {modal.topic === "Contact" && (
                  <p>
                    Reach our team directly at{" "}
                    <span className="text-white font-normal">
                      hello@studio.design
                    </span>{" "}
                    or book a free 30-minute strategy call using the button
                    above.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
