import { ArrowDown, ArrowUpRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12">
      <div className="max-w-4xl w-full">
        <div className="space-y-6 animate-fade-in bg-background p-8 md:p-12 max-sm:-mx-3 max-sm:px-3 rounded-lg">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight">
            I ship features
            <br />
            <span className="font-medium text-accent">that move money</span>
          </h1>
          <p className="text-lg md:text-xl text-subtle font-light animate-fade-in-delay">
            5+ years of full stack work where correctness actually matters —
            real-time financial calculations, complex API integrations,
            and document automation.
          </p>
          <div className="pt-4 flex flex-wrap items-center gap-x-8 gap-y-4 animate-fade-in-delay">
            <a
              href="#work"
              data-umami-event="hero-view-work"
              className="inline-flex items-center gap-2 text-foreground hover:text-accent-readable transition-smooth group"
            >
              <span className="font-mono font-medium">View my work</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" strokeWidth={1.5} />
            </a>
            <a
              href="/r/eb87tr/Alexandra_Petryga_Resume.pdf"
              data-umami-event="hero-resume"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground hover:text-accent-readable transition-smooth group"
            >
              <span className="font-mono font-medium">Resume</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
