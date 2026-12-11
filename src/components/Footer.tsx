"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MaterButton } from "./MaterButton";
import { SITE_META } from "@/data/securenode";
import { usePageTransition } from "./PageTransitionProvider";

export function Footer() {
  const { navigateWithTransition } = usePageTransition();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateWithTransition(href);
  };

  return (
    <footer
      className="pt-28 pb-14 transition-colors duration-500"
      data-background="dark"
    >
      <div className="container-mater">
        {/* Top Mater-Style Big Callout */}
        <div className="mx-auto mb-28 max-w-4xl text-center">
          <h2
            data-anim="title"
            className="font-display mb-9 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          >
            Ready to fortify your systems? Let’s secure your next project.
          </h2>
          <div className="flex justify-center">
            <MaterButton
              href="/contact"
              label="Let's talk"
              variant="yellow"
              cursorType="cursor-arrow"
            />
          </div>
        </div>

        {/* Footer Card / Inner Grid */}
        <div className="rounded-[28px] border border-[#214756] bg-[#081c23] p-8 sm:p-12">
          <div className="grid grid-cols-1 gap-10 border-b border-[#214756] pb-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Col 1: Brand + MCA Entity */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              <div>
                <Link
                  href="/"
                  onClick={(e) => handleLink(e, "/")}
                  className="cursor-area cursor-link inline-flex items-center gap-3 text-white"
                >
                  <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-[#214756]">
                    <Image
                      src="/images/securenode-logo.jpg"
                      alt="SecureNode Logo"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="font-display text-2xl font-extrabold tracking-tight">
                    SecureNode
                  </span>
                </Link>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#94aeb8]">
                  Proactive cybersecurity engineering, VAPT audits, cloud
                  defense, and scalable digital systems crafted with precision.
                </p>
              </div>

              <div className="rounded-2xl border border-[#214756] bg-[#06171d] p-4 text-xs leading-relaxed text-[#7fa0ad]">
                <p className="font-semibold text-[#9efcf1]">
                  {SITE_META.legalName}
                </p>
                <p className="mt-1">CIN: {SITE_META.cin}</p>
                <p className="mt-0.5">{SITE_META.location}</p>
              </div>
            </div>

            {/* Col 2: Company */}
            <div className="lg:col-span-2">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#48798c]">
                Company
              </h4>
              <ul className="space-y-3 text-sm text-[#dfe2d2]">
                {[
                  { label: "Home", href: "/" },
                  { label: "About Us", href: "/about" },
                  { label: "Services", href: "/services" },
                  { label: "Solutions", href: "/solutions" },
                  { label: "Industries", href: "/industries" },
                  { label: "Careers", href: "/careers" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleLink(e, link.href)}
                      className="cursor-area cursor-link transition-colors hover:text-[#9efcf1]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Legal & Resources */}
            <div className="lg:col-span-3">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#48798c]">
                Insights & Policies
              </h4>
              <ul className="space-y-3 text-sm text-[#dfe2d2]">
                {[
                  { label: "Security Blog", href: "/blog" },
                  { label: "Privacy Policy", href: "/privacy" },
                  { label: "Terms & Conditions", href: "/terms" },
                  { label: "Pricing & Refund Policy", href: "/pricing" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleLink(e, link.href)}
                      className="cursor-area cursor-link transition-colors hover:text-[#9efcf1]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Direct Contact */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-3">
              <div>
                <h4 className="font-display mb-4 text-2xl font-bold tracking-tight text-white">
                  Connect
                </h4>
                <div className="space-y-2.5 text-sm text-[#9efcf1]">
                  <p>
                    <a
                      href={`mailto:${SITE_META.email}`}
                      className="cursor-area cursor-link hover:underline"
                    >
                      {SITE_META.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={SITE_META.phoneHref}
                      className="cursor-area cursor-link hover:underline"
                    >
                      {SITE_META.phoneDisplay}
                    </a>
                  </p>
                  <p className="text-[#94aeb8]">
                    <a
                      href={SITE_META.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-area cursor-external hover:text-white"
                    >
                      {SITE_META.location} ↗
                    </a>
                  </p>
                </div>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#214756] bg-[#06171d] px-4 py-2 text-xs text-[#fffa78]">
                <span className="live-dot h-2 w-2 rounded-full bg-[#1ab6a4]" />
                <span>24/7 Incident Desk Active</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-[#6f8f9c] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} SecureNode. All rights reserved.</p>
            <p>
              Crafted with GSAP ScrollTrigger, Lenis Smooth Scroll & Zero-Trust
              engineering.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
