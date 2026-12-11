"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  Radar,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { SITE_META } from "@/data/securenode";

gsap.registerPlugin(ScrollTrigger);

interface EngagementMode {
  id: string;
  code: string;
  title: string;
  sla: string;
  summary: string;
  defaultService: string;
  defaultScopes: string[];
  defaultTimeline: string;
  accent: "teal" | "yellow" | "obsidian";
}

const ENGAGEMENT_MODES: EngagementMode[] = [
  {
    id: "vapt",
    code: "01",
    title: "Offensive VAPT & Red Team",
    sla: "24h Scoping Proposal",
    summary:
      "Manual exploitation testing across web apps, APIs, mobile builds, and cloud workloads with PoC reporting and free retesting.",
    defaultService: "Penetration Testing / VAPT",
    defaultScopes: ["Web App", "REST / GraphQL API"],
    defaultTimeline: "This Month",
    accent: "teal",
  },
  {
    id: "soc-ir",
    code: "02",
    title: "24/7 Managed SOC & Rapid IR",
    sla: "< 30m Incident Escalation",
    summary:
      "Immediate containment for active breaches, ransomware triage, SIEM telemetry onboarding, and continuous MITRE-mapped threat hunting.",
    defaultService: "Incident Response",
    defaultScopes: ["Urgent Breach IR", "AWS / Azure / GCP"],
    defaultTimeline: "Urgent (< 48h)",
    accent: "yellow",
  },
  {
    id: "compliance",
    code: "03",
    title: "Cloud, Zero-Trust & Compliance",
    sla: "Audit-Ready Architecture",
    summary:
      "Kubernetes hardening, IAM guardrails, ISO 27001 / SOC 2 / DPDP readiness, and executive vCISO advisory for enterprise deals.",
    defaultService: "Compliance (ISO 27001 / GDPR / HIPAA)",
    defaultScopes: ["AWS / Azure / GCP", "ISO 27001 / SOC 2"],
    defaultTimeline: "Next Quarter",
    accent: "obsidian",
  },
];

const SCOPE_CHIPS = [
  "Web App",
  "REST / GraphQL API",
  "AWS / Azure / GCP",
  "Kubernetes",
  "Mobile App",
  "ISO 27001 / SOC 2",
  "Red Team",
  "Urgent Breach IR",
];

const TIMELINES = [
  "Urgent (< 48h)",
  "This Month",
  "Next Quarter",
  "Exploratory",
];

const ASSET_SCALES = [
  "Startup (1–20 assets)",
  "Growth (20–100 assets)",
  "Enterprise (100+ assets)",
];

const SERVICE_OPTIONS = [
  "Penetration Testing / VAPT",
  "24/7 Managed SOC",
  "Cloud Security Hardening",
  "Compliance (ISO 27001 / GDPR / HIPAA)",
  "Incident Response",
  "Secure Web / App Engineering",
];

const ONBOARDING_STEPS = [
  {
    step: "01",
    timing: "DAY 0 · < 2 HOURS",
    title: "Triage & Mutual NDA",
    detail:
      "An engineering lead reviews your scope immediately and executes a mutual NDA before any architecture diagram or URL is shared.",
  },
  {
    step: "02",
    timing: "DAY 1 · 24 HOURS",
    title: "Fixed Scope & Rules of Engagement",
    detail:
      "You receive a crystal-clear testing window, RoE checklist, zero-downtime safeguards, and milestone pricing with zero hidden fees.",
  },
  {
    step: "03",
    timing: "WEEK 1+ · LIVE TELEMETRY",
    title: "Manual Testing & Active Hardening",
    detail:
      "Critical vulnerabilities or breach indicators are escalated in real time via encrypted channels—never buried inside an end-of-month PDF.",
  },
  {
    step: "04",
    timing: "CLOSE · SIGN-OFF",
    title: "Patch Retest & Executive Attestation",
    detail:
      "Once your engineers ship fixes, we verify every remediation at no extra cost and issue clean compliance letters for buyers and auditors.",
  },
];

