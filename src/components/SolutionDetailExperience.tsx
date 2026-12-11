"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { SolutionItem, SOLUTIONS } from "@/data/securenode";
import { MaterButton } from "./MaterButton";
import { usePageTransition } from "./PageTransitionProvider";

gsap.registerPlugin(ScrollTrigger);

interface SolutionDetailExperienceProps {
  solution: SolutionItem;
}

export function SolutionDetailExperience({
  solution,
}: SolutionDetailExperienceProps) {
  const { navigateWithTransition, scrollToElement } = usePageTransition();
  const [activePhase, setActivePhase] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroCardRef = useRef<HTMLDivElement>(null);

  const currentIdx = SOLUTIONS.findIndex((s) => s.id === solution.id);
  const prevSolution =
    SOLUTIONS[(currentIdx - 1 + SOLUTIONS.length) % SOLUTIONS.length];
  const nextSolution = SOLUTIONS[(currentIdx + 1) % SOLUTIONS.length];

  useEffect(() => {
    const card = heroCardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { scale: 0.94, opacity: 0, y: 24 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    });

    const xTo = gsap.quickTo(card, "rotateY", {
      duration: 0.5,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(card, "rotateX", {
      duration: 0.5,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      xTo(nx * 7);
      yTo(-ny * 7);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    card.addEventListener("mousemove", onMove, { passive: true });
    card.addEventListener("mouseleave", onLeave);

    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
      ctx.revert();
    };
  }, [solution.id]);

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigateWithTransition(href);
  };

  return (
    <div data-background="light" className="pt-28 pb-24 lg:pt-32">
      <div className="container-mater">
        {/* Top Back Navigation */}
        <Link
          href="/solutions"
          onClick={(e) => handleLink(e, "/solutions")}
          className="cursor-area cursor-link group inline-flex items-center gap-3 text-sm font-semibold text-[#00364b] transition hover:opacity-75"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9d3c6] bg-white transition-transform duration-300 group-hover:-translate-x-1 group-hover:border-[#00364b]">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span>All Solutions</span>
        </Link>

        {/* ======================================================
            1. EDITORIAL SPLIT HERO
           ====================================================== */}
        <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
              {String(currentIdx + 1).padStart(2, "0")} {"//"} {solution.tag}
            </p>
            <h1
              data-anim="title"
              className="font-display mt-4 text-4xl font-extrabold leading-[1.0] tracking-[-0.035em] text-black sm:text-6xl lg:text-[64px]"
            >
              {solution.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#405c66] sm:text-xl">
              {solution.description}
            </p>

            {/* Key Metrics Strip */}
            <div
              data-anim="up"
              className="mt-10 grid grid-cols-3 gap-4 border-y border-[#d9d3c6] py-6"
            >
              {solution.metrics.map((m) => (
                <div key={m.label} className="anim-up-item">
                  <p className="font-display text-3xl font-extrabold tracking-tight text-[#00364b] sm:text-4xl">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#405c66]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MaterButton
                href="/contact"
                label="Talk to an Architect"
                variant="teal"
                cursorType="cursor-arrow"
              />
              <button
                type="button"
                onClick={() => scrollToElement("#architecture")}
                className="cursor-area cursor-link rounded-full border border-[#00364b]/25 px-6 py-4 text-sm font-semibold text-[#00364b] transition hover:bg-[#00364b] hover:text-[#9efcf1]"
              >
                See Rollout Plan ↓
              </button>
            </div>
          </div>

          {/* Right 3D-Tilt Visual Card */}
          <div className="lg:col-span-5" style={{ perspective: "900px" }}>
            <div
              ref={heroCardRef}
              className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[28px] bg-[#06171d] shadow-2xl"
            >
              <Image
                src={solution.image}
                alt={solution.title}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* ======================================================
            2. INTERACTIVE 4-PHASE ARCHITECTURE ROLLOUT
           ====================================================== */}
        <section id="architecture" className="mt-24 lg:mt-32">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
                ARCHITECTURE &amp; ROLLOUT
              </p>
              <h2
                data-anim="title"
                className="font-display mt-3 text-3xl font-extrabold tracking-tight text-black sm:text-5xl"
              >
                Zero-Trust deployment in four stages.
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#00364b]">
              <Layers className="h-4 w-4 text-[#1ab6a4]" />
              <span>HYBRID · MULTI-CLOUD · ENTERPRISE READY</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Phase Selector */}
            <div className="space-y-3 lg:col-span-5">
              {solution.architecture.map((phase, idx) => {
                const isSelected = activePhase === idx;
                return (
                  <button
                    key={phase.step}
                    type="button"
                    onClick={() => setActivePhase(idx)}
                    className={`cursor-area cursor-link flex w-full items-center justify-between rounded-[22px] p-5 text-left transition-all duration-300 ${
                      isSelected
                        ? "bg-[#00364b] text-white shadow-lg"
                        : "border border-[#d9d3c6] bg-[#f8f9f5] text-[#06171d] hover:border-[#00364b]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-display text-sm font-extrabold ${
                          isSelected ? "text-[#fffa78]" : "text-[#48798c]"
                        }`}
                      >
                        {phase.step}
                      </span>
                      <span className="font-display text-base font-bold sm:text-lg">
                        {phase.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected ? "translate-x-1 text-[#9efcf1]" : "opacity-40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Phase Detail Panel */}
            <div className="flex flex-col justify-between rounded-[28px] bg-[#06171d] p-8 text-white sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9efcf1]">
                  STAGE {solution.architecture[activePhase]?.step} {"//"}{" "}
                  {solution.title.toUpperCase()}
                </p>
                <h3 className="font-display mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  {solution.architecture[activePhase]?.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-[#cfe9e6] sm:text-lg">
                  {solution.architecture[activePhase]?.detail}
                </p>
              </div>

              <div className="mt-10 border-t border-[#214756] pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#48798c]">
                  ARCHITECTURE DELIVERABLES
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {solution.deliverables.map((del) => (
                    <div
                      key={del}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#dfe2d2]"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#fffa78]" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            3. BENTO GRID: CHALLENGES, FEATURES & OUTCOMES
           ====================================================== */}
        <section className="mt-20">
          <div
            data-anim="up"
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            <div className="anim-up-item rounded-[28px] bg-[#dfe2d2] p-8 text-[#06171d]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#405c66]">
                RISKS MITIGATED
              </p>
              <h2 className="font-display mt-3 text-2xl font-bold">
                Challenges Solved
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm">
                {solution.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#00364b]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="anim-up-item rounded-[28px] bg-[#00364b] p-8 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9efcf1]">
                SYSTEM CAPABILITIES
              </p>
              <h2 className="font-display mt-3 text-2xl font-bold">
                Key Features
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm text-[#dfe2d2]">
                {solution.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9efcf1]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="anim-up-item rounded-[28px] bg-[#9efcf1] p-8 text-[#00364b]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-75">
                MEASURABLE VALUE
              </p>
              <h2 className="font-display mt-3 text-2xl font-bold">Outcomes</h2>
              <ul className="mt-6 space-y-3.5 text-sm font-medium">
                {solution.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-[28px] bg-[#fffa78] p-8 text-black sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-75">
              DEPLOYMENT IMPACT {"//"} CASE STUDY
            </p>
            <p className="font-display mt-3 text-2xl font-bold leading-snug sm:text-3xl">
              {solution.caseStudy}
            </p>
          </div>
        </section>

        {/* ======================================================
            4. ARCHITECTURE FAQ ACCORDION
           ====================================================== */}
        {solution.faqs.length > 0 && (
          <section className="mt-24">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
                IMPLEMENTATION FAQS
              </p>
              <h2
                data-anim="title"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-black sm:text-4xl"
              >
                Common Architecture Questions
              </h2>
            </div>

            <div className="space-y-3">
              {solution.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-[22px] border border-[#d9d3c6] bg-[#f8f9f5] transition-colors hover:border-[#00364b]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="cursor-area cursor-link flex w-full items-center justify-between gap-4 p-6 text-left"
                    >
                      <span className="font-display text-lg font-bold text-[#06171d]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#00364b] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#e0e0d7] px-6 py-5 text-sm leading-relaxed text-[#405c66]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ======================================================
            5. NEXT / PREVIOUS SOLUTION NAVIGATION
           ====================================================== */}
        <section className="mt-24 border-t border-[#d9d3c6] pt-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Link
              href={`/solutions/${prevSolution.id}`}
              onClick={(e) => handleLink(e, `/solutions/${prevSolution.id}`)}
              className="cursor-area cursor-arrow group rounded-[24px] border border-[#d9d3c6] bg-[#f8f9f5] p-7 transition hover:-translate-y-1 hover:border-[#00364b] hover:bg-white"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#48798c]">
                ← Previous Solution
              </span>
              <p className="font-display mt-2 text-2xl font-bold text-[#06171d] group-hover:text-[#00364b]">
                {prevSolution.title}
              </p>
            </Link>

            <Link
              href={`/solutions/${nextSolution.id}`}
              onClick={(e) => handleLink(e, `/solutions/${nextSolution.id}`)}
              className="cursor-area cursor-arrow group rounded-[24px] bg-[#00364b] p-7 text-right text-white transition hover:-translate-y-1 hover:bg-[#06171d]"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#9efcf1]">
                Next Solution →
              </span>
              <p className="font-display mt-2 text-2xl font-bold">
                {nextSolution.title}
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
