import type { Project } from "../types";

export const projectList: Project[] = [
  {
    id: 1,
    title: "Mckesson Healthcare Platform",
    company: "StartApps System",
    description:
      "Frontend for a healthcare ordering system, built with feature flags and configurable business workflows so new capabilities could ship to production without downtime.",
    highlights: [
      "Optimized API request handling via custom React hooks and caching strategies, achieving 30–40% faster response times.",
      "Improved long-term maintainability through a reusable component library shared across modules.",
    ],
    techStack: ["React.js", "Redux Toolkit", "Micro Frontends", "Nx Monorepo"],
  },
  {
    id: 2,
    title: "HireCoders.ai",
    company: "Java R&D",
    description:
      "A freelancer hiring marketplace supporting fixed-price and hourly engagements — job posting, proposals, contracts, and real-time chat between clients and talent.",
    highlights: [
      "Built the end-to-end marketplace UI: job posting, proposals, contracts, and real-time chat.",
      "Integrated Stripe for secure international payment processing.",
    ],
    techStack: ["React.js", "TypeScript", "Stripe", "REST APIs"],
  },
  {
    id: 3,
    title: "Dealer Reconciliation Unit",
    company: "Quiktrak Inc. (via WalkingTree Technology)",
    description:
      "Enterprise auction platform for automotive dealer networks, handling vehicle inspection and identity verification at scale.",
    highlights: [
      "Delivered a VIN-based vehicle inspection workflow and auction module used across dealer networks.",
      "Built modules for identity verification and asset condition reporting.",
    ],
    techStack: ["React.js", "JavaScript (ES6+)", "REST APIs"],
  },
  {
    id: 4,
    title: "Customer Feedback Session (CFS)",
    company: "Austria Client (via WalkingTree Technology)",
    description:
      "Internal admin tooling for coordinating employee task assignment and structured customer-feedback collection.",
    highlights: [
      "Developed admin dashboards for task assignment, employee tracking, and feedback management.",
    ],
    techStack: ["React.js", "JavaScript", "Redux"],
  },
];