const CONTACT_FAQS = [
  {
    q: "How quickly can SecureNode start a VAPT audit or respond to an active breach?",
    a: "For active security incidents and containment, our triage team engages within 30 minutes. Scheduled VAPT and cloud audits typically kick off within 24–72 hours once scope and Rules of Engagement are signed.",
  },
  {
    q: "Will you sign our company’s NDA before we share application URLs or cloud diagrams?",
    a: "Yes. Every inquiry can begin with your standard mutual NDA or our balanced pre-scoping NDA on Day 0—before any sensitive credentials, staging targets, or architecture docs change hands.",
  },
  {
    q: "Can penetration testing run safely on live or staging environments without downtime?",
    a: "Yes. Our engineers calibrate payload rates, coordinate testing windows around your peak traffic, isolate destructive checks to staging, and keep direct Slack/Teams status comms active throughout testing.",
  },
  {
    q: "Are retests and verification certificates included after we patch vulnerabilities?",
    a: "Yes. Every SecureNode VAPT engagement includes one complimentary round of patch verification retesting plus an updated executive attestation summary suitable for enterprise buyers and ISO/SOC 2 auditors.",
  },
  {
    q: "Do you work on fixed-scope projects as well as monthly managed SOC retainers?",
    a: "Both. One-off VAPT audits, cloud reviews, and web engineering projects run on transparent fixed-scope milestones, while 24/7 SOC monitoring, continuous threat hunting, and vCISO advisory are structured as monthly or annual retainers.",
  },
];

