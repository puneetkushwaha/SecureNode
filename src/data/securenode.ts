export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  shortDesc: string;
  description: string;
  image: string;
  metrics: Array<{ value: string; label: string }>;
  methodology: Array<{ step: string; title: string; detail: string }>;
  deliverables: string[];
  faqs: Array<{ q: string; a: string }>;
  benefits: string[];
  features: string[];
  industries: string[];
  caseStudy: string;
  accent: "teal" | "mint" | "yellow" | "stone" | "dark";
}

export interface SolutionItem {
  id: string;
  tag: string;
  title: string;
  image: string;
  shortDesc: string;
  description: string;
  metrics: Array<{ value: string; label: string }>;
  architecture: Array<{ step: string; title: string; detail: string }>;
  deliverables: string[];
  faqs: Array<{ q: string; a: string }>;
  challenges: string[];
  features: string[];
  benefits: string[];
  caseStudy: string;
}

export interface IndustryItem {
  id: string;
  tag: string;
  title: string;
  image: string;
  shortDesc: string;
  overview: string;
  challenges: string[];
  approach: string[];
  benefits: string[];
  caseStudy: string;
  metric: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  keyTakeaways: string[];
  paragraphs: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export const SITE_META = {
  name: "SecureNode",
  legalName: "Securenode IT Consulting (OPC) Private Limited",
  cin: "U63999UP2025OPC218070",
  tagline: "Secure Your Digital Future",
  mission:
    "At SecureNode, our mission is to build digital trust through innovation, expertise, and proactive defense strategies.",
  vision:
    "A world where innovation thrives safely with complete trust in cybersecurity and technology infrastructure.",
  whoWeAre:
    "SecureNode is a modern cybersecurity and IT solutions company focused on building scalable, secure, and future-ready digital systems. Our team blends automation, threat intelligence, and secure engineering to protect businesses before attacks begin.",
  email: "audit@securenode.co.in",
  phoneDisplay: "+91 93547 95649",
  phoneHref: "tel:+919354795649",
  location: "Ghaziabad, Uttar Pradesh, India",
  registeredOffice:
    "A-371, XU-3, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh 201310, India",
  mapsUrl: "https://www.google.com/maps?q=Ghaziabad,+Uttar+Pradesh",
};

export const HERO_FLOATING_CARDS = [
  {
    id: "vapt",
    badge: "VAPT // RED TEAM",
    title: "Penetration Testing",
    metric: "85% less exposure",
    image: "/images/service-vapt.jpg",
    href: "/services/penetration-testing",
    depth: 1.0,
    positionClass: "hero-float-1",
    variant: "dark",
  },
  {
    id: "soc",
    badge: "24/7 SOC",
    title: "Managed Security",
    metric: "87% fewer threats",
    image: "/images/hero-soc.jpg",
    href: "/solutions/managed-security-services",
    depth: 1.2,
    positionClass: "hero-float-2",
    variant: "teal",
  },
  {
    id: "cloud",
    badge: "AWS • AZURE • GCP",
    title: "Cloud Hardening",
    metric: "90% leak reduction",
    image: "/images/service-cloud.jpg",
    href: "/services/cloud-security",
    depth: 0.6,
    positionClass: "hero-float-3",
    variant: "mint",
  },
  {
    id: "ir",
    badge: "RAPID IR",
    title: "Incident Response",
    metric: "< 30 min containment",
    image: "/images/service-incident.jpg",
    href: "/services/incident-response",
    depth: 1.15,
    positionClass: "hero-float-4",
    variant: "yellow",
  },
];

export const BENTO_STATS = {
  ongoingProjects: "25+",
  digitalExperiences: "20+",
  completedProjects: "12+",
  excellenceProjects: "10+",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "penetration-testing",
    tag: "01 / OFFENSIVE SECURITY",
    title: "Penetration Testing",
    image: "/images/service-vapt.jpg",
    shortDesc:
      "Identify vulnerabilities in your systems through simulated cyber attacks and strengthen your defense.",
    description:
      "Identify vulnerabilities in your system before attackers do. Our penetration testing simulates real-world attacks to uncover weaknesses in your network, applications, and infrastructure.",
    metrics: [
      { value: "85%", label: "Avg. exposure reduction" },
      { value: "42+", label: "Critical flaws uncovered" },
      { value: "7–14d", label: "Audit turnaround" },
    ],
    methodology: [
      {
        step: "01",
        title: "Reconnaissance & Attack Surface Mapping",
        detail:
          "Enumerate domains, APIs, cloud endpoints, auth flows, and business logic to build a complete threat model before testing begins.",
      },
      {
        step: "02",
        title: "Manual + Automated Exploitation",
        detail:
          "Combine OWASP Top 10, PTES, and NIST methodologies with manual chained exploits—testing IDOR, privilege escalation, SSRF, SQLi, and auth bypasses.",
      },
      {
        step: "03",
        title: "Executive & Developer-Ready Reporting",
        detail:
          "Deliver CVSS-scored findings with step-by-step PoC reproduction, affected endpoints, and copy-paste remediation patches.",
      },
      {
        step: "04",
        title: "Guided Fixes & Free Verification Re-Test",
        detail:
          "Walk through fixes with your engineering team and re-test patched vulnerabilities to issue a clean compliance verification letter.",
      },
    ],
    deliverables: [
      "Executive Risk Summary & Compliance Attestation Letter",
      "Technical Vulnerability Report with PoC Screenshots & Payloads",
      "Developer Remediation Playbook & Patch Review Call",
      "Complimentary 30-Day Verification Re-Test",
    ],
    faqs: [
      {
        q: "Do you offer Black-Box, Gray-Box, and White-Box testing?",
        a: "Yes. We recommend Gray-Box testing for maximum depth—combining external attacker perspective with authenticated role testing across user/admin privileges.",
      },
      {
        q: "Will penetration testing disrupt our live production environment?",
        a: "No. We coordinate rate limits, test windows, and non-destructive payloads (or run against staging parity environments) to guarantee zero downtime.",
      },
      {
        q: "Is the VAPT report accepted for ISO 27001, SOC 2, and RBI audits?",
        a: "Yes. Our reports follow OWASP, PTES, and CVSS v3.1 standards and include a formal remediation verification certificate accepted by enterprise auditors.",
      },
    ],
    benefits: [
      "Prevent cyberattacks before they happen",
      "Enhance your overall security posture",
      "Achieve regulatory and enterprise compliance",
    ],
    features: [
      "Network and Infrastructure Testing",
      "Web and Mobile Application Testing",
      "Social Engineering Assessments",
      "Comprehensive Remediation & Vulnerability Reports",
    ],
    industries: ["Finance", "Healthcare", "Education", "Government"],
    caseStudy:
      "We helped an enterprise client identify 42 critical and high vulnerabilities and implement fixes that reduced attack exposure by 85% within three months.",
    accent: "teal",
  },
  {
    id: "vulnerability-assessment",
    tag: "02 / RISK DISCOVERY",
    title: "Vulnerability Assessment",
    image: "/images/bento-defense.jpg",
    shortDesc:
      "Discover weak points before hackers do with deep system analysis and risk evaluation.",
    description:
      "Proactively identify, classify, and prioritize security flaws across your servers, APIs, and endpoints with structured vulnerability assessments.",
    metrics: [
      { value: "70%", label: "Vulnerability reduction" },
      { value: "CVSS", label: "Risk-scored backlog" },
      { value: "5–7d", label: "Baseline scan cycle" },
    ],
    methodology: [
      { step: "01", title: "Asset Discovery", detail: "Catalog hosts, containers, APIs, and exposed ports across internal and external networks." },
      { step: "02", title: "Deep Scanning & Triage", detail: "Run authenticated and unauthenticated checks while eliminating false positives manually." },
      { step: "03", title: "Risk Prioritization", detail: "Rank findings by exploitability, blast radius, and CVSS severity for fast engineering sprints." },
      { step: "04", title: "Patch Verification", detail: "Confirm remediation across critical assets and generate audit-ready tracking logs." },
    ],
    deliverables: [
      "Prioritized Vulnerability Matrix (Critical to Low)",
      "False-Positive Filtered Engineering Ticket Pack",
      "Post-Remediation Verification Summary",
    ],
    faqs: [
      {
        q: "How is Vulnerability Assessment different from Penetration Testing?",
        a: "Vulnerability Assessment broadly catalogs and prioritizes weaknesses across assets, whereas Penetration Testing actively exploits and chains flaws to measure real breach impact.",
      },
    ],
    benefits: [
      "Early risk detection across assets",
      "Improved security resilience and patch velocity",
      "Clear alignment with audit standards",
    ],
    features: [
      "Automated & manual system scanning",
      "CVSS-based risk prioritization",
      "Detailed developer-ready remediation guidance",
      "Post-fix verification re-testing",
    ],
    industries: ["Finance", "Retail", "Manufacturing", "E-Commerce"],
    caseStudy:
      "A high-traffic retail client reduced exposed system vulnerabilities by 70% after executing our prioritized remediation roadmap.",
    accent: "stone",
  },
  {
    id: "cloud-security",
    tag: "03 / MULTI-CLOUD DEFENSE",
    title: "Cloud Security",
    image: "/images/service-cloud.jpg",
    shortDesc:
      "Protect your cloud apps and environments with multi-layer encryption, IAM, and continuous monitoring.",
    description:
      "Protect your AWS, Azure, and GCP workloads with multi-layer encryption, least-privilege IAM, posture reviews, and real-time threat monitoring.",
    metrics: [
      { value: "90%", label: "Less config leakage" },
      { value: "3", label: "Major clouds covered" },
      { value: "24/7", label: "Drift & IAM alerts" },
    ],
    methodology: [
      { step: "01", title: "IAM & Architecture Review", detail: "Audit roles, service accounts, VPC peering, and public bucket/database exposures." },
      { step: "02", title: "Kubernetes & Workload Hardening", detail: "Secure container images, secrets management, pod policies, and network segmentation." },
      { step: "03", title: "Encryption & Logging Setup", detail: "Enforce KMS encryption, CloudTrail/GuardDuty telemetry, and automated posture guardrails." },
      { step: "04", title: "Continuous Drift Monitoring", detail: "Catch misconfigurations in CI/CD IaC templates before they reach production." },
    ],
    deliverables: [
      "CIS Benchmark Cloud Posture Scorecard",
      "Least-Privilege IAM Policy Refactoring Plan",
      "Hardened Terraform / IaC Security Guardrails",
    ],
    faqs: [
      {
        q: "Which cloud providers do you audit and secure?",
        a: "We secure AWS, Microsoft Azure, Google Cloud Platform (GCP), and hybrid Kubernetes clusters.",
      },
    ],
    benefits: [
      "Secure multi-cloud assets and storage",
      "Zero-trust access and data encryption",
      "Continuous posture drift alerts",
    ],
    features: [
      "Identity and Access Management (IAM) hardening",
      "Cloud configuration & Kubernetes review",
      "Real-time misconfiguration & incident alerts",
      "Data loss prevention and secrets hygiene",
    ],
    industries: ["SaaS & Tech", "Healthcare", "E-Commerce", "Finance"],
    caseStudy:
      "Secured production cloud infrastructure for a growing e-commerce platform, eliminating public bucket exposure and preventing unauthorized access.",
    accent: "mint",
  },
  {
    id: "incident-response",
    tag: "04 / RAPID CONTAINMENT",
    title: "Incident Response",
    image: "/images/service-incident.jpg",
    shortDesc:
      "Fast cyberattack response with expert-led investigation, containment, and recovery.",
    description:
      "Act decisively against active cyber threats with our expert-led forensic investigation, rapid containment, eradication, and recovery process.",
    metrics: [
      { value: "<30m", label: "Containment target" },
      { value: "24/7", label: "Emergency IR desk" },
      { value: "100%", label: "Forensic chain of custody" },
    ],
    methodology: [
      { step: "01", title: "Immediate Triage & Scoping", detail: "Isolate compromised endpoints, revoke exposed tokens, and preserve volatile forensic evidence." },
      { step: "02", title: "Threat Eradication", detail: "Hunt persistence mechanisms, C2 channels, and lateral movement across Active Directory and cloud." },
      { step: "03", title: "Clean Recovery", detail: "Restore verified backups safely and rotate credentials, keys, and certificates." },
      { step: "04", title: "Post-Incident Hardening", detail: "Deliver root-cause forensics and close entry vectors permanently." },
    ],
    deliverables: [
      "Incident Timeline & Root-Cause Forensic Report",
      "IOC & Persistence Removal Verification",
      "Executive & Regulatory Breach Readiness Brief",
    ],
    faqs: [
      {
        q: "How fast can SecureNode respond to an active ransomware or breach event?",
        a: "Our Incident Response engineers initiate remote triage within 30 minutes of escalation.",
      },
    ],
    benefits: [
      "Minimize operational downtime",
      "Reduce financial and regulatory losses",
      "Preserve customer trust and brand reputation",
    ],
    features: [
      "Live threat triage and forensic analysis",
      "Network & endpoint containment and eradication",
      "System hardening and safe restoration",
      "Post-incident root-cause review",
    ],
    industries: ["Finance", "Government", "Technology", "Healthcare"],
    caseStudy:
      "Our rapid response team helped a fintech firm contain a ransomware outbreak within 30 minutes, preventing lateral spread and data exfiltration.",
    accent: "yellow",
  },
  {
    id: "compliance-consulting",
    tag: "05 / GRC & AUDITS",
    title: "Compliance Consulting",
    image: "/images/blog-zerotrust.jpg",
    shortDesc:
      "Meet global standards like GDPR, ISO 27001, HIPAA, and PCI DSS with structured guidance.",
    description:
      "Ensure your organization meets global security and privacy standards such as GDPR, ISO 27001, HIPAA, and RBI/PCI DSS frameworks with audit-ready documentation.",
    metrics: [
      { value: "60%", label: "Faster audit readiness" },
      { value: "5+", label: "Global frameworks" },
      { value: "100%", label: "Evidence traceability" },
    ],
    methodology: [
      { step: "01", title: "Control Gap Assessment", detail: "Map current engineering and operational controls against ISO 27001, SOC 2, HIPAA, or GDPR." },
      { step: "02", title: "Policy & SOP Authoring", detail: "Draft practical, auditor-approved security policies tailored to your actual workflows." },
      { step: "03", title: "Technical Control Implementation", detail: "Deploy encryption, MFA, logging, and vendor risk tracking to close gaps." },
      { step: "04", title: "Mock Audit & Certification Support", detail: "Run readiness walkthroughs and support external auditor evidence reviews." },
    ],
    deliverables: [
      "Control Gap Matrix & Remediation Roadmap",
      "Customized Security Policy & SOP Suite",
      "Audit-Ready Evidence Package",
    ],
    faqs: [
      {
        q: "How long does it take to prepare for ISO 27001 or HIPAA compliance?",
        a: "Most lean SaaS and healthcare teams achieve full audit readiness in 6 to 10 weeks with our structured roadmap.",
      },
    ],
    benefits: [
      "Pass enterprise & regulatory audits faster",
      "Avoid compliance penalties and deal blockers",
      "Build verifiable client trust",
    ],
    features: [
      "Control gap analysis & readiness roadmap",
      "Security policy & SOP development",
      "Evidence collection & audit preparation",
      "Continuous compliance monitoring",
    ],
    industries: ["Healthcare", "Finance", "Education", "SaaS"],
    caseStudy:
      "Enabled a multi-clinic healthcare provider to close audit gaps and achieve full HIPAA readiness within two months.",
    accent: "dark",
  },
  {
    id: "threat-monitoring",
    tag: "06 / 24x7 TELEMETRY",
    title: "Threat Monitoring",
    image: "/images/hero-soc.jpg",
    shortDesc:
      "Round-the-clock SIEM monitoring and proactive threat hunting to stop risks before escalation.",
    description:
      "Round-the-clock threat monitoring and secure SDLC integration to detect, analyze, and neutralize risks before they impact production.",
    metrics: [
      { value: "24/7", label: "Continuous SOC watch" },
      { value: "93%", label: "Detection accuracy" },
      { value: "<15m", label: "Alert triage SLA" },
    ],
    methodology: [
      { step: "01", title: "Telemetry Ingestion", detail: "Connect cloud logs, endpoints, firewalls, and SaaS audit streams into centralized SIEM rules." },
      { step: "02", title: "Behavioral Correlation", detail: "Filter noisy alerts using tuned detection rules and anomaly baselines." },
      { step: "03", title: "Analyst Verification", detail: "24/7 SOC engineers validate suspicious logins, lateral movement, and API abuse." },
      { step: "04", title: "Automated Containment", detail: "Trigger playbook isolation and real-time escalation before impact spreads." },
    ],
    deliverables: [
      "24/7 SIEM & EDR Telemetry Integration",
      "Custom Threat Detection & Escalation Playbooks",
      "Monthly Executive Threat Posture Briefings",
    ],
    faqs: [
      {
        q: "Can you integrate with our existing AWS, Cloudflare, and endpoint tools?",
        a: "Yes. We ingest logs directly from AWS/GCP/Azure, Cloudflare, CrowdStrike, SentinelOne, Wazuh, and identity providers.",
      },
    ],
    benefits: [
      "Real-time anomaly & intrusion alerts",
      "Continuous 24/7 SOC visibility",
      "Expert analyst triage with low false positives",
    ],
    features: [
      "24/7 security monitoring and log correlation",
      "SIEM & EDR telemetry integration",
      "Automated escalation playbooks",
      "Shift-left application security checks",
    ],
    industries: ["Telecom", "E-Commerce", "Finance", "Enterprise IT"],
    caseStudy:
      "Detected and blocked coordinated credential-stuffing and intrusion attempts for a telecom infrastructure client in real time.",
    accent: "teal",
  },
  {
    id: "cybersecurity-training",
    tag: "07 / HUMAN FIREWALL",
    title: "Cybersecurity Training",
    image: "/images/service-vapt.jpg",
    shortDesc:
      "Train your engineering and operations teams to spot phishing, social engineering, and secure-code flaws.",
    description:
      "Empower your workforce with practical phishing simulations, role-based security drills, and secure development workshops.",
    metrics: [
      { value: "85%", label: "Fewer phishing clicks" },
      { value: "100%", label: "Completion tracking" },
      { value: "OWASP", label: "Dev-focused labs" },
    ],
    methodology: [
      { step: "01", title: "Baseline Phishing Simulation", detail: "Measure initial susceptibility across departments with realistic, safe simulations." },
      { step: "02", title: "Role-Based Training Tracks", detail: "Run tailored modules for engineering (OWASP Top 10), finance (BEC fraud), and leadership." },
      { step: "03", title: "Interactive Drills", detail: "Hands-on labs covering credential safety, MFA fatigue, and secure code reviews." },
      { step: "04", title: "Quarterly Risk Scorecards", detail: "Track measurable risk reduction and generate compliance training certificates." },
    ],
    deliverables: [
      "Department Risk & Click-Rate Benchmark Report",
      "Live Workshops for Engineering & Operations",
      "Compliance Training Completion Certificates",
    ],
    faqs: [
      {
        q: "Do you run developer-specific OWASP secure coding workshops?",
        a: "Yes. Our engineers lead hands-on sessions demonstrating real exploit patterns and secure fixes in Node, React, Python, and cloud APIs.",
      },
    ],
    benefits: [
      "Dramatically reduce human-error breaches",
      "Build a security-first engineering culture",
      "Satisfy annual compliance training mandates",
    ],
    features: [
      "Simulated phishing & social engineering campaigns",
      "Interactive role-based security workshops",
      "OWASP Top 10 training for developers",
      "Department-level risk & completion scorecards",
    ],
    industries: ["Corporate", "Education", "Finance", "Healthcare"],
    caseStudy:
      "Trained corporate teams across departments, reducing simulated phishing click-through rates by 85% in one quarter.",
    accent: "stone",
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "managed-security-services",
    tag: "24/7 SOC OPERATIONS",
    title: "Managed Security Services",
    image: "/images/hero-soc.jpg",
    shortDesc: "Proactive 24/7 SOC monitoring, SIEM triage, and threat prevention.",
    description:
      "Our Managed Security Services provide 24/7 monitoring, rapid incident response, and dedicated SOC engineering without the cost of building an in-house operations center.",
    metrics: [
      { value: "87%", label: "Threat reduction" },
      { value: "24/7", label: "SOC coverage" },
      { value: "<15m", label: "Triage SLA" },
    ],
    architecture: [
      { step: "01", title: "Telemetry & Log Onboarding", detail: "Aggregate firewall, cloud, identity, and EDR events into unified SIEM pipelines." },
      { step: "02", title: "Custom Detection Engineering", detail: "Tune behavioral rules to catch credential stuffing, lateral movement, and anomalous API traffic." },
      { step: "03", title: "Round-the-Clock Analyst Triage", detail: "Dedicated SOC analysts validate alerts and eliminate false-positive noise." },
      { step: "04", title: "Automated Containment & Reporting", detail: "Execute playbooks to isolate endpoints and deliver monthly posture scorecards." },
    ],
    deliverables: ["24/7 SIEM & EDR Telemetry", "Runbook Escalation Matrix", "Monthly Threat Posture Report"],
    faqs: [
      { q: "Do we need to replace our existing security tools?", a: "No. We integrate directly with your cloud providers, firewalls, and endpoint agents." },
    ],
    challenges: [
      "Continuous around-the-clock cyber threats",
      "Fragmented security visibility across tools",
      "Slow incident triage and alert fatigue",
    ],
    features: ["24/7 SOC Monitoring", "SIEM Integration", "Managed Incident Handling"],
    benefits: ["87% threat reduction", "Dedicated SOC analysts", "Proactive threat containment"],
    caseStudy:
      "A financial services firm reduced active security incidents by 87% after onboarding our Managed Security Services.",
  },
  {
    id: "network-security-solutions",
    tag: "ZERO-TRUST NETWORK",
    title: "Network Security Solutions",
    image: "/images/blog-zerotrust.jpg",
    shortDesc: "Next-gen firewalls, IDS/IPS, segmentation, and Zero-Trust architecture.",
    description:
      "Next-generation firewalls, intrusion detection/prevention (IDS/IPS), and Zero-Trust network segmentation designed for modern hybrid teams.",
    metrics: [
      { value: "99.99%", label: "Network availability" },
      { value: "0", label: "Implicit trust zones" },
      { value: "<10ms", label: "Edge inspection overhead" },
    ],
    architecture: [
      {
        step: "01",
        title: "Topology Audit & Traffic Mapping",
        detail:
          "Map east-west internal flows, VPN bottlenecks, exposed perimeter ports, and remote access paths across offices and cloud VPCs.",
      },
      {
        step: "02",
        title: "Micro-Segmentation & Zero-Trust Boundaries",
        detail:
          "Isolate critical databases, production clusters, and finance workloads behind identity-aware policy enforcement rather than flat subnets.",
      },
      {
        step: "03",
        title: "Next-Gen Firewall & IDS/IPS Hardening",
        detail:
          "Deploy deep-packet inspection, automated intrusion blocking, DNS filtering, and DDoS mitigation with clean rule hygiene.",
      },
      {
        step: "04",
        title: "Continuous Anomaly & Flow Telemetry",
        detail:
          "Monitor NetFlow, firewall logs, and lateral connection attempts in real time so rogue devices or tunnels are blocked immediately.",
      },
    ],
    deliverables: [
      "Zero-Trust Network Segmentation Blueprint",
      "Hardened Firewall & IDS/IPS Rulebase Configuration",
      "Encrypted Remote Access (ZTNA) Rollout Guide",
      "Real-Time Network Anomaly & Uptime Telemetry",
    ],
    faqs: [
      {
        q: "Can you modernize our VPN and perimeter without breaking remote teams?",
        a: "Yes. We phase in Zero-Trust Network Access (ZTNA) and micro-segmentation alongside existing VPNs so hybrid teams switch over with zero downtime.",
      },
      {
        q: "How does micro-segmentation stop ransomware spread?",
        a: "Even if a single workstation is compromised, strict east-west policies prevent lateral SMB/RDP movement to servers and backups.",
      },
      {
        q: "Do you support hybrid office + AWS/Azure/GCP networks?",
        a: "Yes. We unify firewall policies, site-to-site tunnels, and cloud VPC security groups under one consistent Zero-Trust architecture.",
      },
    ],
    challenges: [
      "Unauthorized lateral movement inside networks",
      "Exposed perimeter services",
      "Unverified remote access endpoints",
    ],
    features: ["Zero-Trust Network Model", "Next-Gen Firewall Hardening", "Automated Threat Blocking"],
    benefits: ["99.99% network availability", "Micro-segmented visibility", "Zero implicit trust"],
    caseStudy:
      "An enterprise network achieved 99.99% uptime and blocked lateral intrusion vectors with our layered Zero-Trust deployment.",
  },
  {
    id: "cloud-security-solutions",
    tag: "MULTI-CLOUD POSTURE",
    title: "Cloud Security Solutions",
    image: "/images/service-cloud.jpg",
    shortDesc: "Protect AWS, Azure, and GCP with IAM control, encryption, and automated auditing.",
    description:
      "End-to-end cloud security posture management across AWS, Azure, and GCP featuring strict IAM governance, encryption at rest/transit, and automated compliance auditing.",
    metrics: [
      { value: "90%", label: "Less config leakage" },
      { value: "3", label: "Clouds unified" },
      { value: "CSPM", label: "Automated checks" },
    ],
    architecture: [
      { step: "01", title: "Multi-Cloud Posture Discovery", detail: "Scan AWS, Azure, and GCP accounts for exposed storage, ports, and stale keys." },
      { step: "02", title: "Least-Privilege IAM Refactor", detail: "Eliminate wildcard admin permissions and enforce short-lived federated credentials." },
      { step: "03", title: "Encryption & Secrets Hygiene", detail: "Enforce KMS encryption, private endpoints, and automated secrets rotation." },
      { step: "04", title: "CI/CD Guardrails", detail: "Block insecure Terraform and Kubernetes manifests prior to deployment." },
    ],
    deliverables: ["Multi-Cloud Posture Scorecard", "IAM Policy Cleanup Pack", "IaC Security Guardrails"],
    faqs: [
      { q: "Does this work with Terraform and Kubernetes?", a: "Yes, we audit live cloud accounts as well as Terraform/Helm templates." },
    ],
    challenges: [
      "Cloud storage & IAM misconfigurations",
      "Over-privileged service accounts",
      "Shadow cloud deployments",
    ],
    features: ["Least-Privilege IAM", "Automated Cloud Audits", "End-to-End Encryption"],
    benefits: ["90% less cloud data exposure", "Audit-ready cloud posture", "Unified multi-cloud control"],
    caseStudy:
      "A high-growth SaaS startup reduced cloud configuration drift and potential data leakage by 90%.",
  },
  {
    id: "data-protection-privacy",
    tag: "ENCRYPTION & DLP",
    title: "Data Protection & Privacy",
    image: "/images/bento-defense.jpg",
    shortDesc: "GDPR, HIPAA & ISO-aligned encryption, DLP monitoring, and access governance.",
    description:
      "Protect sensitive customer, financial, and healthcare records with enterprise encryption, Data Loss Prevention (DLP), and privacy-by-design controls.",
    metrics: [
      { value: "100%", label: "HIPAA / GDPR readiness" },
      { value: "AES-256", label: "Encryption standard" },
      { value: "0", label: "Unencrypted leaks" },
    ],
    architecture: [
      { step: "01", title: "Data Discovery & Classification", detail: "Locate PII, PHI, and payment records across databases, buckets, and SaaS apps." },
      { step: "02", title: "DLP Policy Enforcement", detail: "Prevent unauthorized downloads, clipboard exfiltration, and external sharing." },
      { step: "03", title: "Key Management & Masking", detail: "Implement customer-managed encryption keys, tokenization, and field-level masking." },
      { step: "04", title: "Privacy Audit Trail", detail: "Maintain immutable access logs aligned with GDPR, DPDP Act, and HIPAA." },
    ],
    deliverables: ["Data Flow & PII Inventory Map", "DLP & Encryption Control Suite", "Privacy Compliance Attestation"],
    faqs: [
      { q: "Does this align with India's DPDP Act and GDPR?", a: "Yes, our controls map cleanly to DPDP, GDPR, HIPAA, and ISO 27701." },
    ],
    challenges: ["Sensitive data exfiltration risks", "Complex cross-border privacy mandates"],
    features: ["DLP Policy Enforcement", "Key Management & Encryption", "Granular Access Control"],
    benefits: ["Customer data integrity", "Regulatory readiness", "Zero unencrypted leaks"],
    caseStudy:
      "A multi-location healthcare group achieved 100% HIPAA data-protection compliance.",
  },
  {
    id: "endpoint-application-security",
    tag: "EDR & APP SHIELD",
    title: "Endpoint & App Security",
    image: "/images/service-vapt.jpg",
    shortDesc: "Shield devices, APIs, and web apps from malware, ransomware, and exploits.",
    description:
      "Protect every laptop, server, API, and web application against zero-day exploits, ransomware, and automated bot abuse.",
    metrics: [
      { value: "25k+", label: "Payloads blocked" },
      { value: "EDR", label: "Real-time fleet shield" },
      { value: "WAF", label: "API & app protection" },
    ],
    architecture: [
      { step: "01", title: "Fleet & App Inventory", detail: "Enroll laptops, production servers, and public APIs into unified visibility." },
      { step: "02", title: "EDR & Anti-Ransomware Rollout", detail: "Deploy behavioral process monitoring to stop unknown binaries and scripts." },
      { step: "03", title: "WAF & API Rate Hardening", detail: "Protect web routes from bots, credential stuffing, and OWASP injection attempts." },
      { step: "04", title: "Automated Patch Compliance", detail: "Track OS and dependency CVEs with zero-touch patch SLAs." },
    ],
    deliverables: ["EDR Fleet Policy Baseline", "WAF & API Protection Rules", "Vulnerability & Patch SLA Tracker"],
    faqs: [
      { q: "Does EDR slow down developer laptops?", a: "No, modern lightweight behavioral agents consume minimal CPU while blocking threats offline and online." },
    ],
    challenges: ["Ransomware payloads", "Unpatched dependencies & endpoints", "API abuse"],
    features: ["Endpoint Detection & Response (EDR)", "Web & API App Shielding", "Automated Patching"],
    benefits: ["Zero ransomware impact", "Hardened production apps", "Continuous fleet hygiene"],
    caseStudy:
      "A logistics enterprise automatically blocked over 25,000 malicious payload attempts across distributed endpoints.",
  },
  {
    id: "identity-access-management",
    tag: "IDENTITY GOVERNANCE",
    title: "Identity & Access Management (IAM)",
    image: "/images/bento-defense.jpg",
    shortDesc: "MFA, SSO, PAM, and complete identity governance for frictionless zero-trust login.",
    description:
      "Unify authentication across employees and cloud apps with Multi-Factor Authentication (MFA), Single Sign-On (SSO), and Privileged Access Management (PAM).",
    metrics: [
      { value: "98%", label: "Fewer login breaches" },
      { value: "SSO", label: "Unified access" },
      { value: "JIT", label: "Zero standing admin" },
    ],
    architecture: [
      { step: "01", title: "Identity Sprawl Audit", detail: "Identify shadow SaaS accounts, shared admin logins, and weak auth policies." },
      { step: "02", title: "Enterprise SSO & Phishing-Resistant MFA", detail: "Enforce SAML/OIDC SSO with FIDO2/hardware keys across core tools." },
      { step: "03", title: "Privileged Access (PAM)", detail: "Replace permanent root access with time-bound, audited elevation." },
      { step: "04", title: "Automated Lifecycle Sync", detail: "Instant one-click provisioning and revocation tied to HR onboarding/offboarding." },
    ],
    deliverables: ["SSO & Adaptive MFA Architecture", "PAM Break-Glass Playbook", "Automated Joiner-Mover-Leaver Flows"],
    faqs: [
      { q: "Which identity providers do you support?", a: "Okta, Microsoft Entra ID, Google Workspace, Keycloak, and Clerk/Auth0." },
    ],
    challenges: ["Credential stuffing & password reuse", "Unmonitored admin privileges"],
    features: ["Hardware & App MFA", "Enterprise SSO", "Just-in-Time Privileged Access"],
    benefits: ["98% fewer unauthorized access events", "Centralized offboarding", "Zero shared admin passwords"],
    caseStudy:
      "A financial client cut unauthorized login attempts by 98% within weeks of deploying SSO and adaptive MFA.",
  },
  {
    id: "threat-intelligence-analytics",
    tag: "AI THREAT HUNTING",
    title: "Threat Intelligence & Analytics",
    image: "/images/hero-soc.jpg",
    shortDesc: "AI-powered behavioral analytics for early detection and active threat hunting.",
    description:
      "Transform raw security logs into actionable defense using behavioral analytics, IOC feeds, and proactive threat hunting.",
    metrics: [
      { value: "93%", label: "Faster detection" },
      { value: "IOC", label: "Live threat feeds" },
      { value: "24/7", label: "Proactive hunting" },
    ],
    architecture: [
      { step: "01", title: "Indicator & Dark-Web Ingestion", detail: "Correlate live IOC feeds, leaked credential alerts, and brand impersonation signals." },
      { step: "02", title: "UEBA Behavioral Baselines", detail: "Detect impossible travel, unusual data egress, and privilege anomalies." },
      { step: "03", title: "Hypothesis-Driven Hunting", detail: "Senior analysts proactively hunt stealthy persistence before alerts trigger." },
      { step: "04", title: "Automated Rule Feedback", detail: "Convert confirmed threat patterns into permanent edge and SIEM blocks." },
    ],
    deliverables: ["Custom Threat Intel & IOC Feeds", "Behavioral Anomaly Dashboards", "Bi-Weekly Threat Hunt Briefings"],
    faqs: [
      { q: "How is threat intelligence different from standard antivirus?", a: "It tracks external attacker infrastructure, leaked credentials, and behavioral anomalies before malware ever lands." },
    ],
    challenges: ["Stealthy persistent threats", "Delayed breach discovery"],
    features: ["Proactive Threat Hunting", "AI Behavioral Analytics", "Real-Time IOC Feeds"],
    benefits: ["93% faster anomaly detection", "Predictive defense posture"],
    caseStudy:
      "An e-commerce platform improved early threat detection accuracy by 93% ahead of peak seasonal traffic.",
  },
  {
    id: "compliance-risk-management",
    tag: "AUTOMATED GRC",
    title: "Compliance & Risk Management",
    image: "/images/blog-zerotrust.jpg",
    shortDesc: "Automated GRC workflows, risk scoring, and audit-ready compliance reporting.",
    description:
      "Streamline Governance, Risk, and Compliance (GRC) with automated control checks, vendor risk scoring, and board-ready dashboards.",
    metrics: [
      { value: "60%", label: "Faster audit cycles" },
      { value: "GRC", label: "Automated evidence" },
      { value: "100%", label: "Control mapping" },
    ],
    architecture: [
      { step: "01", title: "Framework Mapping", detail: "Cross-map controls once across ISO 27001, SOC 2, HIPAA, GDPR, and PCI DSS." },
      { step: "02", title: "Automated Evidence Collection", detail: "Pull continuous posture checks from cloud, GitHub, and MDM systems." },
      { step: "03", title: "Vendor & Risk Register", detail: "Score third-party SaaS vendors and track remediation SLAs centrally." },
      { step: "04", title: "Board & Auditor Portals", detail: "Share live compliance readiness reports with enterprise buyers and auditors." },
    ],
    deliverables: ["Unified Multi-Framework Control Matrix", "Automated Evidence Pipeline", "Executive Risk & Vendor Register"],
    faqs: [
      { q: "Can we manage multiple frameworks without duplicating work?", a: "Yes. Control mapping lets one verified security control satisfy overlapping requirements across ISO, SOC 2, and GDPR." },
    ],
    challenges: ["Manual spreadsheet audits", "Evolving global regulations"],
    features: ["Automated Audit Evidence", "Live Risk Scoring Dashboard", "Framework Mapping"],
    benefits: ["60% faster audit cycles", "Clear executive risk visibility"],
    caseStudy:
      "A fast-scaling fintech cut SOC 2 and ISO audit preparation time by 60%.",
  },
  {
    id: "business-continuity-incident-response",
    tag: "RAPID RECOVERY & DR",
    title: "Business Continuity & DR",
    image: "/images/service-incident.jpg",
    shortDesc: "Resilient disaster recovery playbooks, immutable backups, and rapid failover.",
    description:
      "Prepare, test, and recover critical systems with immutable backups, automated Disaster Recovery (DR) drills, and tested IR playbooks.",
    metrics: [
      { value: "<4h", label: "Recovery target (RTO)" },
      { value: "3-2-1", label: "Immutable backup rule" },
      { value: "100%", label: "Tested DR drills" },
    ],
    architecture: [
      { step: "01", title: "Business Impact Analysis", detail: "Define RTO and RPO targets for core databases, apps, and identity systems." },
      { step: "02", title: "Immutable Backup Architecture", detail: "Configure air-gapped, tamper-proof backups immune to ransomware encryption." },
      { step: "03", title: "Automated Failover & Playbooks", detail: "Build step-by-step recovery scripts and cross-region failover routes." },
      { step: "04", title: "Live Tabletop & DR Drills", detail: "Test real restoration speed quarterly so teams execute cleanly under pressure." },
    ],
    deliverables: ["RTO/RPO Resilience Blueprint", "Immutable Backup Configuration", "Quarterly DR Drill Verification Report"],
    faqs: [
      { q: "Why aren't standard cloud snapshots enough?", a: "If attackers compromise cloud admin keys, standard snapshots can be deleted—immutable cross-account backups prevent tampering." },
    ],
    challenges: ["Extended operational downtime", "Untested backup recovery"],
    features: ["Tested IR Playbooks", "DR Simulation Drills", "Immutable Recovery Architecture"],
    benefits: ["Sub-4-hour recovery targets", "Protected revenue continuity"],
    caseStudy:
      "A manufacturing firm validated and restored critical operations within 4 hours during a simulated outage drill.",
  },
  {
    id: "security-awareness-training",
    tag: "HUMAN FIREWALL",
    title: "Security Awareness & Training",
    image: "/images/service-vapt.jpg",
    shortDesc: "Continuous phishing simulations and interactive cyber hygiene programs.",
    description:
      "Turn employees into an active line of defense with gamified simulations, micro-learning modules, and executive cyber briefings.",
    metrics: [
      { value: "85%", label: "Fewer phishing clicks" },
      { value: "4x", label: "Quarterly drill cadence" },
      { value: "100%", label: "Audit-ready logs" },
    ],
    architecture: [
      { step: "01", title: "Baseline Phishing Assessment", detail: "Launch safe, realistic email and SMS simulations to benchmark human risk." },
      { step: "02", title: "Department Micro-Training", detail: "Deliver bite-sized interactive lessons tailored to finance, HR, and engineering." },
      { step: "03", title: "Executive BEC Briefings", detail: "Coach leadership against deepfake voice, invoice fraud, and spear-phishing." },
      { step: "04", title: "Continuous Scorecards", detail: "Track improvement over time and export compliance training certificates." },
    ],
    deliverables: ["Quarterly Phishing Risk Benchmarks", "Role-Specific Training Modules", "Compliance Completion Records"],
    faqs: [
      { q: "How much time does training take per employee?", a: "Modules are designed as concise 10-minute interactive sprints to maximize retention without disrupting workdays." },
    ],
    challenges: ["Phishing & BEC attacks targeting staff"],
    features: ["Phishing Simulations", "Interactive Security Quizzes", "Risk Reporting"],
    benefits: ["85% fewer risky clicks", "Measurable human-risk reduction"],
    caseStudy:
      "Enterprise staff reduced successful phishing click rates by 85% across four quarterly campaigns.",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "finance",
    tag: "PCI DSS · RBI · FINTECH",
    title: "Finance & Banking",
    image: "/images/service-vapt.jpg",
    shortDesc: "Securing digital transactions, fintech APIs, and PCI DSS / RBI compliance.",
    overview:
      "SecureNode provides end-to-end protection for financial institutions and fintechs, ensuring the integrity and confidentiality of digital transactions and customer assets.",
    challenges: [
      "Online payment fraud and targeted phishing campaigns",
      "Data breaches targeting sensitive financial records",
      "Strict compliance with PCI DSS and RBI cybersecurity guidelines",
    ],
    approach: [
      "Multi-layered fraud & API anomaly detection",
      "AI-driven transaction & session monitoring",
      "End-to-end encryption and strong identity verification",
    ],
    benefits: [
      "Reduced fraud exposure and chargebacks",
      "Continuous monitoring of core digital assets",
      "Verified regulatory compliance and customer trust",
    ],
    caseStudy:
      "A financial institution reduced fraud incidents by 82% after implementing SecureNode's transaction security and penetration-testing framework.",
    metric: "82% fraud reduction",
  },
  {
    id: "healthcare",
    tag: "HIPAA · CLINICAL IOT",
    title: "Healthcare",
    image: "/images/bento-defense.jpg",
    shortDesc: "HIPAA-ready security for hospital networks, EHRs, and connected devices.",
    overview:
      "SecureNode empowers healthcare organizations with HIPAA-aligned security frameworks, protecting patient data privacy and clinical uptime.",
    challenges: [
      "Ransomware targeting hospital operations",
      "HIPAA and sensitive patient privacy mandates",
      "Vulnerable connected IoT medical devices",
    ],
    approach: [
      "Zero-Trust network segmentation",
      "Encrypted patient record (EHR) management",
      "24/7 monitoring of clinical endpoints and medical IoT",
    ],
    benefits: [
      "Protected patient health records",
      "Assurance across healthcare privacy audits",
      "Uninterrupted clinical system availability",
    ],
    caseStudy:
      "A multi-hospital network improved patient data protection posture by 90% with SecureNode encryption and 24/7 monitoring.",
    metric: "90% stronger protection",
  },
  {
    id: "education",
    tag: "CAMPUS · LMS DEFENSE",
    title: "Education",
    image: "/images/blog-zerotrust.jpg",
    shortDesc: "Defending universities, student data, and cloud LMS platforms.",
    overview:
      "SecureNode helps universities and ed-tech platforms defend student and faculty data while keeping digital learning fast and uninterrupted.",
    challenges: [
      "Unauthorized leaks of student and exam records",
      "Phishing campaigns targeting students and faculty",
      "Unsecured endpoints across hybrid campuses",
    ],
    approach: [
      "Centralized identity & data encryption systems",
      "Hardened Learning Management Systems (LMS)",
      "Campus-wide cybersecurity awareness training",
    ],
    benefits: [
      "Safe, uninterrupted online learning",
      "Protected academic & personal records",
      "Higher cyber awareness across staff and students",
    ],
    caseStudy:
      "A university network prevented 12 major phishing campaigns through SecureNode awareness drills and LMS hardening.",
    metric: "12+ phishing attacks blocked",
  },
  {
    id: "government",
    tag: "CRITICAL INFRASTRUCTURE",
    title: "Government",
    image: "/images/hero-soc.jpg",
    shortDesc: "Critical infrastructure defense, citizen record protection, and real-time SOC.",
    overview:
      "SecureNode safeguards public-sector infrastructure, confidential citizen records, and digital governance portals with resilient security engineering.",
    challenges: [
      "Persistent advanced cyber threats on public portals",
      "Protection of confidential citizen data",
      "Hardening legacy infrastructure against modern exploits",
    ],
    approach: [
      "Critical Infrastructure Protection (CIP) controls",
      "AI-assisted threat intelligence & SOC monitoring",
      "Strict network segmentation and sovereign encryption",
    ],
    benefits: [
      "Stronger public-sector cyber resilience",
      "Real-time threat detection and rapid response",
      "Alignment with national and ISO standards",
    ],
    caseStudy:
      "A public-sector digital agency improved its verified security posture by 75% using SecureNode real-time threat intelligence.",
    metric: "75% posture uplift",
  },
  {
    id: "ecommerce",
    tag: "CHECKOUT · BOT SHIELD",
    title: "E-Commerce",
    image: "/images/service-cloud.jpg",
    shortDesc: "Safeguarding checkouts, payment gateways, and 99.9% storefront uptime.",
    overview:
      "SecureNode protects online retailers from payment skimming, bot abuse, DDoS outages, and account takeovers while preserving checkout speed.",
    challenges: [
      "Payment gateway fraud & checkout skimming",
      "Customer account takeovers & credential stuffing",
      "Bot scraping, cart manipulation & DDoS downtime",
    ],
    approach: [
      "End-to-end checkout & payment hardening",
      "Bot & DDoS mitigation at the edge",
      "Continuous web & API vulnerability scanning",
    ],
    benefits: [
      "Safer checkout experiences and higher conversion",
      "99.9% uptime during peak flash sales",
      "Protected shopper trust and PCI readiness",
    ],
    caseStudy:
      "An online retail brand maintained 99.9% uptime through peak sale traffic while blocking automated checkout bots.",
    metric: "99.9% peak uptime",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "agentic-ai-security-guardrails",
    category: "AI SECURITY",
    title: "Securing Agentic AI Workflows & MCP Tool Pipelines",
    image: "/images/hero-soc.jpg",
    excerpt:
      "How to isolate tool-calling AI agents with least-privilege OAuth scopes, sandboxing, and prompt-injection defenses.",
    author: "Rohit Sharma",
    date: "08 Dec, 2026",
    readTime: "6 min read",
    keyTakeaways: [
      "Treat untrusted web/email inputs as hostile data, never executable instructions.",
      "Scope every MCP and API tool token to single-tenant, short-lived permissions.",
      "Log every autonomous tool invocation with immutable audit trails.",
    ],
    paragraphs: [
      "Enterprise AI has moved rapidly from passive chat assistants to autonomous agents that query databases, execute shell commands, open pull requests, and trigger financial workflows via Model Context Protocol (MCP) servers.",
      "That shift expands the attack surface dramatically. A single indirect prompt injection hidden inside a PDF, support ticket, or third-party webpage can hijack an over-privileged agent into exfiltrating environment secrets or calling internal admin APIs.",
      "At SecureNode, we harden agentic stacks using deterministic security boundaries outside the model prompt: strict allowlisted network egress, ephemeral sandbox containers for tool execution, human-in-the-loop confirmation gates for destructive writes, and scoped OAuth tokens instead of shared service-role keys.",
      "Before shipping any AI workflow into production, run red-team prompt-injection exercises alongside standard API penetration testing to verify that policy enforcement holds even when the model is manipulated.",
    ],
  },
  {
    id: "post-quantum-cryptography-readiness",
    category: "CRYPTOGRAPHY",
    title: "Post-Quantum Readiness: Migrating TLS & Keys Early",
    image: "/images/bento-defense.jpg",
    excerpt:
      "Why 'harvest now, decrypt later' threats make cryptographic agility an urgent 2026 engineering priority.",
    author: "Sneha Verma",
    date: "29 Nov, 2026",
    readTime: "7 min read",
    keyTakeaways: [
      "Inventory every RSA/ECC certificate, JWT signer, and long-lived encrypted archive.",
      "Adopt hybrid ML-KEM key exchange at edge load balancers where supported.",
      "Design key-rotation automation so algorithm swaps don't break legacy clients.",
    ],
    paragraphs: [
      "Even before fault-tolerant quantum computers break classical RSA-2048 or elliptic-curve cryptography at scale, nation-state and persistent threat actors actively capture encrypted traffic today with the goal of decrypting sensitive records years from now.",
      "With NIST standardized post-quantum algorithms (ML-KEM and ML-DSA) rolling into TLS libraries, CDNs, and cloud KMS services, financial, healthcare, and government teams can begin phased hybrid adoption without rewriting application logic.",
      "Start with a Cryptographic Bill of Materials (CBOM): map where long-retention PII, signing keys, and VPN tunnels rely on vulnerable primitives, then automate certificate lifecycle management so cryptographic agility becomes routine.",
    ],
  },
  {
    id: "api-bola-broken-authorization",
    category: "OFFENSIVE VAPT",
    title: "Why BOLA & Broken Authorization Still Top API Breaches",
    image: "/images/service-vapt.jpg",
    excerpt:
      "Automated scanners miss business-logic flaws—here is how manual red teaming uncovers object-level IDORs.",
    author: "Arjun Mehta",
    date: "17 Nov, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Broken Object Level Authorization (BOLA) accounts for the highest-impact API leaks.",
      "Enforce ownership checks inside data-access layers, not only route middleware.",
      "Test GraphQL, REST, and webhook callbacks across multiple authenticated roles.",
    ],
    paragraphs: [
      "Across dozens of web and mobile VAPT engagements this year, the fastest path to sensitive customer records wasn't an exotic zero-day—it was Broken Object Level Authorization (BOLA) on authenticated REST and GraphQL endpoints.",
      "Automated vulnerability scanners rarely catch BOLA because the endpoint returns a clean HTTP 200 JSON response; only a human tester comparing Tenant A's JWT against Tenant B's invoice ID recognizes the cross-tenant leak.",
      "Fix authorization structurally by binding tenant and user predicates directly inside repository/ORM queries and pairing every new endpoint with negative multi-tenant integration tests.",
    ],
  },
  {
    id: "passkeys-fido2-phishing-defense",
    category: "IDENTITY",
    title: "Beyond OTPs: Deploying Passkeys Against AiTM Phishing",
    image: "/images/blog-zerotrust.jpg",
    excerpt:
      "Adversary-in-the-Middle proxy kits bypass SMS and TOTP codes—FIDO2 origin binding stops them cold.",
    author: "Aisha Khan",
    date: "04 Nov, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Reverse-proxy phishing kits steal session cookies alongside 6-digit TOTP codes.",
      "WebAuthn/Passkeys cryptographically bind authentication to the exact domain origin.",
      "Prioritize FIDO2 hardware keys for cloud admins, finance approvers, and CI/CD.",
    ],
    paragraphs: [
      "Traditional MFA using SMS or authenticator-app TOTP codes no longer stops modern phishing. Adversary-in-the-Middle (AiTM) kits sit between the victim and your real SSO login page, forwarding credentials and OTPs in real time to hijack the resulting session cookie.",
      "FIDO2 Passkeys and hardware security keys eliminate this entire attack class because the browser signs a challenge scoped strictly to the legitimate origin domain. A lookalike phishing domain cannot obtain a valid cryptographic signature.",
      "Roll out phishing-resistant MFA first to privileged cloud accounts, production deployers, and finance teams before expanding across the full organization.",
    ],
  },
  {
    id: "kubernetes-runtime-hardening",
    category: "CLOUD SECURITY",
    title: "Kubernetes Runtime Hardening: Stopping Container Escapes",
    image: "/images/service-cloud.jpg",
    excerpt:
      "From non-root pods and eBPF syscall monitoring to tight network policies in multi-tenant clusters.",
    author: "Manav Singh",
    date: "21 Oct, 2026",
    readTime: "6 min read",
    keyTakeaways: [
      "Enforce Pod Security Standards (Restricted) to block privileged containers.",
      "Use read-only root filesystems and drop unnecessary Linux capabilities.",
      "Isolate east-west pod traffic with default-deny NetworkPolicies.",
    ],
    paragraphs: [
      "Passing a static Dockerfile scan in CI is only half the battle. Once workloads run in production Kubernetes clusters, overly broad service-account tokens, writable hostPath mounts, and flat pod-to-pod networking let a single compromised microservice pivot cluster-wide.",
      "Combine admission controllers that reject privileged pods with eBPF-based runtime sensors that alert on unexpected shells, crypto-miners, or sensitive `/proc` reads.",
      "Pair workload hardening with short-lived IAM roles for service accounts (IRSA/Workload Identity) so containers never hold static cloud credentials.",
    ],
  },
  {
    id: "dpdp-act-compliance-blueprint",
    category: "COMPLIANCE",
    title: "India’s DPDP Act & ISO 27001: Practical Controls",
    image: "/images/bento-defense.jpg",
    excerpt:
      "Translating consent notices, data minimization, and breach-reporting mandates into clean engineering specs.",
    author: "Neha Sharma",
    date: "09 Oct, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Map PII lifecycles from collection and consent through deletion SLAs.",
      "Automate encryption, access logging, and vendor sub-processor inventories.",
      "Align DPDP readiness directly with ISO 27001 Annex A controls to avoid double work.",
    ],
    paragraphs: [
      "For Indian SaaS, fintech, and healthcare companies, privacy compliance is now a board-level requirement. Rather than treating India's Digital Personal Data Protection (DPDP) Act and ISO 27001 as separate spreadsheet exercises, engineering teams can satisfy both through unified technical controls.",
      "Implement explicit consent versioning, strict database column classification for personal data, automated retention/erasure jobs, and verified breach-detection telemetry so incident notifications are backed by accurate forensic logs.",
    ],
  },
  {
    id: "supply-chain-npm-ci-defense",
    category: "DEVSECOPS",
    title: "Hardening CI/CD & Dependencies Against Supply-Chain Attacks",
    image: "/images/service-vapt.jpg",
    excerpt:
      "Lockfiles, OIDC keyless deployments, and pinned GitHub Actions prevent compromised packages from shipping.",
    author: "Rohit Verma",
    date: "24 Sep, 2026",
    readTime: "6 min read",
    keyTakeaways: [
      "Pin third-party GitHub Actions to full commit SHAs rather than mutable version tags.",
      "Replace long-lived cloud deploy secrets with short-lived OIDC federation.",
      "Audit install scripts (`postinstall`) and enforce strict lockfile integrity in CI.",
    ],
    paragraphs: [
      "Attackers increasingly target build pipelines rather than production firewalls because CI runners hold cloud deploy credentials, signing keys, and direct access to customer releases.",
      "Simple hygiene eliminates most supply-chain risk: run `npm ci --ignore-scripts` where feasible, pin workflow actions to verified commit SHAs, enforce branch protection with signed commits, and replace static AWS/GCP secrets with OIDC federation scoped per branch.",
    ],
  },
  {
    id: "ransomware-microsegmentation",
    category: "INCIDENT RESPONSE",
    title: "Containing Ransomware Under 30 Minutes with Segmentation",
    image: "/images/service-incident.jpg",
    excerpt:
      "Why flat corporate networks turn one clicked invoice into total downtime—and how Zero-Trust containment works.",
    author: "Aisha Khan",
    date: "11 Sep, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Block workstation-to-workstation SMB/RDP lateral movement by default.",
      "Maintain immutable, cross-account backups that compromised admin keys cannot delete.",
      "Pre-stage automated EDR host-isolation playbooks before an incident hits.",
    ],
    paragraphs: [
      "In modern ransomware attacks, encryption is the final noisy step—lateral propagation and backup destruction happen quietly first. When endpoints, file servers, and domain controllers share a flat network, malware spreads across hundreds of hosts in minutes.",
      "Micro-segmentation plus automated EDR isolation shrinks the blast radius to a single workstation, giving incident responders time to contain the host, revoke active tokens, and restore operations cleanly without paying a ransom.",
    ],
  },
  {
    id: "llm-prompt-injection-dlp",
    category: "AI SECURITY",
    title: "Preventing Prompt Injection & Data Leakage in Enterprise AI",
    image: "/images/hero-soc.jpg",
    excerpt:
      "Designing RAG pipelines with document-level ACLs, output validation, and PII redaction layers.",
    author: "Saanvi Gupta",
    date: "28 Aug, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Enforce user-level authorization inside vector retrieval before chunks reach the LLM.",
      "Redact sensitive PII/secrets prior to third-party inference calls.",
      "Validate structured model outputs strictly before rendering or database writes.",
    ],
    paragraphs: [
      "When teams build internal Retrieval-Augmented Generation (RAG) assistants over HR docs, contracts, and engineering wikis, forgetting document-level access control turns the chatbot into an instant privilege-escalation engine.",
      "Every retrieval query must carry the caller's verified identity permissions, filter vector chunks at query time, and sanitize model responses so neither internal secrets nor injected HTML/script payloads reach end users.",
    ],
  },
  {
    id: "zero-trust",
    category: "ARCHITECTURE",
    title: "Building a Zero-Trust Environment for Hybrid Teams",
    image: "/images/blog-zerotrust.jpg",
    excerpt:
      "Why perimeter-only firewalls fail distributed engineering teams, and how Zero-Trust stops lateral movement.",
    author: "Sneha Verma",
    date: "14 Aug, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Verify device posture alongside user identity before granting internal app access.",
      "Replace legacy split-tunnel VPNs with identity-aware ZTNA proxies.",
      "Continuously re-evaluate session risk instead of trusting a login for 30 days.",
    ],
    paragraphs: [
      "Traditional castle-and-moat security assumed everything inside the corporate network could be trusted. In an era of multi-cloud apps, remote engineering teams, and third-party APIs, that perimeter no longer exists.",
      "Zero-Trust replaces implicit network trust with continuous verification: every user, device, and microservice must authenticate, authorize, and prove healthy posture before accessing any resource.",
      "At SecureNode, we implement Zero-Trust pragmatically in phases—starting with MFA and SSO, followed by least-privilege IAM, micro-segmentation, and continuous telemetry across endpoints and cloud workloads.",
    ],
  },
  {
    id: "cloud-iam-drift-detection",
    category: "CLOUD SECURITY",
    title: "Catching AWS, Azure & GCP IAM Drift Before Exploitation",
    image: "/images/service-cloud.jpg",
    excerpt:
      "Manual console hotfixes silently break Terraform state and expose wildcard privileges—here is how to detect them.",
    author: "Arjun Mehta",
    date: "27 Jul, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Alert immediately on console-created IAM users, access keys, and public security groups.",
      "Audit unused permissions quarterly to enforce least privilege.",
      "Require break-glass justification for temporary production elevation.",
    ],
    paragraphs: [
      "Even teams with pristine Terraform repositories suffer from 'ClickOps' drift during late-night production debugging: an engineer temporarily attaches `AdministratorAccess` or opens port `0.0.0.0/0` in the console and forgets to revert it.",
      "Continuous Cloud Security Posture Management (CSPM) paired with real-time CloudTrail/Activity Log alerts catches unauthorized IAM and firewall mutations within seconds—keeping production tightly aligned with reviewed infrastructure code.",
    ],
  },
  {
    id: "ai-in-cybersecurity",
    category: "SOC OPERATIONS",
    title: "AI in the SOC: Cutting Alert Fatigue Without Missing Threats",
    image: "/images/hero-soc.jpg",
    excerpt:
      "How behavioral correlation turns 10,000 noisy daily logs into high-confidence analyst escalations.",
    author: "Rohit Sharma",
    date: "08 Jul, 2026",
    readTime: "6 min read",
    keyTakeaways: [
      "Group related alerts by entity and timeline instead of triaging isolated events.",
      "Automate repetitive enrichment (IP reputation, asset owner, recent deploys).",
      "Keep human analysts focused on attack-chain validation and containment.",
    ],
    paragraphs: [
      "Security teams rarely miss breaches because they lacked logs—they miss them because genuine attacker signals are buried under thousands of unactionable alerts.",
      "Modern SOC engineering uses entity-level correlation and automated enrichment to collapse noisy alert storms into clear attack timelines, empowering analysts to investigate and contain real threats in minutes.",
    ],
  },
  {
    id: "nextjs-csp-edge-hardening",
    category: "WEB SECURITY",
    title: "Hardening Next.js & Edge Web Apps with Strict CSP & HSTS",
    image: "/images/blog-zerotrust.jpg",
    excerpt:
      "Nonce-based Content Security Policies, SSRF protection on server actions, and clean header hygiene.",
    author: "Saanvi Gupta",
    date: "19 Jun, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Ship strict `Content-Security-Policy`, `HSTS`, and `X-Frame-Options` headers by default.",
      "Validate every URL fetched server-side to prevent internal metadata SSRF.",
      "Audit client-bundled environment variables to ensure zero server secrets leak.",
    ],
    paragraphs: [
      "High-performing React and Next.js applications blur the boundary between frontend UI and server APIs. Misconfigured server actions, unvalidated redirect targets, or missing CSP directives can turn a minor XSS bug into full session theft.",
      "SecureNode pairs crisp frontend architecture with strict security headers, server-side input validation, and automated bundle audits so speed and security reinforce one another.",
    ],
  },
  {
    id: "cyber-threats-2025",
    category: "ADVISORY",
    title: "Top 5 Attack Vectors Targeting Fintech & SaaS Platforms",
    image: "/images/service-incident.jpg",
    excerpt:
      "From webhook spoofing and race-condition payment bugs to OAuth token leaks—what our red team finds most.",
    author: "Neha Sharma",
    date: "02 Jun, 2026",
    readTime: "5 min read",
    keyTakeaways: [
      "Verify cryptographic webhook signatures and idempotency keys on every payment callback.",
      "Test concurrent race conditions on wallet, coupon, and transfer endpoints.",
      "Rotate exposed tokens immediately via automated secret scanning.",
    ],
    paragraphs: [
      "Fintech and SaaS platforms face specialized business-logic threats beyond basic OWASP injection checks. Concurrent race conditions on balance transfers, unverified payment webhook callbacks, and leaked OAuth refresh tokens consistently appear in real-world breach postmortems.",
      "Pairing threat-model-driven penetration testing with idempotent backend transactions closes these high-impact gaps before launch.",
    ],
  },
  {
    id: "how-security-impacts-growth",
    category: "STRATEGY",
    title: "How Verified VAPT & SOC 2 Accelerate Enterprise Deals",
    image: "/images/service-vapt.jpg",
    excerpt:
      "Security isn’t a cost center—clean audit attestation removes procurement friction and wins enterprise trust.",
    author: "Manav Singh",
    date: "15 May, 2026",
    readTime: "4 min read",
    keyTakeaways: [
      "Enterprise procurement stalls for months when vendor security questionnaires fail.",
      "An up-to-date VAPT certificate plus ISO 27001/SOC 2 roadmap builds instant credibility.",
      "Shift-left security cuts emergency hotfix costs later in product growth.",
    ],
    paragraphs: [
      "Enterprise buyers in banking, healthcare, and regulated commerce scrutinize vendor security posture before signing contracts. Passing their security review on the first pass—backed by an independent VAPT attestation letter and clear remediation history—shortens sales cycles dramatically.",
      "Investing early in proactive security engineering turns compliance from a late-stage blocker into a measurable competitive advantage.",
    ],
  },
];

