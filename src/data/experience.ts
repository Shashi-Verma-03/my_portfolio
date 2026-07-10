import type { ExperienceEntry } from "../types";

export const experienceList: ExperienceEntry[] = [
  {
    id: 1,
    role: "MERN Stack Developer",
    company: "StartApps System Pvt Ltd",
    location: "Indore, M.P.",
    start: "Sep 2024",
    end: "Dec 2025",
    current: false,
    points: [
      "Modernized legacy frontend modules, improving performance and reducing response time by 30%.",
      "Analyzed system metrics using Grafana and resolved bottlenecks to enhance production stability.",
      "Implemented Micro Frontend architecture within an Nx Monorepo ecosystem, decreasing duplicate code by 25%.",
    ],
  },
  {
    id: 2,
    role: "Software Engineer",
    company: "Java R&D Pvt. Ltd.",
    location: "Bhopal, M.P.",
    start: "Oct 2023",
    end: "Aug 2024",
    current: false,
    points: [
      "Built a freelancer marketplace platform with job posting and milestone tracking, reducing project management effort by 40%.",
      "Enhanced rendering efficiency and state management, resulting in a measurably smoother user experience.",
      "Integrated third-party services and optimized frontend workflows for production readiness.",
    ],
  },
  {
    id: 3,
    role: "Associate Software Engineer",
    company: "WalkingTree Technology",
    location: "Agra, U.P.",
    start: "Jan 2021",
    end: "Jan 2023",
    current: false,
    points: [
      "Developed reusable frontend modules adopted across multiple projects, reducing development effort by 30%.",
      "Improved code quality through peer reviews, reducing production defects by approximately 20%.",
      "Participated in code reviews and Agile sprint planning across cross-functional teams.",
    ],
  },
  {
    id: 4,
    role: "PHP Intern",
    company: "Cliffex Software Solution",
    location: "Noida, U.P.",
    start: "Jun 2020",
    end: "Dec 2020",
    current: false,
    points: [
      "Contributed to 5+ web application features and bug fixes during internship projects.",
    ],
  },
];