export function ContactExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const modeBannerRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);
  const stepsGridRef = useRef<HTMLDivElement>(null);

  const [activeMode, setActiveMode] = useState<string>("vapt");
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "Web App",
    "REST / GraphQL API",
  ]);
  const [timeline, setTimeline] = useState<string>("This Month");
  const [scale, setScale] = useState<string>("Growth (20–100 assets)");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "Penetration Testing / VAPT",
    message: "",
  });

  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
    refId?: string;
  }>({ type: "idle" });

  // Staggered hero & onboarding animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-hero]",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        "[data-contact-mode]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.09,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (stepsGridRef.current) {
        const cards = stepsGridRef.current.querySelectorAll("[data-step-card]");
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: stepsGridRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Subtle 3D mouse-tilt on Direct Command Card
  useEffect(() => {
    const card = tiltCardRef.current;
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

  // Animate active mode indicator banner inside form
  useEffect(() => {
    if (!modeBannerRef.current) return;
    gsap.fromTo(
      modeBannerRef.current,
      { y: -8, opacity: 0.3 },
      { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
    );
  }, [activeMode]);

  const currentMode =
    ENGAGEMENT_MODES.find((m) => m.id === activeMode) ?? ENGAGEMENT_MODES[0];

  const handleSelectMode = (mode: EngagementMode, scrollToForm = false) => {
    setActiveMode(mode.id);
    setSelectedScopes(mode.defaultScopes);
    setTimeline(mode.defaultTimeline);
    setForm((prev) => ({ ...prev, service: mode.defaultService }));

    if (scrollToForm) {
      const formEl = document.getElementById("contact-form");
      formEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.filter((item) => item !== scope)
        : [...prev, scope]
    );
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const enrichedMessage = [
        form.message.trim(),
        "",
        `[Mode: ${currentMode.title}]`,
        `[Target Scopes: ${selectedScopes.length ? selectedScopes.join(", ") : "General"}]`,
        `[Timeline: ${timeline}]`,
        `[Asset Scale: ${scale}]`,
        form.company.trim() ? `[Organization: ${form.company.trim()}]` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          timeline,
          scale,
          scopes: selectedScopes,
          type: activeMode,
          role: form.service,
          message: enrichedMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Failed to send." });
        return;
      }

      setStatus({
        type: "success",
        text: data.message,
        refId: data.referenceId,
      });
      setForm({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: currentMode.defaultService,
        message: "",
      });
    } catch {
      setStatus({
        type: "error",
        text: `Network error. You can email us directly at ${SITE_META.email}.`,
      });
    }
  };

  return (
    <div ref={rootRef}>
      {/* ========================================================
          SECTION 1: KINETIC HERO & ENGAGEMENT MODE SELECTOR
         ======================================================== */}
      <section
        data-background="light"
        className="pt-28 pb-14 lg:pt-32 lg:pb-16"
      >
        <div className="container-mater">
          <div className="max-w-4xl">
            <div
              data-contact-hero
              className="inline-flex items-center gap-2.5 rounded-full border border-[#d9d3c6] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#00364b] shadow-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#1ab6a4]" />
              <span>RAPID RESPONSE SLA · &lt; 30 MIN INCIDENT TRIAGE</span>
            </div>

            <h1
              data-anim="title"
              className="font-display mt-6 text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-black sm:text-6xl lg:text-[74px]"
            >
              Let’s Fortify Your Infrastructure.
            </h1>

            <p
              data-contact-hero
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#405c66] sm:text-lg"
            >
              Select an engagement track below to pre-configure your scope, or
              reach our engineering &amp; SOC desk directly. Every discussion
              starts NDA-first with zero sales fluff.
            </p>
          </div>

          {/* 3 Interactive Engagement Mode Selector Cards */}
          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {ENGAGEMENT_MODES.map((mode) => {
              const isSelected = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  data-contact-mode
                  onClick={() => handleSelectMode(mode)}
                  className={`cursor-area cursor-link group flex flex-col justify-between rounded-[26px] border p-7 text-left transition-all duration-300 hover:-translate-y-1 ${
                    isSelected
                      ? "border-[#00364b] bg-[#06171d] text-white shadow-2xl"
                      : "border-[#d9d3c6] bg-white text-[#06171d] hover:border-[#00364b]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                          isSelected
                            ? "bg-[#12303a] text-[#9efcf1]"
                            : "bg-[#ebece7] text-[#48798c]"
                        }`}
                      >
                        {mode.code} · {mode.sla}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                          isSelected
                            ? "bg-[#9efcf1] text-[#06171d]"
                            : "bg-[#f8f9f5] text-[#48798c] group-hover:bg-[#00364b] group-hover:text-white"
                        }`}
                      >
                        {isSelected ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <ArrowRight className="h-4 w-4" />
                        )}
                      </span>
                    </div>

                    <h2
                      className={`font-display mt-5 text-2xl font-bold tracking-tight ${
                        isSelected ? "text-white" : "text-[#06171d]"
                      }`}
                    >
                      {mode.title}
                    </h2>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isSelected ? "text-[#b6cbd2]" : "text-[#405c66]"
                      }`}
                    >
                      {mode.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] ${
                      isSelected ? "text-[#fffa78]" : "text-[#00364b]"
                    }`}
                  >
                    <span>
                      {isSelected ? "Selected Scope Track" : "Configure Scope"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: INTERACTIVE CONFIGURATOR FORM + COMMAND BENTO
         ======================================================== */}
      <section data-background="light" id="contact-form" className="pb-24">
        <div className="container-mater">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT: Scoped Inquiry Configurator Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="rounded-[32px] border border-[#d9d3c6] bg-white p-7 shadow-sm sm:p-10">
                {/* Active Track Banner */}
                <div
                  ref={modeBannerRef}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f8f9f5] px-5 py-3.5 border border-[#e3decb]"
                >
                  <div className="flex items-center gap-2.5">
                    <Terminal className="h-4 w-4 text-[#00364b]" />
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#00364b]">
                      Active Track: {currentMode.title}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#9efcf1]/60 px-3 py-1 text-[11px] font-bold text-[#00364b]">
                    {currentMode.sla}
                  </span>
                </div>

                {status.type === "success" ? (
                  <div className="mt-8 rounded-[26px] bg-[#06171d] p-8 text-white sm:p-10">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9efcf1] text-[#06171d]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h2 className="font-display mt-5 text-3xl font-extrabold text-white">
                      Inquiry Logged &amp; Routed.
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#b6cbd2]">
                      {status.text}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-[#214756] bg-[#0b232c] px-5 py-4">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9efcf1]">
                          REFERENCE ID
                        </p>
                        <p className="font-display mt-0.5 text-lg font-bold text-white">
                          {status.refId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("refId", status.refId || "")
                        }
                        className="cursor-area cursor-link ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#12303a] px-4 py-2 text-xs font-bold text-[#9efcf1] transition hover:bg-[#00364b]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>
                          {copiedField === "refId" ? "Copied ✓" : "Copy ID"}
                        </span>
                      </button>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setStatus({ type: "idle" })}
                        className="cursor-area cursor-link rounded-full bg-[#9efcf1] px-6 py-3 text-sm font-bold text-[#06171d] transition hover:bg-[#fffa78]"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                    {/* Multi-select Target Scopes */}
                    <div>
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#48798c]">
                          1. Target Environment &amp; Scope
                        </label>
                        <span className="text-[11px] font-medium text-[#48798c]">
                          {selectedScopes.length} selected
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {SCOPE_CHIPS.map((chip) => {
                          const active = selectedScopes.includes(chip);
                          return (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => toggleScope(chip)}
                              className={`cursor-area cursor-link rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                                active
                                  ? "bg-[#00364b] text-[#9efcf1] shadow-sm"
                                  : "border border-[#d9d3c6] bg-[#f8f9f5] text-[#405c66] hover:border-[#00364b] hover:text-[#06171d]"
                              }`}
                            >
                              {active ? `✓ ${chip}` : chip}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timeline & Asset Scale Pills */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#48798c]">
                          2. Target Timeline
                        </label>
                        <div className="mt-2.5 grid grid-cols-2 gap-2">
                          {TIMELINES.map((item) => {
                            const active = timeline === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => setTimeline(item)}
                                className={`cursor-area cursor-link rounded-xl px-3 py-2 text-xs font-semibold transition ${
                                  active
                                    ? "bg-[#06171d] text-[#fffa78]"
                                    : "border border-[#d9d3c6] bg-[#f8f9f5] text-[#405c66] hover:border-[#00364b]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#48798c]">
                          3. Asset / Team Scale
                        </label>
                        <div className="mt-2.5 flex flex-col gap-2">
                          {ASSET_SCALES.map((item) => {
                            const active = scale === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => setScale(item)}
                                className={`cursor-area cursor-link rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition ${
                                  active
                                    ? "bg-[#00364b] text-[#9efcf1]"
                                    : "border border-[#d9d3c6] bg-[#f8f9f5] text-[#405c66] hover:border-[#00364b]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Contact Inputs */}
                    <div className="border-t border-[#ece7dc] pt-6">
                      <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#48798c]">
                        4. Engineering Contact Details
                      </p>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-1.5 block text-xs font-semibold text-[#405c66]"
                          >
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            placeholder="Aarav Sharma"
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                            className="w-full rounded-2xl border border-[#d9d3c6] bg-[#f8f9f5] px-4 py-3 text-sm text-[#06171d] transition focus:border-[#00364b] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-1.5 block text-xs font-semibold text-[#405c66]"
                          >
                            Work Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            className="w-full rounded-2xl border border-[#d9d3c6] bg-[#f8f9f5] px-4 py-3 text-sm text-[#06171d] transition focus:border-[#00364b] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-company"
                            className="mb-1.5 block text-xs font-semibold text-[#405c66]"
                          >
                            Company / Organization
                          </label>
                          <input
                            id="contact-company"
                            type="text"
                            placeholder="Acme FinTech Pvt. Ltd."
                            value={form.company}
                            onChange={(e) =>
                              setForm({ ...form, company: e.target.value })
                            }
                            className="w-full rounded-2xl border border-[#d9d3c6] bg-[#f8f9f5] px-4 py-3 text-sm text-[#06171d] transition focus:border-[#00364b] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="mb-1.5 block text-xs font-semibold text-[#405c66]"
                          >
                            Phone / WhatsApp (Optional)
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            placeholder="+91 ..."
                            value={form.phone}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value })
                            }
                            className="w-full rounded-2xl border border-[#d9d3c6] bg-[#f8f9f5] px-4 py-3 text-sm text-[#06171d] transition focus:border-[#00364b] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="contact-service"
                          className="mb-1.5 block text-xs font-semibold text-[#405c66]"
                        >
                          Primary Engagement Track
                        </label>
                        <select
                          id="contact-service"
                          value={form.service}
                          onChange={(e) =>
                            setForm({ ...form, service: e.target.value })
                          }
                          className="w-full rounded-2xl border border-[#d9d3c6] bg-[#f8f9f5] px-4 py-3 text-sm text-[#06171d] transition focus:border-[#00364b] focus:bg-white focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-xs font-semibold text-[#405c66]"
                        >
                          Project Scope, Targets &amp; Context *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          placeholder="Share number of apps/APIs, compliance target (ISO/SOC 2/CERT-In), or urgent incident details..."
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          className="w-full rounded-2xl border border-[#d9d3c6] bg-[#f8f9f5] px-4 py-3 text-sm text-[#06171d] transition focus:border-[#00364b] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={status.type === "submitting"}
                        className="cursor-area cursor-link inline-flex items-center gap-3 rounded-full bg-[#00364b] px-8 py-4 text-sm font-bold text-[#9efcf1] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#06171d] disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        <span>
                          {status.type === "submitting"
                            ? "Dispatching Inquiry..."
                            : "Dispatch Security Inquiry"}
                        </span>
                      </button>

                      <div className="flex items-center gap-2 text-xs font-medium text-[#48798c]">
                        <FileCheck2 className="h-4 w-4 text-[#1ab6a4]" />
                        <span>Mutual NDA ready before kickoff</span>
                      </div>
                    </div>

                    {status.type === "error" && (
                      <div className="rounded-2xl bg-[#ef4b4b]/15 p-4 text-sm font-medium text-[#b91c1c]">
                        {status.text}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* RIGHT: 3D-Tilt Direct Command & Verification Cards (5 cols) */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* Card 1: 3D-Tilt Direct Engineering Desk (#00364b) */}
              <div
                ref={tiltCardRef}
                style={{ transformStyle: "preserve-3d" }}
                className="overflow-hidden rounded-[28px] bg-[#00364b] text-white shadow-xl"
              >
                {/* Clean visual header (zero text over image) */}
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src="/images/hero-soc.jpg"
                    alt="SecureNode 24/7 Security Operations Center"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9efcf1]">
                      DIRECT ENGINEERING DESK
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12303a] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#fffa78]">
                      <Clock className="h-3 w-3" />
                      ONLINE
                    </span>
                  </div>

                  <div className="mt-6 space-y-5 text-sm">
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#062938] p-4">
                      <a
                        href={`mailto:${SITE_META.email}`}
                        className="cursor-area cursor-link flex items-center gap-3 text-[#dfe2d2] hover:text-[#9efcf1]"
                      >
                        <Mail className="h-5 w-5 shrink-0 text-[#9efcf1]" />
                        <span className="font-medium">{SITE_META.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy("email", SITE_META.email)}
                        className="cursor-area cursor-link inline-flex items-center gap-1 rounded-full bg-[#12303a] px-3 py-1.5 text-[11px] font-bold text-[#9efcf1] transition hover:bg-[#1ab6a4] hover:text-[#06171d]"
                      >
                        <Copy className="h-3 w-3" />
                        <span>
                          {copiedField === "email" ? "Copied ✓" : "Copy"}
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#062938] p-4">
                      <a
                        href={SITE_META.phoneHref}
                        className="cursor-area cursor-link flex items-center gap-3 text-[#dfe2d2] hover:text-[#9efcf1]"
                      >
                        <Phone className="h-5 w-5 shrink-0 text-[#9efcf1]" />
                        <span className="font-medium">
                          {SITE_META.phoneDisplay}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("phone", SITE_META.phoneDisplay)
                        }
                        className="cursor-area cursor-link inline-flex items-center gap-1 rounded-full bg-[#12303a] px-3 py-1.5 text-[11px] font-bold text-[#9efcf1] transition hover:bg-[#1ab6a4] hover:text-[#06171d]"
                      >
                        <Copy className="h-3 w-3" />
                        <span>
                          {copiedField === "phone" ? "Copied ✓" : "Copy"}
                        </span>
                      </button>
                    </div>

                    <a
                      href={SITE_META.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-area cursor-external flex items-start gap-3 rounded-2xl bg-[#062938] p-4 text-[#dfe2d2] transition hover:text-[#9efcf1]"
                    >
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9efcf1]" />
                      <span>{SITE_META.location} — View HQ on Maps ↗</span>
                    </a>
                  </div>

                  {/* Quick SLA Strip */}
                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#184b5f] pt-5">
                    <div>
                      <p className="font-display text-2xl font-extrabold text-[#9efcf1]">
                        &lt; 2h
                      </p>
                      <p className="text-[11px] text-[#b6cbd2]">
                        VAPT &amp; Audit Advisory Reply
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-extrabold text-[#fffa78]">
                        &lt; 30m
                      </p>
                      <p className="text-[11px] text-[#b6cbd2]">
                        Active Breach Containment
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Emergency IR Escalation (#fffa78) */}
              <div className="rounded-[28px] bg-[#fffa78] p-8 text-black shadow-lg">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]">
                  <ShieldAlert className="h-4 w-4" />
                  <span>ACTIVE BREACH OR RANSOMWARE?</span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-extrabold tracking-tight">
                  Priority Emergency Response
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1d2b2e]">
                  Experiencing suspicious privilege escalation, cloud key leak,
                  or active compromise? Switch the configurator straight into
                  Emergency IR priority.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectMode(ENGAGEMENT_MODES[1], true)}
                  className="cursor-area cursor-link mt-5 inline-flex items-center gap-2 rounded-full bg-[#06171d] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#9efcf1] transition hover:bg-[#00364b]"
                >
                  <Radar className="h-4 w-4" />
                  <span>Activate Emergency IR Track</span>
                </button>
              </div>

              {/* Card 3: Verified Corporate Entity (#06171d) */}
              <div className="rounded-[28px] bg-[#06171d] p-8 text-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9efcf1]">
                  <Building2 className="h-4 w-4" />
                  <span>VERIFIED CORPORATE ENTITY</span>
                </div>
                <h3 className="font-display mt-3 text-xl font-bold">
                  {SITE_META.legalName}
                </h3>
                <p className="mt-2 text-xs font-semibold text-[#fffa78]">
                  CIN: {SITE_META.cin}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#b6cbd2]">
                  Registered Office: {SITE_META.registeredOffice}
                </p>
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#214756] bg-[#0b232c] px-4 py-3 text-xs text-[#9efcf1]">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Strict Zero-Leakage &amp; Mutual NDA Protocol</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: DARK SCROLL ONBOARDING PIPELINE (Mater ScrollTheme)
         ======================================================== */}
      <section
        data-background="dark"
        className="py-24 text-white lg:py-32"
      >
        <div className="container-mater">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#214756] bg-[#0b232c] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9efcf1]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AFTER YOU HIT SEND</span>
            </div>
            <h2
              data-anim="title"
              className="font-display mt-5 text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
            >
              From Inquiry To Hardened Systems.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#b6cbd2] sm:text-lg">
              No drawn-out sales queues. Our principal security engineers drive
              triage, scoping, and execution end-to-end.
            </p>
          </div>

          <div
            ref={stepsGridRef}
            className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          >
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                data-step-card
                className="flex flex-col justify-between rounded-[26px] border border-[#214756] bg-[#0b232c] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1ab6a4]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-[#9efcf1]">
                      {item.step}
                    </span>
                    <span className="rounded-full bg-[#12303a] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#fffa78]">
                      {item.timing}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#b6cbd2]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: PRE-ENGAGEMENT FAQ ACCORDION
         ======================================================== */}
      <section data-background="light" className="py-24 lg:py-28">
        <div className="container-narrow">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
              PRE-KICKOFF CLARITY
            </p>
            <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-[#06171d] sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[22px] border border-[#d9d3c6] bg-white transition-colors"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqIndex((prev) => (prev === idx ? -1 : idx))
                    }
                    className="cursor-area cursor-link flex w-full items-center justify-between gap-4 px-7 py-5 text-left"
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
                    <div className="border-t border-[#ece7dc] px-7 pb-6 pt-4 text-sm leading-relaxed text-[#405c66] sm:text-base">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
