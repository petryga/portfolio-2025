// Newest first. Anything not on "main" is drawn as a side branch that forks
// from the main entry below it and merges into the main entry above it.
export type TimelineEntry = {
  branch: "main" | "ai" | "masters";
  dates: string;
  title: string;
  place?: string;
  summary: string;
  highlights?: string[];
  link?: { label: string; href: string };
};

export const timeline: TimelineEntry[] = [
  {
    branch: "main",
    dates: "Now",
    title: "Open to full stack roles",
    summary: "The next entry could be your team.",
    link: { label: "Say hello", href: "#contact" },
  },
  {
    branch: "ai",
    dates: "2026",
    title: "Building with LLMs",
    summary:
      "Turned my expense tracker into an AI project, and took courses in AI agents and MCP (Hugging Face) and deep learning (fast.ai).",
  },
  {
    branch: "main",
    dates: "Mar 2021 – Mar 2026",
    title: "Full Stack Engineer",
    place: "ReadyWhen Tech, legal tech startup (GoVeyance), remote",
    summary:
      "Helped take GoVeyance, a real estate closing platform, from zero to about 200 law firms and a majority investment in 2025.",
    highlights: [
      "Closing funds engine, designed and built from scratch in two months for the Ontario launch",
      "Law-firm billing: account library, tax and discount calculations, and reusable fee templates",
      "Private lending payout screens, part of a workflow that saves firms an estimated 30–60 minutes per file",
      "Automatic setup for new firms, replacing an hour-plus of manual work each. Won the company-wide Go Getter award, nominated by customer service",
    ],
  },
  {
    branch: "masters",
    dates: "2023 – 2025",
    title: "M.S., Computer Science & Engineering",
    place: "Open University of Economics, Management and Law",
    summary: "Earned while working full time.",
  },
  {
    branch: "main",
    dates: "Mar 2021",
    title: "First engineering job",
    place: "ReadyWhen Tech",
    summary:
      "Joined as the third engineer. Started on the frontend and grew into full stack.",
  },
  {
    branch: "main",
    dates: "2020 – 2021",
    title: "Learned to code",
    place: "Web Development, Juno College of Technology",
    summary: "Shipped my first site with hand-rolled HTML, CSS and JavaScript.",
    link: {
      label: "See the 2020 site",
      href: "https://petryga.github.io/portfolio-2020/",
    },
  },
];
