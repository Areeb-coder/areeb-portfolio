"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import PortfolioExperience from "@/components/portfolio-experience";
import DriverSelection from "@/components/driver-selection";

const INTRO_SEEN_KEY = "areeb-portfolio-intro-seen";
const EXIT_DURATION_MS = 420;

/** Shows the Dot welcome screen once per browser session, then mounts the portfolio experience. */
export default function SiteEntry() {
  const [ready, setReady] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "true";
    } catch {
      // If storage is unavailable, still allow the visitor to enter normally.
    }
    setShowIntro(!seen);
    setReady(true);

    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!showIntro) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro]);

  const enterPortfolio = useCallback(() => {
    if (leaving) return;
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "true");
    } catch {
      // The intro remains dismissible even in restricted storage contexts.
    }
    setLeaving(true);
    exitTimerRef.current = setTimeout(() => {
      setShowIntro(false);
      setLeaving(false);
    }, EXIT_DURATION_MS);
  }, [leaving]);

  return (
    <>
      <div
        className="portfolio-entry"
        aria-hidden={showIntro || !ready}
        inert={showIntro || !ready}
      >
        {ready ? <PortfolioExperience /> : <div className="portfolio-entry-loader" aria-label="Loading portfolio" />}
      </div>
      {ready && showIntro && (
        <DriverSelection onEnter={enterPortfolio} leaving={leaving} />
      )}
    </>
  );
}
