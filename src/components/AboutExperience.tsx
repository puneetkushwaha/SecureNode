"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Globe,
  Lock,
  Shield,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { BENTO_STATS, SITE_META } from "@/data/securenode";
import { MaterButton } from "./MaterButton";
import { usePageTransition } from "./PageTransitionProvider";

gsap.registerPlugin(ScrollTrigger);

const APPROACH_PILLARS = [
  {
    step: "01",
    icon: Sparkles,
    title: "Adaptive Intelligence",
    summary:
      "Behavioral analytics and continuous threat feeds tuned directly to your stack.",
    detail:
      "Instead of static signature lists that miss novel exploits, we correlate telemetry across APIs, cloud IAM, and endpoints to catch anomalous lateral behavior early.",
    highlights: [
      "Real-time IOC & dark-web credential correlation",
      "Noise-filtered behavioral alerting",
      "Continuous threat modeling as features ship",
    ],
  },
  {
    step: "02",
    icon: Lock,
    title: "Zero-Trust Security",
    summary:
      "Verify every identity, API call, and session with least-privilege controls.",
    detail:
      "We replace flat internal network trust with strict identity-aware micro-segmentation, short-lived credentials, and explicit authorization on every request.",
    highlights: [
      "Micro-segmented VPC & production clusters",
      "Least-privilege IAM & just-in-time admin access",
      "Mutual TLS & API gateway policy enforcement",
    ],
  },
  {
    step: "03",
    icon: Eye,
    title: "Deep Threat Monitoring",
    summary:
      "24/7 telemetry correlation across endpoints, cloud workloads, and logs.",
    detail:
      "Our SOC engineers watch cloud audit trails, firewall flows, and endpoint processes around the clock so suspicious activity is contained in under 30 minutes.",
    highlights: [
      "24/7 SIEM & EDR telemetry visibility",
      "Automated containment playbooks",
      "Sub-30-minute incident escalation SLA",
    ],
  },
  {
    step: "04",
    icon: Shield,
    title: "Identity Protection",
    summary:
      "Phishing-resistant MFA, SSO, and privileged access governance.",
    detail:
      "Credential abuse is the #1 breach vector. We unify workforce and admin authentication with hardware-backed MFA, enterprise SSO, and automated offboarding.",
    highlights: [
      "Enterprise SSO & FIDO2 hardware MFA",
      "Privileged session auditing (PAM)",
      "98% reduction in unauthorized login events",
    ],
  },
];

