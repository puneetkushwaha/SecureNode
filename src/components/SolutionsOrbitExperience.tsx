"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS } from "@/data/securenode";
import { usePageTransition } from "./PageTransitionProvider";

gsap.registerPlugin(ScrollTrigger);

export function SolutionsOrbitExperience() {
  const { navigateWithTransition } = usePageTransition();
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const orbitWrapRef = useRef<HTMLDivElement>(null);
  const orbitCardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  // 10 Enterprise Solutions arranged in a balanced circular orbit
  const ringSolutions = useMemo(() => SOLUTIONS, []);

  useEffect(() => {
    const track = trackRef.current;
    const orbitWrap = orbitWrapRef.current;
    const spotlight = spotlightRef.current;
    if (!track || !orbitWrap || !spotlight) return;

    let orbitAngle = 0;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        onUpdate: (self) => {
          const p = self.progress;

          // Stage 1 intro headline smoothly fades & rises out in first 12%
          if (titleRef.current) {
            const titleFade = Math.max(0, 1 - p * 8);
            titleRef.current.style.opacity = String(titleFade);
            titleRef.current.style.transform = `translateY(${-p * 60}px) scale(${1 - p * 0.08})`;
          }

          if (p < 0.1) {
            setActiveIndex(-1);
            orbitWrap.style.opacity = "1";
            orbitWrap.style.transform = "translate3d(0, 0, 0) scale(1)";
            spotlight.style.opacity = "0";
            spotlight.style.pointerEvents = "none";
          } else {
            const detailProgress = (p - 0.1) / 0.9;
            const idx = Math.min(
              SOLUTIONS.length - 1,
              Math.floor(detailProgress * SOLUTIONS.length)
            );
            setActiveIndex(idx);

            const introBlend = Math.min(1, (p - 0.1) / 0.09);
            orbitWrap.style.opacity = String(1 - introBlend * 0.84);
            orbitWrap.style.transform = `translate3d(${-introBlend * 14}%, 0, 0) scale(${1 - introBlend * 0.18})`;
            spotlight.style.opacity = String(introBlend);
            spotlight.style.pointerEvents = introBlend > 0.35 ? "auto" : "none";
          }
        },
      });
    }, track);

    const tickerFn = () => {
      const dt = gsap.ticker.deltaRatio();
      if (!pausedRef.current) {
        orbitAngle += 0.0022 * dt;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;
      const rx = isMobile
        ? Math.min(vw * 0.35, 145)
        : Math.min(vw * 0.31, 430);
      const ry = isMobile
        ? Math.min(vw * 0.34, 150)
        : Math.min(vh * 0.28, 250);
      const yOffset = isMobile ? 22 : 34;
      const total = ringSolutions.length;

      for (let i = 0; i < total; i++) {
        const el = orbitCardRefs.current[i];
        if (!el) continue;
        const theta = (i / total) * Math.PI * 2 + orbitAngle;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry + yOffset;
        const depthScale = 0.88 + 0.12 * ((Math.sin(theta) + 1) / 2);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${depthScale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(50 + Math.sin(theta) * 20));
      }
    };

    gsap.ticker.add(tickerFn);

    return () => {
      gsap.ticker.remove(tickerFn);
      ctx.revert();
    };
  }, [ringSolutions.length]);

  // Animate spotlight card + details whenever activeIndex changes
  useEffect(() => {
    if (activeIndex < 0 || !spotlightRef.current) return;
    const card = spotlightRef.current.querySelector("[data-spotlight-card]");
    const copy = spotlightRef.current.querySelector("[data-spotlight-copy]");
    if (card) {
      gsap.fromTo(
        card,
        { scale: 0.9, y: 26, opacity: 0.45 },
        { scale: 1, y: 0, opacity: 1, duration: 0.52, ease: "power3.out" }
      );
    }
    if (copy) {
      gsap.fromTo(
        copy,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, ease: "power3.out", delay: 0.05 }
      );
    }
  }, [activeIndex]);

  const jumpToSolution = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = track.offsetHeight - window.innerHeight;
    const targetProgress = 0.1 + ((idx + 0.45) / SOLUTIONS.length) * 0.9;
    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const currentSolution =
    activeIndex >= 0 ? SOLUTIONS[activeIndex] : SOLUTIONS[0];

  return (
    <div
      ref={trackRef}
      data-background="light"
      className="relative h-[520vh] bg-[#ebece7]"
    >
      <section className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#ebece7] pt-16 text-[#06171d]">
        {/* Stage 1: Centered Headline inside Orbit Ring */}
        <div
          ref={titleRef}
          className="pointer-events-none relative z-[140] flex max-w-xs flex-col items-center px-4 pt-8 text-center sm:max-w-sm"
        >
          <h1 className="font-display text-3xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-black sm:text-5xl lg:text-[48px]">
            Stacks That
            <br />
            Scale.
          </h1>
          <p className="mt-4 text-xs font-medium tracking-wide text-[#405c66] sm:text-sm">
            Scroll to explore 10 modules · Click any card
          </p>
        </div>

        {/* Stage 1: Pure-Image Auto-Rotating Circular Orbit */}
        <div
          ref={orbitWrapRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 will-change-transform"
        >
          {ringSolutions.map((sol, idx) => (
            <Link
              key={sol.id}
              ref={(el) => {
                orbitCardRefs.current[idx] = el;
              }}
              href={`/solutions/${sol.id}`}
              aria-label={sol.title}
              title={sol.title}
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition(`/solutions/${sol.id}`);
              }}
              onMouseEnter={() => {
                pausedRef.current = true;
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
              }}
              className="cursor-area cursor-arrow group pointer-events-auto absolute h-[140px] w-[108px] overflow-hidden rounded-[18px] bg-[#06171d] shadow-xl transition-transform duration-300 hover:shadow-2xl sm:h-[175px] sm:w-[135px] lg:h-[192px] lg:w-[150px]"
            >
              <Image
                src={sol.image}
                alt={sol.title}
                fill
                sizes="(max-width: 768px) 130px, 165px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>

        {/* Stage 2: One-by-One Expanded Pure Image Card + Solution Details */}
        <div
          ref={spotlightRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="pointer-events-none absolute inset-0 z-[160] flex items-center justify-center pt-16 transition-opacity duration-300"
        >
          <div className="container-mater">
            <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              {/* Left: Pure Image Card */}
              <div className="lg:col-span-5">
                <Link
                  data-spotlight-card
                  href={`/solutions/${currentSolution.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition(`/solutions/${currentSolution.id}`);
                  }}
                  className="cursor-area cursor-arrow group relative block aspect-[4/4.6] w-full overflow-hidden rounded-[24px] bg-[#06171d] shadow-2xl will-change-transform"
                >
                  <Image
                    src={currentSolution.image}
                    alt={currentSolution.title}
                    fill
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </div>

              {/* Right: Clean Solution Details Outside the Card */}
              <div data-spotlight-copy className="lg:col-span-7">
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
                  <span>
                    {String(Math.max(1, activeIndex + 1)).padStart(2, "0")} /{" "}
                    {SOLUTIONS.length}
                  </span>
                  <span>—</span>
                  <span className="text-[#00364b]">{currentSolution.tag}</span>
                </div>

                <h2 className="font-display mt-4 text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-black sm:text-5xl lg:text-[52px]">
                  {currentSolution.title}
                </h2>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#405c66] sm:text-lg">
                  {currentSolution.description}
                </p>

                {/* Key Features */}
                <ul className="mt-6 space-y-2.5">
                  {currentSolution.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#06171d]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00364b]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/solutions/${currentSolution.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateWithTransition(`/solutions/${currentSolution.id}`);
                    }}
                    className="cursor-area cursor-arrow inline-flex items-center gap-2.5 rounded-full bg-[#00364b] px-7 py-3.5 text-sm font-semibold text-[#9efcf1] transition-all duration-300 hover:bg-[#06171d] hover:text-[#fffa78]"
                  >
                    <span>Explore {currentSolution.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <span className="text-xs font-semibold text-[#48798c]">
                    {currentSolution.benefits[0]}
                  </span>
                </div>

                {/* Clickable Step Dots */}
                <div className="mt-8 flex items-center gap-2">
                  {SOLUTIONS.map((sol, idx) => (
                    <button
                      key={sol.id}
                      type="button"
                      aria-label={`Jump to ${sol.title}`}
                      onClick={() => jumpToSolution(idx)}
                      className={`cursor-area cursor-link h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-8 bg-[#00364b]"
                          : "w-2 bg-[#06171d]/20 hover:bg-[#00364b]/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
