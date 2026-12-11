"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/securenode";
import { usePageTransition } from "./PageTransitionProvider";

export function BlogExperience() {
  const { navigateWithTransition } = usePageTransition();
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const featuredCardRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const featuredPost = BLOG_ARTICLES[0];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_ARTICLES.map((b) => b.category)));
    return ["ALL", ...unique];
  }, []);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch =
        selectedCategory === "ALL" || article.category === selectedCategory;
      const searchMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  // 3D tilt effect on Featured Blog Card
  useEffect(() => {
    const card = featuredCardRef.current;
    if (!card) return;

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
      xTo(nx * 5);
      yTo(-ny * 5);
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
    };
  }, []);

  // Smooth GSAP staggered entrance transition whenever category/search filter changes
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("[data-blog-card]");
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { y: 26, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.48,
        stagger: 0.045,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [selectedCategory, searchQuery]);

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigateWithTransition(href);
  };

  return (
    <div data-background="light" className="pt-28 pb-24 lg:pt-32">
      <div className="container-mater">
        {/* ======================================================
            1. BLOG HEADER
           ====================================================== */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48798c]">
              SECURENODE BLOG · {BLOG_ARTICLES.length} FIELD BRIEFINGS
            </p>
            <h1
              data-anim="title"
              className="font-display mt-4 text-5xl font-extrabold leading-[1.0] tracking-[-0.035em] text-black sm:text-6xl lg:text-[72px]"
            >
              Security research, engineering &amp; threat dispatches.
            </h1>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#48798c]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, CVEs, authors..."
              className="w-full rounded-full border border-[#d9d3c6] bg-[#f8f9f5] py-3.5 pl-11 pr-5 text-sm text-[#06171d] placeholder-[#6f8f9c] transition focus:border-[#00364b] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* ======================================================
            2. FEATURED LATEST BLOG SPOTLIGHT (3D Tilt Card)
           ====================================================== */}
        <div className="mt-14" style={{ perspective: "1000px" }}>
          <div
            ref={featuredCardRef}
            className="overflow-hidden rounded-[30px] bg-[#06171d] text-white shadow-2xl"
          >
            <Link
              href={`/blog/${featuredPost.id}`}
              onClick={(e) => handleLink(e, `/blog/${featuredPost.id}`)}
              className="cursor-area cursor-arrow group grid grid-cols-1 items-center lg:grid-cols-12"
            >
              <div className="relative h-72 w-full overflow-hidden sm:h-96 lg:col-span-6 lg:h-[420px]">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#9efcf1]">
                    <span>LATEST POST</span>
                    <span>·</span>
                    <span>{featuredPost.category}</span>
                  </div>
                  <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#cfe9e6]">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#214756] pt-6">
                  <div className="flex items-center gap-4 text-xs text-[#94aeb8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#fffa78]" />
                      {featuredPost.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#9efcf1]" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#fffa78] transition-transform group-hover:translate-x-1">
                    Read Latest Blog <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* ======================================================
            3. ANIMATED CATEGORY FILTER TABS
           ====================================================== */}
        <div className="mt-14 flex flex-wrap items-center gap-2.5 border-b border-[#d9d3c6] pb-6">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-area cursor-link rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-300 ${
                  isActive
                    ? "bg-[#00364b] text-[#9efcf1] shadow-md"
                    : "border border-[#d9d3c6] bg-[#f8f9f5] text-[#405c66] hover:border-[#00364b] hover:text-[#00364b]"
                }`}
              >
                {cat === "ALL" ? `All Blogs (${BLOG_ARTICLES.length})` : cat}
              </button>
            );
          })}
        </div>

        {/* ======================================================
            4. BLOG GRID WITH STAGGERED TRANSITIONS
           ====================================================== */}
        {filteredArticles.length === 0 ? (
          <div className="mt-16 rounded-[26px] border border-[#d9d3c6] bg-[#f8f9f5] p-12 text-center">
            <p className="font-display text-2xl font-bold text-[#06171d]">
              No matching blog articles found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("ALL");
                setSearchQuery("");
              }}
              className="cursor-area cursor-link mt-5 rounded-full bg-[#00364b] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#9efcf1]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                data-blog-card
                href={`/blog/${article.id}`}
                onClick={(e) => handleLink(e, `/blog/${article.id}`)}
                className="cursor-area cursor-arrow group flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#d9d3c6] bg-[#f8f9f5] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#00364b] hover:bg-white hover:shadow-xl"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden rounded-[18px] bg-[#06171d]">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pt-5">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#48798c]">
                      <span>{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-display mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#06171d] group-hover:text-[#00364b]">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#405c66]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#e0e0d7] px-2 pt-4 text-xs text-[#48798c]">
                  <span>
                    {article.author} · <strong className="text-[#06171d]">{article.date}</strong>
                  </span>
                  <span className="font-bold text-[#00364b] transition-transform group-hover:translate-x-1">
                    Read →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
