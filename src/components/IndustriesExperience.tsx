"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/securenode";
import { MaterButton } from "./MaterButton";
import { usePageTransition } from "./PageTransitionProvider";

gsap.registerPlugin(ScrollTrigger);

export function IndustriesExperience() {
  const { navigateWithTransition } = usePageTransition();
  const trackRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const deckCardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inDeckStage, setInDeckStage] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const intro = introRef.current;
    const stage = stageRef.current;
    if (!track || !intro || !stage) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;

          // Stage 1 intro smoothly scales & fades out in first 12%
          const introFade = Math.max(0, 1 - p * 8.5);
          intro.style.opacity = String(introFade);
          intro.style.transform = `translateY(${-p * 70}px) scale(${1 - p * 0.1})`;
          intro.style.pointerEvents = introFade > 0.25 ? "auto" : "none";

          if (p < 0.1) {
            setInDeckStage(false);
            setActiveIndex(0);
            stage.style.opacity = "0";
            stage.style.pointerEvents = "none";
          } else {
            setInDeckStage(true);
            const blend = Math.min(1, (p - 0.1) / 0.08);
            stage.style.opacity = String(blend);
            stage.style.pointerEvents = blend > 0.3 ? "auto" : "none";

            const deckProgress = (p - 0.1) / 0.9;
            const exactIdx = deckProgress * INDUSTRIES.length;
            const idx = Math.min(
              INDUSTRIES.length - 1,
              Math.floor(exactIdx)
            );
            setActiveIndex(idx);

            // Smooth stacked card depth + glide transitions for each sector card
            INDUSTRIES.forEach((_, i) => {
              const cardEl = deckCardRefs.current[i];
              if (!cardEl) return;

              const diff = i - idx;
              if (diff < 0) {
                // Past cards tuck cleanly behind/above with subtle tilt
                const depth = Math.min(2, Math.abs(diff));
                cardEl.style.opacity = String(Math.max(0, 1 - depth * 0.42));
                cardEl.style.transform = `translate3d(${-depth * 14}px, ${-depth * 18}px, 0) scale(${1 - depth * 0.06}) rotate(${-depth * 2}deg)`;
                cardEl.style.zIndex = String(20 - depth);
                cardEl.style.pointerEvents = "none";
              } else if (diff === 0) {
                // Active card sits crisp in front
                cardEl.style.opacity = "1";
                cardEl.style.transform =
                  "translate3d(0, 0, 0) scale(1) rotate(0deg)";
                cardEl.style.zIndex = "40";
                cardEl.style.pointerEvents = "auto";
              } else {
                // Upcoming cards stack smoothly below/right ready to glide in
                const ahead = Math.min(2, diff);
                cardEl.style.opacity = diff === 1 ? "0.4" : "0";
                cardEl.style.transform = `translate3d(${ahead * 24}px, ${ahead * 48}px, 0) scale(${1 - ahead * 0.05}) rotate(${ahead * 2}deg)`;
                cardEl.style.zIndex = String(15 - ahead);
                cardEl.style.pointerEvents = "none";
              }
            });
          }
        },
      });
    }, track);

    return () => ctx.revert();
  }, []);

  // Crisp stagger transition on left-side industry text when activeIndex changes
  useEffect(() => {
    if (!inDeckStage || !copyRef.current) return;
    const items = copyRef.current.querySelectorAll("[data-ind-anim]");
    if (items.length === 0) return;
    gsap.fromTo(
      items,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [activeIndex, inDeckStage]);

  const jumpToSector = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = track.offsetHeight - window.innerHeight;
    const targetProgress = 0.1 + ((idx + 0.45) / INDUSTRIES.length) * 0.9;
    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const currentIndustry = INDUSTRIES[activeIndex] ?? INDUSTRIES[0];

  return (
    <div data-background="light" className="bg-[#ebece7]">
      {/* ========================================================
          SCROLL-DRIVEN TRANSITION STAGE (h-[440vh])
         ======================================================== */}
      <div ref={trackRef} className="relative h-[440vh]">
        <section className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden pt-20">
          {/* Stage 1: Intro Headline + 5 Pure Sector Preview Strip */}
          <div
            ref={introRef}
            className="container-mater relative z-20 flex flex-col items-center text-center will-change-transform"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48798c]">
              INDUSTRIES WE SERVE
            </p>
            <h1 className="font-display mt-4 max-w-4xl text-5xl font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-black sm:text-7xl lg:text-[78px]">
              Sectors We
              <br />
              Fortify.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#405c66] sm:text-lg">
              Scroll to transition through 5 critical industries and explore how
              SecureNode protects regulated digital infrastructure.
            </p>

            {/* 5 Pure Image Sector Previews (Zero text inside images) */}
            <div className="mt-10 grid w-full max-w-4xl grid-cols-5 gap-3 sm:gap-4">
              {INDUSTRIES.map((ind, idx) => (
                <button
                  key={ind.id}
                  type="button"
                  aria-label={`Explore ${ind.title}`}
                  title={ind.title}
                  onClick={() => jumpToSector(idx)}
                  className="cursor-area cursor-arrow group relative aspect-[3/4] overflow-hidden rounded-[18px] bg-[#06171d] shadow-lg transition-transform duration-300 hover:-translate-y-2"
                >
                  <Image
                    src={ind.image}
                    alt={ind.title}
                    fill
                    sizes="(max-width: 768px) 18vw, 180px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Stage 2: Stacked Deck + Split Sector Transition */}
          <div
            ref={stageRef}
            style={{ opacity: 0, pointerEvents: "none" }}
            className="absolute inset-0 z-30 flex items-center pt-16 transition-opacity duration-300"
          >
            <div className="container-mater">
              <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                {/* Left Column: Animated Sector Copy & Selector */}
                <div ref={copyRef} className="lg:col-span-6">
                  <div
                    data-ind-anim
                    className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]"
                  >
                    <span>
                      0{activeIndex + 1} / 0{INDUSTRIES.length}
                    </span>
                    <span>—</span>
                    <span className="text-[#00364b]">
                      {currentIndustry.tag}
                    </span>
                  </div>

                  <h2
                    data-ind-anim
                    className="font-display mt-4 text-4xl font-extrabold leading-[1.0] tracking-[-0.03em] text-black sm:text-5xl lg:text-[58px]"
                  >
                    {currentIndustry.title}
                  </h2>

                  <p
                    data-ind-anim
                    className="mt-3 text-sm font-bold uppercase tracking-wider text-[#1ab6a4]"
                  >
                    {currentIndustry.metric}
                  </p>

                  <p
                    data-ind-anim
                    className="mt-4 max-w-xl text-base leading-relaxed text-[#405c66] sm:text-lg"
                  >
                    {currentIndustry.overview}
                  </p>

                  <ul data-ind-anim className="mt-6 space-y-2.5">
                    {currentIndustry.approach.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#06171d]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00364b]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    data-ind-anim
                    className="mt-8 flex flex-wrap items-center gap-4"
                  >
                    <Link
                      href={`/industries/${currentIndustry.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateWithTransition(
                          `/industries/${currentIndustry.id}`
                        );
                      }}
                      className="cursor-area cursor-arrow inline-flex items-center gap-2.5 rounded-full bg-[#00364b] px-7 py-3.5 text-sm font-semibold text-[#9efcf1] transition-all duration-300 hover:bg-[#06171d] hover:text-[#fffa78]"
                    >
                      <span>Open {currentIndustry.title} Playbook</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {/* Interactive Sector Switcher Tabs */}
                  <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#d9d3c6] pt-5">
                    {INDUSTRIES.map((ind, idx) => (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => jumpToSector(idx)}
                        className={`cursor-area cursor-link rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                          idx === activeIndex
                            ? "bg-[#06171d] text-[#fffa78]"
                            : "text-[#405c66] hover:bg-[#dfe2d2] hover:text-black"
                        }`}
                      >
                        {ind.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Column: Stacked Pure-Image Deck with Smooth Depth Transitions */}
                <div className="relative h-[380px] sm:h-[460px] lg:col-span-6 lg:h-[520px]">
                  {INDUSTRIES.map((ind, idx) => (
                    <Link
                      key={ind.id}
                      ref={(el) => {
                        deckCardRefs.current[idx] = el;
                      }}
                      href={`/industries/${ind.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateWithTransition(`/industries/${ind.id}`);
                      }}
                      aria-label={ind.title}
                      className="cursor-area cursor-arrow group absolute inset-0 overflow-hidden rounded-[28px] bg-[#06171d] shadow-2xl transition-all duration-500 ease-out will-change-transform"
                    >
                      <Image
                        src={ind.image}
                        alt={ind.title}
                        fill
                        sizes="(max-width: 1024px) 92vw, 540px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================================
          BOTTOM BENTO INDEX + CTA
         ======================================================== */}
      <section className="py-24">
        <div className="container-mater">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
                SECTOR PLAYBOOKS
              </p>
              <h2
                data-anim="title"
                className="font-display mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-5xl"
              >
                Tailored controls for every compliance standard.
              </h2>
            </div>
            <MaterButton
              href="/contact"
              label="Discuss Your Sector"
              variant="teal"
              cursorType="cursor-arrow"
            />
          </div>

          <div
            data-anim="up"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {INDUSTRIES.map((ind, idx) => (
              <Link
                key={ind.id}
                href={`/industries/${ind.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(`/industries/${ind.id}`);
                }}
                className={`anim-up-item cursor-area cursor-arrow flex flex-col justify-between rounded-[24px] p-6 transition hover:-translate-y-1.5 ${
                  idx % 2 === 0
                    ? "bg-[#00364b] text-[#9efcf1]"
                    : "bg-[#dfe2d2] text-[#06171d]"
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                    {ind.metric}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold">
                    {ind.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed opacity-85">
                    {ind.shortDesc}
                  </p>
                </div>
                <span className="mt-6 text-xs font-bold">
                  View Playbook →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
