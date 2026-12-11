"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";
import { INDUSTRIES, IndustryItem } from "@/data/securenode";
import { MaterButton } from "./MaterButton";
import { usePageTransition } from "./PageTransitionProvider";

export function IndustryDetailExperience({
  industry,
}: {
  industry: IndustryItem;
}) {
  const { navigateWithTransition } = usePageTransition();
  const heroCardRef = useRef<HTMLDivElement>(null);

  const currentIdx = INDUSTRIES.findIndex((i) => i.id === industry.id);
  const prevIndustry =
    INDUSTRIES[(currentIdx - 1 + INDUSTRIES.length) % INDUSTRIES.length];
  const nextIndustry = INDUSTRIES[(currentIdx + 1) % INDUSTRIES.length];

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
    return () => ctx.revert();
  }, [industry.id]);

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigateWithTransition(href);
  };

  return (
    <div data-background="light" className="pt-28 pb-24 lg:pt-32">
      <div className="container-mater">
        <Link
          href="/industries"
          onClick={(e) => handleLink(e, "/industries")}
          className="cursor-area cursor-link group inline-flex items-center gap-3 text-sm font-semibold text-[#00364b] transition hover:opacity-75"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9d3c6] bg-white transition-transform duration-300 group-hover:-translate-x-1 group-hover:border-[#00364b]">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span>All Industries</span>
        </Link>

        {/* Split Hero */}
        <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
              {industry.tag} · {industry.metric}
            </p>
            <h1
              data-anim="title"
              className="font-display mt-4 text-4xl font-extrabold leading-[1.0] tracking-[-0.035em] text-black sm:text-6xl lg:text-[66px]"
            >
              {industry.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#405c66] sm:text-xl">
              {industry.overview}
            </p>
            <div className="mt-9">
              <MaterButton
                href="/contact"
                label={`Protect Your ${industry.title} Stack`}
                variant="teal"
                cursorType="cursor-arrow"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              ref={heroCardRef}
              className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[28px] bg-[#06171d] shadow-2xl"
            >
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* 3-Column Bento */}
        <div
          data-anim="up"
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          <div className="anim-up-item rounded-[28px] bg-[#dfe2d2] p-8 text-[#06171d]">
            <h2 className="font-display text-2xl font-bold">Key Challenges</h2>
            <ul className="mt-5 space-y-3.5 text-sm text-[#405c66]">
              {industry.challenges.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#00364b]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="anim-up-item rounded-[28px] bg-[#00364b] p-8 text-white">
            <h2 className="font-display text-2xl font-bold text-[#9efcf1]">
              Our Approach
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              {industry.approach.map((a) => (
                <li key={a} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fffa78]" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="anim-up-item rounded-[28px] bg-[#9efcf1] p-8 text-[#00364b]">
            <h2 className="font-display text-2xl font-bold">Key Benefits</h2>
            <ul className="mt-5 space-y-3.5 text-sm font-medium">
              {industry.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sector Case Study */}
        <div className="mt-6 rounded-[28px] bg-[#fffa78] p-8 text-black sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-75">
            SECTOR CASE STUDY
          </p>
          <p className="font-display mt-3 text-2xl font-bold leading-snug sm:text-3xl">
            {industry.caseStudy}
          </p>
        </div>

        {/* Prev / Next Industry */}
        <section className="mt-20 border-t border-[#d9d3c6] pt-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Link
              href={`/industries/${prevIndustry.id}`}
              onClick={(e) => handleLink(e, `/industries/${prevIndustry.id}`)}
              className="cursor-area cursor-arrow group rounded-[24px] border border-[#d9d3c6] bg-[#f8f9f5] p-7 transition hover:-translate-y-1 hover:border-[#00364b] hover:bg-white"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#48798c]">
                ← Previous Industry
              </span>
              <p className="font-display mt-2 text-2xl font-bold text-[#06171d] group-hover:text-[#00364b]">
                {prevIndustry.title}
              </p>
            </Link>

            <Link
              href={`/industries/${nextIndustry.id}`}
              onClick={(e) => handleLink(e, `/industries/${nextIndustry.id}`)}
              className="cursor-area cursor-arrow group rounded-[24px] bg-[#00364b] p-7 text-right text-white transition hover:-translate-y-1 hover:bg-[#06171d]"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#9efcf1]">
                Next Industry →
              </span>
              <p className="font-display mt-2 text-2xl font-bold">
                {nextIndustry.title}
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
