"use client";

import React, { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import gsap from "gsap";

const DAY_LINES: Record<number, string[]> = {
  0: ["Sunday telemetry nominal. Zero-Trust standing watch."],
  1: ["Monday threat scan ready. Systems hardened."],
  2: ["Tuesday SOC check: All endpoints verified."],
  3: ["Midweek audit check. Proactive defense active."],
  4: ["Thursday defense grid online. Zero compromises."],
  5: ["Friday deployment check. Cloud posture secured."],
  6: ["Weekend perimeter active. Continuous 24/7 watch."],
};

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const typedTargetRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("sn_preloader_seen");
    if (alreadyShown) return;

    setVisible(true);
    sessionStorage.setItem("sn_preloader_seen", "1");

    let typed: Typed | null = null;
    const timer = setTimeout(() => {
      if (!typedTargetRef.current) return;
      const day = new Date().getDay();
      typed = new Typed(typedTargetRef.current, {
        strings: DAY_LINES[day] ?? DAY_LINES[1],
        typeSpeed: 22,
        showCursor: true,
        cursorChar: "_",
        onComplete: () => {
          setTimeout(() => {
            if (!wrapRef.current) {
              setVisible(false);
              return;
            }
            gsap.to(wrapRef.current, {
              yPercent: -100,
              duration: 0.65,
              ease: "power3.inOut",
              onComplete: () => setVisible(false),
            });
          }, 320);
        },
      });
    }, 30);

    return () => {
      clearTimeout(timer);
      typed?.destroy();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[9997] flex flex-col justify-between bg-[#06171d] px-8 py-10 text-[#ebece7]"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#9efcf1]">
        <span>SECURENODE // INITIALIZING DEFENSE MATRIX</span>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="cursor-area cursor-link rounded-full border border-[#214756] px-4 py-1.5 text-[11px] text-[#ebece7] hover:border-[#9efcf1] hover:text-[#9efcf1]"
        >
          Skip
        </button>
      </div>

      <div className="max-w-3xl">
        <p className="mb-3 font-mono text-xs text-[#48798c]">
          [GHAZIABAD_SOC :: TLS 1.3 VERIFIED]
        </p>
        <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
          <span ref={typedTargetRef} />
        </div>
      </div>

      <div className="flex items-center gap-3 text-xs text-[#48798c]">
        <span className="live-dot h-2 w-2 rounded-full bg-[#9efcf1]" />
        <span>Loading SecureNode Digital Experience</span>
      </div>
    </div>
  );
}
