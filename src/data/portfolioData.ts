export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  index: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface OpenSourceContribution {
  repo: string;
  activity: string;
  summary: string;
  url: string;
}

export interface QaTopic {
  id: string;
  name: string;
  command: string;
  focus: string;
  status: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    firstName: "GAURANSH",
    fullName: "Gauransh Kumar Verma",
    handle: "gauransh443",
    degree: "B.Tech CSE — Cyber Security Specialization",
    location: "India",
    tagline: "Curious by nature. Building through code.",
    introStatement:
      "Computer Science undergraduate exploring systems, software development, and quality engineering—driven by understanding how code behaves beneath the surface.",
    roles: [
      "Python Developer",
      "Open Source Contributor",
      "QA Automation Learner",
      "Problem Solver",
    ],
    email: "gauransh443@gmail.com",
    githubUrl: "https://github.com/gauransh443",
    linkedinUrl: "https://www.linkedin.com/in/gauransh-kumar-verma-67426543a",
  },

  terminalLines: [
    { type: "cmd", text: "whoami" },
    { type: "out", text: "gauransh — B.Tech CSE (Cyber Security), India" },
    { type: "cmd", text: "cat journey.log" },
    { type: "out", text: "building in C & C++ | learning Python & QA Automation" },
    { type: "cmd", text: "git remote -v" },
    { type: "out", text: "origin  https://github.com/gauransh443 (fetch)" },
    { type: "cmd", text: "pytest --collect-only -q" },
    { type: "out", text: "exploring automated testing, Playwright & API checks..." },
  ] as const,

  skillGroups: [
    {
      index: "01",
      category: "Programming Languages",
      items: [
        { name: "Python", context: "Currently learning" },
        { name: "C", context: "Familiar" },
        { name: "C++", context: "Familiar" },
      ],
    },
    {
      index: "02",
      category: "Tools",
      items: [
        { name: "Git", context: "Version control & branching" },
        { name: "GitHub", context: "Repositories, forks & pull requests" },
      ],
    },
    {
      index: "03",
      category: "Other Knowledge & Interests",
      items: [
        { name: "Data Analysis", context: "Exploring datasets & anomaly patterns" },
        { name: "Software Testing", context: "Verification & edge-case thinking" },
        { name: "QA Automation", context: "Test scripting & validation workflows" },
      ],
    },
  ] as SkillGroup[],

  /* Real repositories from https://github.com/gauransh443 */
  projects: [
    {
      id: "wateranamoly",
      index: "01",
      title: "WaterAnomaly",
      subtitle: "Community Water-Borne Illness & Outbreak Early Warning",
      description:
        "A hackathon prototype designed to monitor simulated water-quality metrics—pH, turbidity, and temperature—and classify overall risk into Level 1, Level 2, or Level 3 detection tiers.",
      highlights: [
        "Authentication & community messaging powered by Supabase.",
        "Integrated Grok API chatbot to explain risk detection levels to users.",
        "Architected with future hardware sensor ingestion in mind.",
      ],
      technologies: ["HTML", "JavaScript", "Python", "Supabase", "Grok API"],
      githubUrl: "https://github.com/gauransh443/wateranamoly",
      liveUrl: "https://wateranamoly-nine.vercel.app/",
    },
    {
      id: "30days-c",
      index: "02",
      title: "30 Days C Programming Challenge",
      subtitle: "Structured Problem Solving & Algorithmic Logic in C",
      description:
        "A progressive collection of C programs solving real-world logic problems—ranging from loop-based expense analytics to 2D sensor risk traversal and auditorium seat allocation.",
      highlights: [
        "GRIDWATCH: Analyses N×N risk matrices across rows, diagonals, and neighbors.",
        "SEATSMART: 2D array reservation engine with group-booking and occupancy reports.",
        "Ticket Scan Auditor: Detects missing and duplicate IDs across scanned logs.",
      ],
      technologies: ["C", "Arrays & Matrices", "Control Flow", "CLI"],
      githubUrl: "https://github.com/gauransh443/30days-c-programming-challenge",
    },
    {
      id: "c-challenges",
      index: "03",
      title: "C Foundations — Challenge 01 & 02",
      subtitle: "Core Systems & Algorithmic Practice",
      description:
        "Focused C programming exercises built to sharpen memory awareness, conditional reasoning, and clean procedural decomposition from first principles.",
      highlights: [
        "Pure C implementations compiled and tested locally.",
        "Emphasis on edge-case validation and deterministic output.",
      ],
      technologies: ["C", "Standard I/O", "Problem Solving"],
      githubUrl: "https://github.com/gauransh443/challenge_02",
    },
  ] as ProjectItem[],

  /* Real open-source forks, pull requests, and issue activity from GitHub */
  openSourceContributions: [
    {
      repo: "crewAIInc/crewAI",
      activity: "Pull Requests & Issues",
      summary:
        "Forked and contributed pull requests and issue discussions to the open-source Python multi-agent orchestration framework.",
      url: "https://github.com/gauransh443/crewAI",
    },
    {
      repo: "ShisatoYano/AutonomousVehicleControlBeginnersGuide",
      activity: "Pull Request & Issue Collaboration",
      summary:
        "Participated in issue threads and submitted a pull request to an open Python autonomous driving simulation textbook.",
      url: "https://github.com/gauransh443/AutonomousVehicleControlBeginnersGuide",
    },
    {
      repo: "Xylos-Labs/good-first-issue",
      activity: "Community Onboarding",
      summary:
        "Engaged in issue discussions and forked the repository while navigating beginner-friendly open-source workflows.",
      url: "https://github.com/gauransh443/good-first-issuexylollabs",
    },
    {
      repo: "atf & saneyaml",
      activity: "Testing & Python Tooling Forks",
      summary:
        "Exploring C/C++/shell test libraries (atf) and safer Python YAML serialization (saneyaml) to deepen testing intuition.",
      url: "https://github.com/gauransh443/atf",
    },
  ] as OpenSourceContribution[],

  /* Section 06 — Topics actively being learned */
  qaLearningTopics: [
    {
      id: "python-testing",
      name: "Python Testing",
      command: "python -m unittest discover",
      focus: "Writing deterministic unit tests, assertions, and isolating edge cases in Python codebases.",
      status: "LEARNING",
    },
    {
      id: "pytest",
      name: "pytest",
      command: "pytest -v --tb=short",
      focus: "Exploring fixtures, parametrized test cases, markers, and clean test structure.",
      status: "LEARNING",
    },
    {
      id: "api-testing",
      name: "API Testing",
      command: "pytest tests/api/ --status-check",
      focus: "Validating HTTP status codes, JSON payload schemas, auth boundaries, and error handling.",
      status: "LEARNING",
    },
    {
      id: "playwright",
      name: "Playwright",
      command: "playwright test --project=chromium",
      focus: "Learning resilient end-to-end browser flows, auto-waiting selectors, and cross-browser checks.",
      status: "EXPLORING",
    },
    {
      id: "frameworks",
      name: "Test Automation Frameworks",
      command: "qa-runner --suite smoke",
      focus: "Understanding Page Object Model patterns, reusable test utilities, and CI-ready test reporting.",
      status: "EXPLORING",
    },
  ] as QaTopic[],
};
