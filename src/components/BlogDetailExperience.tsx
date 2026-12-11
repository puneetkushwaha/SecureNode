"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";
import { BLOG_ARTICLES, BlogArticle } from "@/data/securenode";
import { MaterButton } from "./MaterButton";
import { usePageTransition } from "./PageTransitionProvider";

export function BlogDetailExperience({ article }: { article: BlogArticle }) {
  const { navigateWithTransition } = usePageTransition();
  const [readProgress, setReadProgress] = useState(0);

  const currentIdx = BLOG_ARTICLES.findIndex((a) => a.id === article.id);
  const prevArticle =
    BLOG_ARTICLES[
      (currentIdx - 1 + BLOG_ARTICLES.length) % BLOG_ARTICLES.length
    ];
  const nextArticle = BLOG_ARTICLES[(currentIdx + 1) % BLOG_ARTICLES.length];

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(
        Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [article.id]);

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigateWithTransition(href);
  };

  return (
    <div data-background="light" className="pt-28 pb-24 lg:pt-32">
      {/* Scroll Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[3px] bg-[#1ab6a4] transition-[width] duration-150"
        style={{ width: `${readProgress}%` }}
      />

      <div className="container-narrow">
        <Link
          href="/blog"
          onClick={(e) => handleLink(e, "/blog")}
          className="cursor-area cursor-link group inline-flex items-center gap-3 text-sm font-semibold text-[#00364b] hover:opacity-75"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9d3c6] bg-white transition-transform duration-300 group-hover:-translate-x-1 group-hover:border-[#00364b]">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span>Back to Blog</span>
        </Link>

        <article className="mt-8 rounded-[30px] border border-[#d9d3c6] bg-white p-8 sm:p-14">
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#48798c]">
            <span className="text-[#00364b]">{article.category}</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1
            data-anim="title"
            className="font-display mt-6 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#06171d] sm:text-5xl"
          >
            {article.title}
          </h1>

          <p className="mt-4 text-sm font-medium text-[#48798c]">
            Written by{" "}
            <strong className="text-[#00364b]">{article.author}</strong>
          </p>

          <div className="relative mt-8 h-64 w-full overflow-hidden rounded-[22px] border border-[#d9d3c6] sm:h-96">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 960px"
              className="object-cover"
            />
          </div>

          {/* Key Takeaways Summary Box */}
          {article.keyTakeaways.length > 0 && (
            <div className="mt-10 rounded-[22px] bg-[#00364b] p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9efcf1]">
                KEY TAKEAWAYS
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#dfe2d2]">
                {article.keyTakeaways.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fffa78]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 space-y-6 text-base leading-relaxed text-[#2b3f47] sm:text-lg">
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-12 border-t border-[#ebece7] pt-8">
            <MaterButton
              href="/contact"
              label="Discuss This Topic With Our Team"
              variant="teal"
              cursorType="cursor-arrow"
            />
          </div>
        </article>

        {/* Prev / Next Blog Navigation */}
        <section className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Link
            href={`/blog/${prevArticle.id}`}
            onClick={(e) => handleLink(e, `/blog/${prevArticle.id}`)}
            className="cursor-area cursor-arrow group rounded-[24px] border border-[#d9d3c6] bg-[#f8f9f5] p-6 transition hover:-translate-y-1 hover:border-[#00364b] hover:bg-white"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#48798c]">
              ← Previous Article · {prevArticle.date}
            </span>
            <p className="font-display mt-2 text-lg font-bold text-[#06171d] group-hover:text-[#00364b]">
              {prevArticle.title}
            </p>
          </Link>

          <Link
            href={`/blog/${nextArticle.id}`}
            onClick={(e) => handleLink(e, `/blog/${nextArticle.id}`)}
            className="cursor-area cursor-arrow group rounded-[24px] bg-[#00364b] p-6 text-right text-white transition hover:-translate-y-1 hover:bg-[#06171d]"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#9efcf1]">
              Next Article → · {nextArticle.date}
            </span>
            <p className="font-display mt-2 text-lg font-bold">
              {nextArticle.title}
            </p>
          </Link>
        </section>
      </div>
    </div>
  );
}
