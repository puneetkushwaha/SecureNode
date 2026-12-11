"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { ArrowDown, Play, ShieldCheck, X } from "lucide-react";
import {
  BENTO_STATS,
  BLOG_ARTICLES,
  COMPLIANCE_BADGES,
  HERO_FLOATING_CARDS,
} from "@/data/securenode";
import { MaterButton } from "./MaterButton";
import { usePageTransition } from "./PageTransitionProvider";
import { splitElementText } from "@/lib/splitText";

gsap.registerPlugin(ScrollTrigger);

const LOGO_ROW_1 = COMPLIANCE_BADGES.slice(0, 6);
const LOGO_ROW_2 = [
  "FINANCE",
  "HEALTHCARE",
  "E-COMMERCE",
  "EDUCATION",
  "GOVERNMENT",
  "24/7 SOC",
];

export function HomeExperience() {
  const { navigateWithTransition, scrollToElement } = usePageTransition();
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const introSceneRef = useRef<HTMLDivElement>(null);
  const showcaseCardRef = useRef<HTMLDivElement>(null);
  const stickerRef = useRef<HTMLDivElement>(null);
  const [istTime, setIstTime] = useState("--:--:--");
  const [socModalOpen, setSocModalOpen] = useState(false);

  // Live IST Clock (Mater MST / Standard Time bento card)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setIstTime(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Close SOC Showcase modal on Escape
  useEffect(() => {
    if (!socModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSocModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [socModalOpen]);

  // Mater LoadAnim + Mouse Depth Parallax + Center Card Scroll Expand + Sticker Toggle
  useEffect(() => {
    const titleEl = heroTitleRef.current;
    let revertTitle: (() => void) | undefined;

    const ctx = gsap.context(() => {
      // 1. Hero SplitText-style LoadAnim with perspective 500
      if (titleEl) {
        const split = splitElementText(titleEl);
        revertTitle = split.revert;
        gsap.set(titleEl, { perspective: 500 });
        gsap.set(split.chars, { opacity: 0, y: 24, rotateX: -35 });
        gsap.to(split.chars, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.65,
          stagger: 0.022,
          ease: "boxEase",
          delay: 0.12,
          onComplete: () => {
            split.chars.forEach((ch) => {
              ch.style.opacity = "1";
            });
          },
        });
      }

      gsap.fromTo(
        ".hero-stagger",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "boxEase",
          delay: 0.3,
        }
      );

      gsap.fromTo(
        ".hero-float-item",
        { scale: 0.88, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "boxEase",
          delay: 0.38,
        }
      );

      // 2. Center Showcase Card Expand on Scroll (Mater cardsVideo)
      if (
        showcaseCardRef.current &&
        window.matchMedia("(min-width: 1024px)").matches
      ) {
        gsap.fromTo(
          showcaseCardRef.current,
          { scale: 0.94, borderRadius: "24px" },
          {
            scale: 1.04,
            borderRadius: "20px",
            ease: "none",
            scrollTrigger: {
              trigger: showcaseCardRef.current,
              start: "top 80%",
              end: "bottom 25%",
              scrub: 1,
            },
          }
        );
      }

      // 3. Homepage Sticker hide on #home-scroll-1
      if (stickerRef.current) {
        ScrollTrigger.create({
          trigger: "#home-scroll-1",
          start: "bottom bottom",
          onEnter: () =>
            stickerRef.current?.classList.add(
              "opacity-0",
              "pointer-events-none"
            ),
          onLeaveBack: () =>
            stickerRef.current?.classList.remove(
              "opacity-0",
              "pointer-events-none"
            ),
        });
      }
    });

    // 4. Hero Mouse Parallax (Parallax.js depth behavior with gsap.quickTo)
    const scene = introSceneRef.current;
    const layers = scene?.querySelectorAll<HTMLElement>("[data-depth]") ?? [];
    const quickHandlers = Array.from(layers).map((layer) => ({
      depth: Number(layer.dataset.depth || "1"),
      xTo: gsap.quickTo(layer, "x", { duration: 0.65, ease: "power3.out" }),
      yTo: gsap.quickTo(layer, "y", { duration: 0.65, ease: "power3.out" }),
    }));

    const onPointerMove = (e: MouseEvent) => {
      if (!scene || window.innerWidth < 1024) return;
      const rect = scene.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      quickHandlers.forEach(({ depth, xTo, yTo }) => {
        xTo(-nx * 48 * depth);
        yTo(-ny * 36 * depth);
      });
    };

    scene?.addEventListener("mousemove", onPointerMove, { passive: true });

    return () => {
      scene?.removeEventListener("mousemove", onPointerMove);
      revertTitle?.();
      ctx.revert();
    };
  }, []);

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigateWithTransition(href);
  };

  return (
    <div className="overflow-x-clip">
      {/* Floating Corner Sticker (Mater homepageSticker) */}
      <div
        ref={stickerRef}
        className="fixed bottom-6 right-6 z-40 hidden transition-opacity duration-300 lg:block"
      >
        <Link
          href="/contact"
          onClick={(e) => handleLink(e, "/contact")}
          className="cursor-area cursor-arrow group flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#fffa78] p-2 text-center text-[11px] font-bold leading-tight text-black shadow-xl transition-transform hover:scale-105"
        >
          <span className="spin-slow absolute inset-1 rounded-full border border-dashed border-black/30" />
          <span>Book</span>
          <span>VAPT</span>
          <span>Audit ↗</span>
        </Link>
      </div>

      {/* Interactive SOC Showcase Lightbox (triggered from Center Bento Card) */}
      {socModalOpen && (
        <div
          className="fixed inset-0 z-[9992] flex items-center justify-center bg-[#06171d]/90 p-6 backdrop-blur-md"
          onClick={() => setSocModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-[#214756] bg-[#081c23] p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSocModalOpen(false)}
              className="cursor-area cursor-link absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#214756] bg-[#06171d]/85 text-[#9efcf1] backdrop-blur-sm transition hover:bg-[#00364b]"
              aria-label="Close SOC Preview"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative mb-6 h-60 w-full overflow-hidden rounded-2xl border border-[#214756]">
              <Image
                src="/images/hero-soc.jpg"
                alt="SecureNode 24/7 SOC Architecture"
                fill
                className="object-cover"
              />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9efcf1]">
              SECURENODE 24/7 MANAGED SOC
            </p>
            <h3 className="font-display mt-2 text-3xl font-bold">
              Continuous Defense &amp; Rapid Containment
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#cfe9e6]">
              Real-time SIEM log correlation, automated EDR endpoint quarantine,
              cloud drift alerts, and sub-30-minute analyst incident escalation
              for enterprise teams.
            </p>
            <div className="mt-6">
              <MaterButton
                href="/solutions/managed-security-services"
                label="Explore Managed SOC"
                variant="yellow"
                cursorType="cursor-arrow"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          SECTION 1: HERO (Exact Mater intro-home: Pure text center + 4 pure floating images)
         ======================================================== */}
      <section
        ref={introSceneRef}
        data-background="light"
        className="relative flex min-h-[calc(100vh-80px)] flex-col items-center justify-center overflow-hidden py-20 lg:min-h-[92vh]"
      >
        {/* 4 Floating Peripheral Visuals — Pure Images Only, Zero Text (Exact Mater position-1..4) */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {/* position-1: top-center-left */}
          <div
            data-depth="1"
            className="pointer-events-auto absolute left-[34%] -top-12 h-[220px] w-[290px] xl:h-[250px] xl:w-[330px]"
          >
            <Link
              href={HERO_FLOATING_CARDS[0].href}
              onClick={(e) => handleLink(e, HERO_FLOATING_CARDS[0].href)}
              title={HERO_FLOATING_CARDS[0].title}
              className="hero-float-item cursor-area cursor-arrow block h-full w-full overflow-hidden rounded-[22px] shadow-2xl"
            >
              <Image
                src={HERO_FLOATING_CARDS[0].image}
                alt={HERO_FLOATING_CARDS[0].title}
                fill
                priority
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
          </div>

          {/* position-2: mid-left */}
          <div
            data-depth="1.2"
            className="pointer-events-auto absolute -left-8 top-[22%] h-[240px] w-[320px] xl:h-[270px] xl:w-[360px]"
          >
            <Link
              href={HERO_FLOATING_CARDS[1].href}
              onClick={(e) => handleLink(e, HERO_FLOATING_CARDS[1].href)}
              title={HERO_FLOATING_CARDS[1].title}
              className="hero-float-item cursor-area cursor-arrow block h-full w-full overflow-hidden rounded-[22px] shadow-2xl"
            >
              <Image
                src={HERO_FLOATING_CARDS[1].image}
                alt={HERO_FLOATING_CARDS[1].title}
                fill
                priority
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
          </div>

          {/* position-3: bottom-left-center */}
          <div
            data-depth="0.6"
            className="pointer-events-auto absolute -bottom-10 left-[27%] h-[210px] w-[280px] xl:h-[235px] xl:w-[320px]"
          >
            <Link
              href={HERO_FLOATING_CARDS[2].href}
              onClick={(e) => handleLink(e, HERO_FLOATING_CARDS[2].href)}
              title={HERO_FLOATING_CARDS[2].title}
              className="hero-float-item cursor-area cursor-arrow block h-full w-full overflow-hidden rounded-[22px] shadow-2xl"
            >
              <Image
                src={HERO_FLOATING_CARDS[2].image}
                alt={HERO_FLOATING_CARDS[2].title}
                fill
                priority
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
          </div>

          {/* position-4: right-center */}
          <div
            data-depth="1.2"
            className="pointer-events-auto absolute -right-8 top-[34%] h-[240px] w-[320px] xl:h-[270px] xl:w-[360px]"
          >
            <Link
              href={HERO_FLOATING_CARDS[3].href}
              onClick={(e) => handleLink(e, HERO_FLOATING_CARDS[3].href)}
              title={HERO_FLOATING_CARDS[3].title}
              className="hero-float-item cursor-area cursor-arrow block h-full w-full overflow-hidden rounded-[22px] shadow-2xl"
            >
              <Image
                src={HERO_FLOATING_CARDS[3].image}
                alt={HERO_FLOATING_CARDS[3].title}
                fill
                priority
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
          </div>
        </div>

        {/* Center Hero Typography (Exact Mater text-intro) */}
        <div
          data-depth="0.8"
          className="container-mater relative z-10 flex flex-col items-center text-center"
        >
          <h1
            ref={heroTitleRef}
            className="font-display max-w-[820px] text-5xl font-extrabold leading-[1.03] tracking-[-0.04em] text-black sm:text-7xl lg:text-[84px]"
          >
            Secure your digital future.
          </h1>

          <p className="hero-stagger mt-6 max-w-[680px] text-lg leading-relaxed text-[#405c66] sm:text-xl">
            We are SecureNode, guardians of the digital frontier, engineering
            cybersecurity and resilient web systems built on trust.
          </p>

          {/* Mobile Visual Showcase Card */}
          <div className="hero-stagger mt-10 w-full max-w-md lg:hidden">
            <div
              onClick={() => setSocModalOpen(true)}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#06171d] shadow-xl"
            >
              <Image
                src="/images/hero-soc.jpg"
                alt="SecureNode Cybersecurity"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fffa78] text-black shadow-lg">
                  <Play className="h-5 w-5 fill-current" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Center Scroll Down Arrow (Exact Mater scroll-down-btn) */}
        <button
          type="button"
          onClick={() => scrollToElement("#home-scroll-1")}
          aria-label="Scroll down"
          className="hero-stagger cursor-area cursor-link absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center justify-center rounded-full p-3 text-[#00364b] transition hover:translate-y-1 lg:flex"
        >
          <ArrowDown className="h-6 w-6" />
        </button>
      </section>

      {/* ========================================================
          SECTION 2: HOME ABOUT (Exact Mater home-about: animTitle + animText scrub + CTA)
         ======================================================== */}
      <section
        id="home-scroll-1"
        data-background="light"
        className="py-24 lg:py-36"
      >
        <div className="container-narrow">
          <div className="mb-14">
            <h2
              data-anim="title"
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-black sm:text-5xl lg:text-[62px]"
            >
              We build resilient digital experiences and fortify enterprise
              security.
            </h2>
          </div>

          <div className="ml-auto max-w-3xl">
            <p
              data-anim="text"
              className="text-xl leading-[1.6] tracking-[-0.015em] text-[#06171d] sm:text-2xl"
            >
              We combine offensive security research and modern engineering to
              eliminate vulnerabilities before attackers find them. From
              penetration testing and Zero-Trust cloud architecture to 24/7 SOC
              monitoring, we defend what powers your business.
              <br />
              <br />
              Our work is more than a checklist of audits. It is a continuous
              partnership across finance, healthcare, education, government, and
              high-growth e-commerce platforms.
              <br />
              <br />
              Precision is at the core of everything we do — designing,
              hardening, and shipping secure web applications, APIs, and
              compliance-ready infrastructure.
            </p>

            <div data-anim="up" className="mt-10">
              <div className="anim-up-item">
                <MaterButton
                  href="/about"
                  label="Meet SecureNode"
                  variant="teal"
                  cursorType="cursor-link"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: 5-COLUMN PARALLAX BENTO GRID (Exact Mater cards-section)
         ======================================================== */}
      <section data-background="light" className="py-12 lg:py-24">
        <div className="container-mater">
          <div
            data-bento-grid
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:flex lg:items-end lg:justify-between lg:gap-4"
          >
            {/* Column 1 (20%, data-parallax="36") */}
            <div
              data-parallax="36"
              className="flex flex-col gap-5 lg:w-[19%]"
            >
              <Link
                href="/services"
                onClick={(e) => handleLink(e, "/services")}
                className="bento-card cursor-area cursor-arrow min-h-[290px] bg-[#00364b] text-[#9efcf1]"
              >
                <p className="text-xs font-semibold tracking-wider text-[#9efcf1]">
                  01 / <span className="opacity-40">06</span>
                </p>
                <div className="mt-16">
                  <h3 className="font-display text-5xl font-bold tracking-tight text-[#9efcf1]">
                    {BENTO_STATS.ongoingProjects}
                  </h3>
                  <p className="mt-2 text-sm leading-snug text-[#9efcf1]">
                    security &amp; digital builds securing enterprise stacks.{" "}
                    <span className="font-semibold underline">
                      Explore services.
                    </span>
                  </p>
                </div>
              </Link>

              {/* Pure tall portrait image card (Mater size-1) */}
              <div className="bento-card group relative h-[360px] overflow-hidden !p-0">
                <Image
                  src="/images/bento-defense.jpg"
                  alt="SecureNode Zero-Trust Vault Architecture"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Column 2 (20%, data-parallax="26") */}
            <div
              data-parallax="26"
              className="flex flex-col gap-5 lg:w-[19%]"
            >
              <Link
                href="/services/penetration-testing"
                onClick={(e) => handleLink(e, "/services/penetration-testing")}
                className="bento-card cursor-area cursor-arrow min-h-[290px] bg-[#06171d] text-[#ebece7]"
              >
                <p className="text-xs font-semibold tracking-wider text-[#ebece7]">
                  02 / <span className="opacity-40">06</span>
                </p>
                <div className="mt-16">
                  <h3 className="font-display text-5xl font-bold tracking-tight">
                    85%
                  </h3>
                  <p className="mt-2 text-sm leading-snug text-[#ebece7]">
                    attack exposure reduction via simulated VAPT audits.{" "}
                    <span className="font-semibold underline">View VAPT</span>
                  </p>
                </div>
              </Link>

              <div className="bento-card min-h-[250px] bg-[#fffa78] text-[#06171d]">
                <p className="text-xs font-semibold tracking-wider">
                  SNT / <span className="opacity-50">SECURENODE TIME</span>
                </p>
                <div className="mt-10">
                  <p className="text-sm font-medium leading-snug">
                    Proactive defense never clocks out.
                  </p>
                  <h3 className="font-display mt-3 font-mono text-3xl font-bold tracking-tight">
                    {istTime}
                  </h3>
                </div>
              </div>
            </div>

            {/* Column 3: Center Interactive Visual Showcase Card (Mater cardsVideo) */}
            <div className="flex flex-col lg:w-[20%]">
              <div
                ref={showcaseCardRef}
                onClick={() => setSocModalOpen(true)}
                className="cursor-area cursor-play group relative h-[480px] overflow-hidden rounded-[20px] bg-[#06171d] shadow-2xl lg:h-[580px]"
              >
                <Image
                  src="/images/hero-soc.jpg"
                  alt="SecureNode 24/7 SOC Showcase"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fffa78] text-black shadow-2xl">
                    <Play className="h-6 w-6 fill-current" />
                  </span>
                </div>
              </div>
            </div>

            {/* Column 4 (20%, data-parallax="22") */}
            <div
              data-parallax="22"
              className="flex flex-col gap-5 lg:w-[19%]"
            >
              <Link
                href="/industries/finance"
                onClick={(e) => handleLink(e, "/industries/finance")}
                className="bento-card cursor-area cursor-arrow min-h-[290px] bg-[#06171d] text-[#ebece7]"
              >
                <p className="text-xs font-semibold tracking-wider">
                  04 / <span className="opacity-40">06</span>
                </p>
                <div className="mt-16">
                  <h3 className="font-display text-3xl font-bold tracking-tight">
                    Fintech Experts
                  </h3>
                  <p className="mt-2 text-sm leading-snug text-[#ebece7]">
                    PCI DSS &amp; RBI compliance with 82% fraud reduction.{" "}
                    <span className="font-semibold underline">
                      How do we do it?
                    </span>
                  </p>
                </div>
              </Link>

              <Link
                href="/services/incident-response"
                onClick={(e) => handleLink(e, "/services/incident-response")}
                className="bento-card cursor-area cursor-arrow min-h-[250px] bg-[#00364b] text-[#9efcf1]"
              >
                <p className="text-xs font-semibold tracking-wider">
                  RAPID IR / <span className="opacity-50">GHAZIABAD</span>
                </p>
                <div className="mt-12">
                  <h3 className="font-display text-5xl font-bold tracking-tight">
                    &lt;30m
                  </h3>
                  <p className="mt-2 text-sm leading-snug">
                    Incident containment target across cloud &amp; endpoints.
                  </p>
                </div>
              </Link>
            </div>

            {/* Column 5 (20%, data-parallax="18") */}
            <div
              data-parallax="18"
              className="flex flex-col gap-5 lg:w-[19%]"
            >
              {/* Pure square/landscape image card (Mater size-2) */}
              <div className="bento-card group relative h-[240px] overflow-hidden !p-0">
                <Image
                  src="/images/service-cloud.jpg"
                  alt="Cloud Security & Zero-Trust"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <Link
                href="/services/cloud-security"
                onClick={(e) => handleLink(e, "/services/cloud-security")}
                className="bento-card cursor-area cursor-arrow min-h-[300px] bg-[#fffa78] text-[#06171d]"
              >
                <p className="text-xs font-semibold tracking-wider">
                  06 / <span className="opacity-50">06</span>
                </p>
                <div className="mt-16">
                  <h3 className="font-display text-3xl font-bold tracking-tight">
                    Masters of Cloud
                  </h3>
                  <p className="mt-2 text-sm leading-snug">
                    AWS, Azure &amp; GCP hardening with 90% less drift.{" "}
                    <span className="font-semibold underline">
                      What’s our secret?
                    </span>
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: NEWS-SLIDER / INSIGHTS (Exact Mater news-slider)
         ======================================================== */}
      <section data-background="light" className="overflow-x-clip py-20 lg:py-32">
        <div className="container-mater text-center">
          <div data-anim="up" className="mb-6 flex justify-center">
            <div className="anim-up-item flex h-20 w-20 items-center justify-center rounded-full bg-[#00364b] text-[#9efcf1] shadow-md">
              <ShieldCheck className="h-9 w-9" />
            </div>
          </div>

          <h2
            data-anim="title"
            className="font-display mx-auto max-w-3xl text-5xl font-extrabold leading-[1.03] tracking-[-0.035em] text-black sm:text-6xl lg:text-[74px]"
          >
            Behind the Defense
          </h2>

          <div className="mt-10 flex justify-center">
            <MaterButton
              href="/blog"
              label="All Insights"
              variant="teal"
              cursorType="cursor-link"
            />
          </div>
        </div>

        <div className="mt-16 overflow-x-clip px-4 sm:px-10">
          <Swiper
            modules={[Navigation]}
            spaceBetween={28}
            slidesPerView="auto"
            className="overflow-visible !py-2"
          >
            {BLOG_ARTICLES.map((post) => (
              <SwiperSlide
                key={post.id}
                className="!w-[290px] sm:!w-[380px]"
              >
                <div className="group">
                  <Link
                    href={`/blog/${post.id}`}
                    onClick={(e) => handleLink(e, `/blog/${post.id}`)}
                    className="cursor-area cursor-arrow block"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#06171d]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#00364b]/0 transition-colors duration-300 group-hover:bg-[#00364b]/40" />
                    </div>
                    <h3 className="font-display mt-5 text-xl font-bold leading-snug tracking-tight text-black transition-colors group-hover:text-[#00364b]">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-[#747474]">
                    <Link
                      href="/blog"
                      onClick={(e) => handleLink(e, "/blog")}
                      className="cursor-area cursor-link hover:text-[#06171d]"
                    >
                      {post.category.charAt(0) +
                        post.category.slice(1).toLowerCase()}
                    </Link>
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: LOGO-CAROUSEL WITH SLANTED / DIVIDERS (Exact Mater logo-carousel)
         ======================================================== */}
      <section data-background="light" className="pt-20 pb-36 lg:pt-28 lg:pb-48">
        <div className="container-mater">
          <div className="mb-20 max-w-4xl">
            <h2
              data-anim="title"
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-black sm:text-5xl lg:text-[64px]"
            >
              Trust this solid is built, never assumed.
            </h2>
          </div>

          <div className="space-y-14 lg:space-y-20">
            {/* Row 1 */}
            <div className="flex flex-wrap items-center justify-between gap-y-8">
              {LOGO_ROW_1.map((item, idx) => (
                <React.Fragment key={item}>
                  <Link
                    href="/services/compliance-consulting"
                    onClick={(e) =>
                      handleLink(e, "/services/compliance-consulting")
                    }
                    className="cursor-area cursor-link font-display text-sm font-extrabold tracking-wider text-[#06171d] opacity-75 transition hover:text-[#00364b] hover:opacity-100 sm:text-base"
                  >
                    {item}
                  </Link>
                  {idx < LOGO_ROW_1.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden h-12 w-[1px] rotate-[24deg] bg-[#d8d8d8] md:block"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap items-center justify-between gap-y-8">
              {LOGO_ROW_2.map((item, idx) => (
                <React.Fragment key={item}>
                  <Link
                    href="/industries"
                    onClick={(e) => handleLink(e, "/industries")}
                    className="cursor-area cursor-link font-display text-sm font-extrabold tracking-wider text-[#06171d] opacity-75 transition hover:text-[#00364b] hover:opacity-100 sm:text-base"
                  >
                    {item}
                  </Link>
                  {idx < LOGO_ROW_2.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden h-12 w-[1px] rotate-[24deg] bg-[#d8d8d8] md:block"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
