import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github, Lock } from "lucide-react";
import goveyanceImg from "@/assets/9.webp";
import jobTrackerImg from "@/assets/10.webp";
import readyWhenImg from "@/assets/6.webp";
// The previous screenshot (monthly chart) is src/assets/3.webp, kept to switch back to.
import expenseTrackerImg from "@/assets/expense-tracker-ai-review.webp";
import vaporwavePortfolioImg from "@/assets/7.webp";
import firstPortfolioImg from "@/assets/5.webp";
import blackAndWhitePortfolioImg from "@/assets/4.webp";

const projects = [
  {
    title: "GoVeyance",
    description:
      "Legal tech for real estate transactions: software BC and Ontario law firms and notaries use to close property sales. Designed and built the closing funds calculation engine from scratch, launch-critical for the company's expansion into Ontario: a typed, config-driven design that document generation reused and later features plugged into. Also built the law-firm billing behind every client bill (BC's tax-aware Account Library) and the Payout Investors module for GoVeyance's industry-first private-lending workflow.",
    tech: ["React", "TypeScript", "AWS Lambda", "PostgreSQL", "Sequelize"],
    image: goveyanceImg,
    link: "https://goveyance.com/",
  },
  {
    title: "ReadyWhen",
    description: "Wills & inheritance planning platform with client + notary portals and a secure document vault. Built 40+ forms within its JSON Schema-driven form system, plus forms for the internal admin portal staff use, backed by serverless REST APIs. React/TS frontend, serverless Node backend.",
    tech: ["React", "TypeScript", "JSON Schema", "Node.js", "PostgreSQL"],
    image: readyWhenImg,
    link: "https://readywhen.com/",
  },
  {
    title: "Expense Tracker",
    description:
      "I built this for myself after my budgeting app was discontinued, then turned it into my AI project. A Python service uses Claude with structured output to categorize card transactions: 76% accurate, against 60% for rules alone. Retrieval over my own past purchases (RAG) added about 12 points on Amazon orders. An in-app agent answers spending questions through my MCP server, with read-only tools and step and time limits, and passes its 12-question eval every run.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Python", "FastAPI", "Claude API", "pgvector", "MCP"],
    image: expenseTrackerImg,
    link: "https://expense-tracker-fe-nu.vercel.app/",
    code: "https://github.com/petryga/expense-tracker-AI",
  },
  {
    title: "Kanban board",
    description: "I made this Kanban board with optimistic drag-and-drop for tracking job applications / todo lists / custom entries before I found out that Notion already had it all. Redux Toolkit for state; the API persists boards to MongoDB, and the live demo keeps them in your browser, no login needed.",
    tech: ["React", "TypeScript", "Redux Toolkit", "Node.js", "MongoDB"],
    image: jobTrackerImg,
    link: "https://job-tracker-ibdv.onrender.com/",
    code: "https://github.com/petryga/job-tracker",
  },
  {
    title: "Support Portal",
    description:
      "Internal back-office tool for customer support staff managing law firm and notary accounts. Owned default data seeding on company creation — schema migrations and seeding logic auto-provisioning checklists, templates, and fees, with BC/Ontario separation.",
    tech: ["React", "TypeScript", "Node.js", "AWS Lambda", "PostgreSQL"],
  },
  {
    title: "Landing Page 2024",
    description: "GSAP scroll-driven animations — my GSAP obsession year.",
    tech: ["React", "HTML/CSS", "GSAP"],
    image: blackAndWhitePortfolioImg,
    link: "https://petryga.github.io/portfolio-2024/",
    code: "https://github.com/petryga/portfolio-2024",
  },
  {
    title: "Landing Page 2021",
    description: "Vanilla JS/CSS, zero frameworks, custom animations. From my vaporwave era.",
    tech: ["JavaScript", "HTML/CSS"],
    image: vaporwavePortfolioImg,
    link: "https://petryga.github.io/portfolio-2021/",
    code: "https://github.com/petryga/portfolio-2021",
  },
  {
    title: "Landing Page 2020",
    description: "First shipped project — hand-rolled HTML/CSS/JS.",
    tech: ["JavaScript", "HTML/CSS"],
    image: firstPortfolioImg,
    link: "https://petryga.github.io/portfolio-2020/",
    code: "https://github.com/petryga/portfolio-2020",
  },
];