export const CAREERS: CareerRole[] = [
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    location: "Ghaziabad / Hybrid",
    type: "Full-Time",
    description:
      "Monitor, detect, and analyze cybersecurity incidents across enterprise client environments.",
    responsibilities: [
      "Monitor SIEM alerts and correlate security telemetry",
      "Investigate suspicious network and endpoint activity",
      "Prepare clear, actionable incident & remediation reports",
      "Collaborate directly with SOC engineering teams",
    ],
    requirements: [
      "Hands-on understanding of SIEM tools and log analysis",
      "Solid TCP/IP, DNS, HTTP, and networking fundamentals",
      "Foundational knowledge of malware triage and OWASP Top 10",
    ],
  },
  {
    id: "soc-engineer",
    title: "SOC Engineer",
    location: "Ghaziabad / Remote",
    type: "Full-Time",
    description:
      "Build, tune, and scale Security Operations Center pipelines and automated threat response.",
    responsibilities: [
      "Configure and tune SIEM, SOAR, and EDR detections",
      "Lead real-time threat monitoring and escalation workflows",
      "Conduct forensic investigations and root-cause analysis",
    ],
    requirements: [
      "Practical experience with SOC workflows and playbooks",
      "Knowledge of IDS/IPS, firewall telemetry, and cloud logs",
      "Strong packet inspection and scripting ability",
    ],
  },
  {
    id: "security-research-intern",
    title: "Security Research Intern",
    location: "Ghaziabad / Hybrid",
    type: "Internship",
    description:
      "Assist our offensive security team in vulnerability research, VAPT, and security tooling.",
    responsibilities: [
      "Analyze web, API, and cloud vulnerabilities in lab setups",
      "Support penetration testing and VAPT report documentation",
      "Research emerging CVEs and threat actor techniques",
    ],
    requirements: [
      "Basic scripting skills (Python, Bash, or JavaScript)",
      "Strong curiosity in offensive & defensive cybersecurity",
      "Ability to document findings clearly and learn fast",
    ],
  },
];

