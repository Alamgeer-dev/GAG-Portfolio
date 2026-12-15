/**
 * GAG PORTFOLIO — PROJECTS
 * --------------------------------------------------
 * Yahan apne projects add/edit karo.
 * Har project object mein ye fields hain:
 *  - title: project ka naam
 *  - description: short description
 *  - tags: technologies / category
 *  - image: screenshot URL ya image path (public folder mein rakh kar /image.png use karo)
 *  - liveUrl: live project link (khali "" chhor do agar nahi hai)
 *  - repoUrl: GitHub/code link (khali "" chhor do agar nahi hai)
 *  - featured: true karo agar project ko bara dikhana hai
 */

export const projects = [
  {
    title: "Project One",
    description:
      "A bold, high-performance web experience built with modern tools. Replace this with your real project details.",
    tags: ["React", "UI/UX", "Frontend"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
  },
  {
    title: "Project Two",
    description:
      "A clean and powerful application focused on speed, usability, and sharp visuals. Add your own project here.",
    tags: ["JavaScript", "API", "Web App"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1400&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
  },
  {
    title: "Project Three",
    description:
      "An interactive product concept with strong branding and smooth user flow. Swap this with your work.",
    tags: ["Branding", "Design", "Development"],
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?q=80&w=1400&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
    featured: false,
  },
  {
    title: "Project Four",
    description:
      "A modern landing experience crafted to convert and leave a lasting impression. Your project goes here.",
    tags: ["Landing Page", "Animation", "Frontend"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
    featured: false,
  },
  {
    title: "Project Five",
    description:
      "A feature-rich build with attention to detail and performance. Replace with your real project info.",
    tags: ["Full Stack", "Dashboard", "Product"],
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1400&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
    featured: false,
  },
  {
    title: "Project Six",
    description:
      "A creative digital solution designed to stand out. Showcase your best work in this slot.",
    tags: ["Creative", "Web", "UI"],
    image:
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1400&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
    featured: false,
  },
];

export const siteConfig = {
  name: "GAG",
  fullName: "GAG Portfolio",
  tagline: "I BUILD DIGITAL EXPERIENCES THAT HIT HARD.",
  heroSub:
    "A creative developer crafting bold, high-impact web experiences. Turning ideas into sharp, memorable products.",
  about:
    "I'm GAG — a developer who believes the web should never be boring. I build fast, beautiful, and unapologetically bold digital products. From concept to launch, I focus on clean code, striking visuals, and experiences people actually remember.",
  email: "hello@gag.dev",
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    twitter: "https://x.com/",
  },
  stats: [
    { value: "10+", label: "Projects Built" },
    { value: "100%", label: "Passion" },
    { value: "24/7", label: "Creative Mode" },
  ],
};