const scripts = [
  {
    title: "GAIA Benchmark Agent",
    description:
      "Agent that answers GAIA benchmark questions using web search. Final project for the Hugging Face Agents Course.",
    tech: ["smolagents", "Python", "Gemini", "Tavily", "Gradio"],
  },
  {
    title: "Waste Sorting Classifier",
    description:
      "Sorts a photo of waste into recycling, compost or landfill, with a confidence threshold for uncertain guesses.",
    tech: ["Python", "FastAPI", "fastai"],
  },
  {
    title: "AutoCapitalize",
    description:
      "Capitalizes sentences as you type in Slack, Notion and other places where macOS doesn't.",
    tech: ["Lua", "Hammerspoon", "macOS"],
    code: "https://github.com/petryga/AutoCapitalize",
  },
  {
    title: "Home Assistant Voice Pipeline",
    description:
      "Self-hosted voice assistant for climate, lighting, navigation and weather, running on a local LLM.",
    tech: ["ESPHome", "Whisper", "Piper TTS", "Ollama", "YAML"],
  },
  {
    title: "Music Library Automation",
    description:
      "Batch downloading, sorting, deduping and playlist matching for a library of several thousand tracks.",
    tech: ["Bash", "yt-dlp", 'sldl'],
  },
  {
    title: "macOS Focus-Mode Script",
    description:
      "One trigger closes distracting apps, opens VS Code and Notion, and enforces a website and app allowlist.",
    tech: ["Bash", "AppleScript", "macOS"],
  },
];

const Work = () => {
  return (
    <section id="work" className="py-12 px-6 md:px-12">
      <div className="max-w-[88rem] mx-auto bg-background p-8 md:p-12 rounded-lg">
        <h2 className="text-sm uppercase tracking-wide text-subtle mb-8 font-mono">
          Selected Projects
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
          {projects.map((project, index) => {
            const inner = (
              <>
                <div className="relative overflow-hidden rounded-t-lg aspect-video bg-muted border border-border border-b-0">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-smooth group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-subtle">
                      <Lock className="w-6 h-6" strokeWidth={1.5} />
                      <span className="font-mono text-xs">Internal tool — no public preview</span>
                    </div>
                  )}
                </div>
                <Card className="border-accent/30 bg-card shadow-none flex-1 flex flex-col rounded-t-none rounded-b-lg">
                  <CardHeader>
                    <CardTitle className="font-mono text-lg font-medium leading-normal tracking-normal group-hover:text-accent-readable transition-smooth">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-base text-muted-foreground mb-8 font-light leading-relaxed flex-1">
                      {project.description}
                    </p>
                    {project.code && (
                      <a
                        href={project.code}
                        data-umami-event="project-code-click"
                        data-umami-event-project={project.title}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 mb-4 inline-flex w-fit items-center gap-1.5 font-mono text-xs text-subtle hover:text-accent-readable transition-smooth"
                      >
                        <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Code on GitHub
                      </a>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2 py-0.5 surface-subtle rounded-full border border-accent/30 text-subtle"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            );
            const shared = "project group block h-full flex flex-col";
            // A card with a code link can't be one big link (links can't nest):
            // the demo link is stretched over the card, the code link sits above it.
            if (project.link && project.code) {
              return (
                <div key={index} className={`${shared} relative cursor-pointer`}>
                  {inner}
                  <a
                    href={project.link}
                    aria-label={`${project.title} live demo`}
                    data-umami-event="project-click"
                    data-umami-event-project={project.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-0 rounded-lg"
                  />
                </div>
              );
            }
            return project.link ? (
              <a
                key={index}
                href={project.link}
                data-umami-event="project-click"
                data-umami-event-project={project.title}
                target="_blank"
                rel="noopener noreferrer"
                className={`${shared} cursor-pointer`}
              >
                {inner}
              </a>
            ) : (
              <div key={index} className={`${shared} cursor-default`}>
                {inner}
              </div>
            );
          })}
        </div>

        <h2 className="text-sm uppercase tracking-wide text-subtle mb-8 mt-16 font-mono">
          Scripts, Automation & Experiments
        </h2>

        <ul className="grid gap-x-12 md:grid-cols-2">
          {scripts.map((script) => (
            <li key={script.title} className="script border-t border-border py-5">
              <h3 className="terminal-prompt font-mono text-base font-medium">
                {script.title}
              </h3>
              <p className="mt-2 text-base text-muted-foreground font-light leading-relaxed">
                {script.description}
              </p>
              <p className="mt-2 font-mono text-xs text-subtle">
                {script.tech.join(" · ")}
              </p>
              {script.code && (
                <a
                  href={script.code}
                  data-umami-event="project-click"
                  data-umami-event-project={script.title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-subtle hover:text-accent-readable transition-smooth"
                >
                  <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Code on GitHub
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Work;