export const TESTIMONIALS = [
  {
    text: "SecureNode helped us transform our security posture and digital presence with zero disruption.",
    name: "Ayesha Khan",
    role: "CEO, FinTech Partner",
  },
  {
    text: "Professional, technically sharp, and a very reliable team for VAPT and cloud hardening.",
    name: "Rohit Sharma",
    role: "Founder, SaaS Platform",
  },
  {
    text: "Highly recommend SecureNode for audit quality, clear reporting, and on-time delivery.",
    name: "Sneha Verma",
    role: "Project Head, Enterprise IT",
  },
  {
    text: "Their rapid incident response and engineering rigor exceeded our expectations in every way.",
    name: "Vikas Patil",
    role: "Product Manager",
  },
  {
    text: "Amazing communication, structured compliance guidance, and fast turnaround.",
    name: "Ritu Shah",
    role: "Operations Head",
  },
  {
    text: "Clean engineering, deep security insight, and very professional execution.",
    name: "Aditya Mehta",
    role: "Technology Lead",
  },
];

export const COMPLIANCE_BADGES = [
  "ISO 27001",
  "SOC 2 TYPE II",
  "GDPR READY",
  "HIPAA",
  "PCI DSS",
  "RBI GUIDELINES",
  "OWASP TOP 10",
  "ZERO TRUST",
];

