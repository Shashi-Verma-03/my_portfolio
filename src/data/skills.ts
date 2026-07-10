import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3 / SCSS"],
  },
  {
    id: "architecture",
    label: "Architecture",
    items: ["Micro Frontends", "Nx Monorepo", "Component-Driven Development", "Modular UI Design"],
  },
  {
    id: "state",
    label: "State & Forms",
    items: ["Redux Toolkit", "React Hook Form", "Zod Validation"],
  },
  {
    id: "styling",
    label: "Styling",
    items: ["Tailwind CSS", "Material UI (MUI)", "Bootstrap"],
  },
  {
    id: "testing",
    label: "Testing",
    items: ["Jest", "React Testing Library"],
  },
  {
    id: "tooling",
    label: "Tooling & DevOps",
    items: ["Git / GitHub", "Vite", "Postman", "Jira", "CI/CD", "AWS EC2", "Jenkins"],
  },
  {
    id: "collab",
    label: "Collaboration",
    items: ["Agile / Scrum", "Code Reviews", "Cross-functional Delivery"],
  },
];
