/* =====================================================
   data.js
   All portfolio content is stored here for easy editing.
   Update values to personalize your site.
   ===================================================== */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "John Doe – Aspiring Software Engineer",
    siteDescription:
      "Portfolio of John Doe, a Computer Science graduate specializing in full-stack development and problem solving.",
    footerText:
      "© " +
      new Date().getFullYear() +
      " John Doe. Built with a lightweight static template.",
    // Navigation order (id must match section keys below). Remove or reorder as desired.
    nav: [
      "projects",
      "about",
      "skills",
      "experience",
      "testimonials",
      "contact",
    ],
    // Hero actions (buttons)
    actions: [
      { label: "Download Resume", href: "#", style: "primary", newTab: false },
      {
        label: "GitHub",
        href: "https://github.com/",
        style: "secondary",
        newTab: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        style: "outline",
        newTab: true,
      },
    ],
  },
  hero: {
    greeting: "Hi, I'm",
    name: "John Doe",
    title: "Aspiring Software Engineer",
    subtitle:
      "I enjoy building scalable web apps, exploring systems design, and solving algorithmic challenges.",
    highlightPill: "Open To Roles",
    illustration: {
      // Optional image path (e.g., 'images/hero.png') – add file and uncomment.
      src: "",
      alt: "Illustration",
    },
  },
  projects: [
    {
      title: "DevConnect Platform",
      description:
        "A community web platform enabling developers to share snippets, articles, and collaborate in real-time.",
      technologies: ["TypeScript", "React", "Node.js", "WebSocket"],
      links: [
        { label: "GitHub", url: "https://github.com/" },
        { label: "Live Demo", url: "https://example.com" },
      ],
    },
    {
      title: "Algo Visualizer",
      description:
        "Interactive visualization tool for classic algorithms (sorting, pathfinding) to help students learn.",
      technologies: ["JavaScript", "Canvas", "CSS"],
      links: [{ label: "GitHub", url: "https://github.com/" }],
    },
    {
      title: "Smart Budget App",
      description:
        "PWA for personal finance tracking with offline sync and simple analytics dashboard.",
      technologies: ["Vue", "IndexedDB", "Chart.js"],
      links: [
        { label: "GitHub", url: "https://github.com/" },
        { label: "Case Study", url: "#" },
      ],
    },
  ],
  about: {
    title: "About Me",
    body: [
      "I'm a recent Computer Science graduate with a passion for building thoughtful digital experiences.",
      "My interests span full-stack development, performance optimization, and developer tooling.",
      "I enjoy hackathons, mentoring peers, and contributing to open-source when possible.",
    ],
  },
  skills: {
    title: "Skills",
    items: [
      { name: "JavaScript / TypeScript", level: 90 },
      { name: "HTML / CSS", level: 85 },
      { name: "React", level: 80 },
      { name: "Node.js", level: 75 },
      { name: "Python", level: 70 },
      { name: "SQL", level: 65 },
      { name: "Git & GitHub", level: 80 },
      { name: "Testing (Jest)", level: 60 },
    ],
    // Set showLevels to false to hide proficiency bars
    showLevels: true,
  },
  experience: {
    title: "Experience",
    items: [
      {
        role: "Software Engineer Intern",
        company: "Innovate Labs",
        period: "Jun 2024 – Aug 2024",
        description:
          "Built internal dashboard components and improved API performance by 20%.",
      },
      {
        role: "Teaching Assistant",
        company: "University CS Dept",
        period: "Sep 2023 – May 2024",
        description:
          "Assisted 120+ students in Data Structures & Algorithms; hosted weekly review sessions.",
      },
    ],
  },
  testimonials: {
    title: "Testimonials",
    items: [
      {
        quote:
          "John consistently delivered high-quality code and was proactive in suggesting improvements.",
        name: "Mentor, Innovate Labs",
      },
      {
        quote:
          "A reliable team player who helped classmates grasp complex concepts.",
        name: "Professor, University",
      },
    ],
  },
  contact: {
    title: "Get In Touch",
    message:
      "Feel free to reach out for opportunities, collaboration, or just a friendly hello.",
    email: "john.doe@example.com",
    links: [
      { label: "Email", url: "mailto:john.doe@example.com" },
      { label: "LinkedIn", url: "https://www.linkedin.com/" },
      { label: "GitHub", url: "https://github.com/" },
    ],
  },
  social: [
    { label: "GitHub", icon: "🐙", url: "https://github.com/" },
    { label: "LinkedIn", icon: "💼", url: "https://www.linkedin.com/" },
    { label: "Email", icon: "✉️", url: "mailto:john.doe@example.com" },
  ],
};