export interface FeaturedProjectItem {
  id: string;
  title: string;
  image: string;
  href: string;
  category: "Offensive" | "Cloud & SOC" | "Compliance";
  size: "largest" | "large" | "medium" | "small";
  tags: string[];
}

export const FEATURED_PROJECTS: FeaturedProjectItem[] = [
  {
    id: "fintech-vapt",
    title: "Enterprise Fintech Red-Team & VAPT (85% Exposure Reduction)",
    image: "/images/service-vapt.jpg",
    href: "/services/penetration-testing",
    category: "Offensive",
    size: "largest",
    tags: ["Penetration Testing", "42 Vulnerabilities Fixed", "PCI DSS"],
  },
  {
    id: "zero-trust-cloud",
    title: "SaaS Multi-Cloud Zero-Trust Mesh (90% Leak Reduction)",
    image: "/images/service-cloud.jpg",
    href: "/services/cloud-security",
    category: "Cloud & SOC",
    size: "medium",
    tags: ["Cloud Security", "AWS / Azure / GCP", "IAM Control"],
  },
  {
    id: "managed-soc-24x7",
    title: "24/7 Autonomous SIEM & SOC (87% Fewer Threats)",
    image: "/images/hero-soc.jpg",
    href: "/solutions/managed-security-services",
    category: "Cloud & SOC",
    size: "large",
    tags: ["Managed SOC", "SIEM Integration", "Threat Hunting"],
  },
  {
    id: "rapid-ir-vault",
    title: "30-Minute Ransomware Containment & Recovery",
    image: "/images/service-incident.jpg",
    href: "/services/incident-response",
    category: "Offensive",
    size: "small",
    tags: ["Incident Response", "4-Hour Recovery"],
  },
  {
    id: "healthcare-hipaa",
    title: "Healthcare HIPAA & ISO 27001 Readiness (100% Compliant)",
    image: "/images/bento-defense.jpg",
    href: "/industries/healthcare",
    category: "Compliance",
    size: "large",
    tags: ["ISO 27001", "HIPAA", "24/7 IoT Defense"],
  },
  {
    id: "network-9999-uptime",
    title: "Enterprise Network Defense & 99.99% Uptime",
    image: "/images/blog-zerotrust.jpg",
    href: "/solutions/network-security-solutions",
    category: "Compliance",
    size: "medium",
    tags: ["Zero Trust", "25,000+ Malware Blocked", "DDoS Shield"],
  },
];
