"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import DotMascot from "@/components/dot/DotMascot";

type DriverSelectionProps = {
  onEnter: () => void;
  leaving: boolean;
};

/** First-visit welcome screen. Dot is the visual guide; Scout remains the in-site assistant. */
export default function DriverSelection({
  onEnter,
  leaving,
}: DriverSelectionProps) {
  const skipRef = useRef<HTMLButtonElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    enterRef.current?.focus({ preventScroll: true });
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onEnter();
      return;
    }

    if (event.key !== "Tab") return;

    // Keep keyboard focus inside the modal while the portfolio is covered.
    if (event.shiftKey && document.activeElement === skipRef.current) {
      event.preventDefault();
      enterRef.current?.focus();
    } else if (!event.shiftKey && document.activeElement === enterRef.current) {
      event.preventDefault();
      skipRef.current?.focus();
    }
  };

  return (
    <section
      className={`driver-overlay${leaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="driver-title"
      aria-describedby="driver-description"
      onKeyDown={handleKeyDown}
    >
      <header className="driver-topbar">
        <div className="driver-wordmark" aria-label="Areeb Khalid">
          AK<span>®</span>
        </div>
        <p className="driver-topline">INDEPENDENT DIGITAL EXPERIENCE <i /> 2026</p>
        <button
          ref={skipRef}
          className="driver-skip"
          type="button"
          onClick={onEnter}
        >
          SKIP INTRO <ArrowUpRight size={14} strokeWidth={1.8} />
        </button>
      </header>

      <div className="driver-stage">
        <div className="driver-side-note driver-side-note-left" aria-hidden="true">
          <span>01 / 01</span>
          <p>A little curiosity goes a long way.</p>
        </div>

        <div className="driver-center">
          <div className="driver-mascot-wrap">
            <div className="driver-orbit driver-orbit-outer" />
            <div className="driver-orbit driver-orbit-inner" />
            <span className="driver-orbit-point driver-orbit-point-a" />
            <span className="driver-orbit-point driver-orbit-point-b" />
            <DotMascot
              size="min(58vh, 500px)"
              particleCount={760}
              backgroundColor="#FAFAAC"
              particleColor="#080808"
              interactive
              ariaLabel="Dot, a floating sphere made of black particles with expressive eyes and a round mouth"
              className="driver-dot"
            />
            <span className="driver-mascot-caption">DOT / ONLINE</span>
          </div>

          <div className="driver-copy">
            <p className="driver-eyebrow"><span /> MEET YOUR GUIDE</p>
            <h1 id="driver-title">A new perspective<br />starts with <em>curiosity.</em></h1>
            <p id="driver-description">This is Dot. Move your cursor around and say hello before stepping inside.</p>
          </div>
        </div>

        <div className="driver-side-note driver-side-note-right" aria-hidden="true">
          <span>INTERACTIVE COMPANION</span>
          <p>Move your cursor. Dot follows your lead.</p>
        </div>
      </div>

      <footer className="driver-dock">
        <div className="driver-dock-profile">
          <div className="driver-dock-symbol" aria-hidden="true"><span /><span /><i /></div>
          <div className="driver-dock-copy">
            <small>YOUR DRIVER <b>01 / 01</b></small>
            <strong>DOT</strong>
            <span>Curiosity, in motion.</span>
          </div>
        </div>

        <div className="driver-dock-status" aria-hidden="true">
          <div className="driver-status-track"><span /></div>
          <small>THE PORTFOLIO IS READY</small>
        </div>

        <button
          ref={enterRef}
          className="driver-enter"
          type="button"
          onClick={onEnter}
        >
          ENTER PORTFOLIO <ArrowRight size={17} strokeWidth={1.8} />
        </button>
      </footer>
    </section>
  );
}