export function AboutExperience() {
  const { scrollToElement } = usePageTransition();
  const [activePillar, setActivePillar] = useState(0);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const secondaryCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroCard = heroCardRef.current;
    const secCard = secondaryCardRef.current;
    if (!heroCard) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroCard,
        { scale: 0.92, opacity: 0, y: 28 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.15,
        }
      );

      if (secCard) {
        gsap.fromTo(
          secCard,
          { y: 40, opacity: 0 },
          {
            y: -14,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: heroCard,
              start: "top 80%",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    });

    const xTo = gsap.quickTo(heroCard, "rotateY", {
      duration: 0.5,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(heroCard, "rotateX", {
      duration: 0.5,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const r = heroCard.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      xTo(nx * 7);
      yTo(-ny * 7);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    heroCard.addEventListener("mousemove", onMove, { passive: true });
    heroCard.addEventListener("mouseleave", onLeave);

    return () => {
      heroCard.removeEventListener("mousemove", onMove);
      heroCard.removeEventListener("mouseleave", onLeave);
      ctx.revert();
    };
  }, []);

  const currentPillar = APPROACH_PILLARS[activePillar];

  return (
    <div data-background="light" className="pt-28 pb-24 lg:pt-32">
      <div className="container-mater">
        {/* ======================================================
            1. EDITORIAL SPLIT HERO + 3D VISUAL CARDS
           ====================================================== */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
              ABOUT SECURENODE
            </p>
            <h1
              data-anim="title"
              className="font-display mt-4 text-4xl font-extrabold leading-[1.0] tracking-[-0.035em] text-black sm:text-6xl lg:text-[68px]"
            >
              Digital trust built through proactive defense.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#405c66] sm:text-xl">
              {SITE_META.whoWeAre}
            </p>

            {/* Impact Metrics Strip */}
            <div
              data-anim="up"
              className="mt-10 grid grid-cols-2 gap-6 border-y border-[#d9d3c6] py-6 sm:grid-cols-4"
            >
              {[
                { value: BENTO_STATS.ongoingProjects, label: "Ongoing Projects" },
                { value: BENTO_STATS.digitalExperiences, label: "Digital Builds" },
                { value: BENTO_STATS.completedProjects, label: "Audits Delivered" },
                { value: "<30m", label: "Incident SLA" },
              ].map((stat) => (
                <div key={stat.label} className="anim-up-item">
                  <p className="font-display text-3xl font-extrabold tracking-tight text-[#00364b] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#405c66]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MaterButton
                href="/contact"
                label="Work With Us"
                variant="teal"
                cursorType="cursor-arrow"
              />
              <button
                type="button"
                onClick={() => scrollToElement("#about-manifesto")}
                className="cursor-area cursor-link rounded-full border border-[#00364b]/25 px-6 py-4 text-sm font-semibold text-[#00364b] transition hover:bg-[#00364b] hover:text-[#9efcf1]"
              >
                Read Our Manifesto ↓
              </button>
            </div>
          </div>

          {/* Right: 3D Tilt Primary Card + Scroll-Parallax Secondary Card */}
          <div className="relative lg:col-span-5" style={{ perspective: "900px" }}>
            <div
              ref={heroCardRef}
              className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[28px] bg-[#06171d] shadow-2xl"
            >
              <Image
                src="/images/bento-defense.jpg"
                alt="SecureNode Zero-Trust Vault Architecture"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 460px"
                className="object-cover"
              />
            </div>

            <div
              ref={secondaryCardRef}
              className="relative -mt-16 ml-auto hidden h-40 w-56 overflow-hidden rounded-[20px] border-4 border-[#ebece7] bg-[#06171d] shadow-2xl sm:block"
            >
              <Image
                src="/images/hero-soc.jpg"
                alt="SecureNode 24/7 SOC"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* ======================================================
            2. SCROLL-SCRUBBED MANIFESTO (Mater animText)
           ====================================================== */}
        <section id="about-manifesto" className="mt-24 lg:mt-32">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
              OUR PHILOSOPHY
            </p>
            <p
              data-anim="text"
              className="font-display text-2xl font-bold leading-[1.4] tracking-[-0.02em] text-[#06171d] sm:text-4xl"
            >
              Security shouldn’t slow engineering down. We bridge offensive
              red-team research with modern full-stack architecture so product
              teams ship faster while staying resilient against real-world
              attackers.
            </p>
          </div>
        </section>

        {/* ======================================================
            3. MISSION, VISUAL & VISION BENTO
           ====================================================== */}
        <section className="mt-20">
          <div
            data-anim="up"
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            <div className="anim-up-item flex flex-col justify-between rounded-[28px] bg-[#00364b] p-9 text-white lg:col-span-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9efcf1]">
                OUR MISSION
              </span>
              <div className="mt-8">
                <h2 className="font-display text-3xl font-bold leading-snug">
                  Prevent threats before they begin.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#cfe9e6]">
                  To secure organizations with intelligent, automated digital
                  protection and battle-tested engineering that eliminates blind
                  spots before attackers find them.
                </p>
              </div>
            </div>

            <div className="anim-up-item group relative min-h-[280px] overflow-hidden rounded-[28px] bg-[#06171d] lg:col-span-4">
              <Image
                src="/images/service-cloud.jpg"
                alt="SecureNode Cloud Infrastructure"
                fill
                sizes="(max-width: 1024px) 92vw, 380px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="anim-up-item flex flex-col justify-between rounded-[28px] bg-[#fffa78] p-9 text-black lg:col-span-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-black/70">
                OUR VISION
              </span>
              <div className="mt-8">
                <h2 className="font-display text-3xl font-bold leading-snug">
                  Innovation without compromise.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-black/80">
                  {SITE_META.vision}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            4. INTERACTIVE 4-PILLAR APPROACH
           ====================================================== */}
        <section className="mt-24 lg:mt-32">
          <div className="mb-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
              OUR APPROACH
            </p>
            <h2
              data-anim="title"
              className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-5xl"
            >
              Four pillars of modern cyber resilience.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Selector List */}
            <div className="space-y-3 lg:col-span-5">
              {APPROACH_PILLARS.map((pillar, idx) => {
                const isSelected = activePillar === idx;
                const Icon = pillar.icon;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`cursor-area cursor-link flex w-full items-center justify-between rounded-[22px] p-5 text-left transition-all duration-300 ${
                      isSelected
                        ? "bg-[#00364b] text-white shadow-lg"
                        : "border border-[#d9d3c6] bg-[#f8f9f5] text-[#06171d] hover:border-[#00364b]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        className={`h-5 w-5 shrink-0 ${
                          isSelected ? "text-[#fffa78]" : "text-[#00364b]"
                        }`}
                      />
                      <div>
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-widest ${
                            isSelected ? "text-[#9efcf1]" : "text-[#48798c]"
                          }`}
                        >
                          PILLAR {pillar.step}
                        </span>
                        <span className="font-display text-base font-bold sm:text-lg">
                          {pillar.title}
                        </span>
                      </div>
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

            {/* Right Active Pillar Detail Panel */}
            <div className="flex flex-col justify-between rounded-[28px] bg-[#06171d] p-8 text-white sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9efcf1]">
                  PILLAR {currentPillar.step} {"//"} SECURENODE ARCHITECTURE
                </p>
                <h3 className="font-display mt-4 text-3xl font-bold sm:text-4xl">
                  {currentPillar.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#cfe9e6] sm:text-lg">
                  {currentPillar.detail}
                </p>
              </div>

              <ul className="mt-8 space-y-3 border-t border-[#214756] pt-6">
                {currentPillar.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-3 text-sm font-medium text-[#dfe2d2]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#fffa78]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================
            5. WHY SECURENODE? COMPARISON
           ====================================================== */}
        <section className="mt-24">
          <h2
            data-anim="title"
            className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl"
          >
            Why SecureNode?
          </h2>
          <div
            data-anim="up"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <div className="anim-up-item rounded-[28px] bg-[#9efcf1] p-8 text-[#00364b] sm:p-10">
              <h3 className="font-display text-2xl font-extrabold">
                SecureNode Proactive Model
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm font-medium">
                {[
                  "Intelligent Threat Detection & AI Triage",
                  "Manual + Automated Ethical Hacking & VAPT Audits",
                  "Hardened Multi-Cloud Infrastructure",
                  "24/7 SOC Monitoring & Rapid Containment",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="anim-up-item rounded-[28px] border border-[#d9d3c6] bg-[#dfe2d2] p-8 text-[#405c66] sm:p-10">
              <h3 className="font-display text-2xl font-extrabold text-[#06171d]">
                Traditional Reactive Approach
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm">
                {[
                  "Reactive cleanup only after a breach occurs",
                  "Basic perimeter firewalls with internal blind spots",
                  "Slow manual incident triage and downtime",
                  "Disconnected logs with no actionable threat insights",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <ShieldAlert className="h-5 w-5 shrink-0 text-[#48798c]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================
            6. CORE VALUES + REGISTERED ENTITY CREDENTIALS
           ====================================================== */}
        <section className="mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[28px] bg-[#06171d] p-8 text-white sm:p-10 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9efcf1]">
              CORE VALUES
            </p>
            <h3 className="font-display mt-3 text-2xl font-bold">
              Principles that guide every audit and build.
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Integrity", icon: Shield },
                { label: "Excellence", icon: CheckCircle2 },
                { label: "Innovation", icon: Sparkles },
                { label: "Collaboration", icon: Users },
                { label: "Global Impact", icon: Globe },
              ].map((val) => (
                <div
                  key={val.label}
                  className="flex items-center gap-2.5 rounded-2xl border border-[#214756] bg-[#081c23] px-4 py-3.5 text-sm font-semibold text-[#dfe2d2] transition hover:border-[#9efcf1]"
                >
                  <val.icon className="h-4 w-4 text-[#fffa78]" />
                  <span>{val.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[28px] border border-[#d9d3c6] bg-[#f8f9f5] p-8 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#48798c]">
                REGISTERED ENTITY
              </p>
              <h3 className="font-display mt-3 text-2xl font-bold text-[#06171d]">
                {SITE_META.legalName}
              </h3>
              <p className="mt-3 text-xs font-semibold text-[#00364b]">
                CIN: {SITE_META.cin}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#405c66]">
                {SITE_META.registeredOffice}
              </p>
            </div>
            <div className="mt-8">
              <MaterButton
                href="/contact"
                label="Start a Conversation"
                variant="teal"
                cursorType="cursor-arrow"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
