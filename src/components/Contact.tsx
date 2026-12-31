import { FileText, Mail, Github, Linkedin } from "lucide-react";
import OffTheClock from "@/components/OffTheClock";

const Contact = () => {
  return (
    <section id="contact" className="pt-12 pb-8 px-6 md:px-12 max-sm:pt-4 max-sm:scroll-mt-10">
      <div className="max-w-4xl mx-auto p-8 pb-16 max-sm:px-0 max-sm:pb-24 md:p-12 md:pb-24">
        {/* Only as wide as the text, so the dots show all around it. */}
        <div className="w-fit -m-6 p-6 space-y-8 bg-background rounded-lg">
          <p className="text-2xl md:text-3xl font-light leading-relaxed">
            Open to full stack roles.
            <span className="text-accent-readable block mt-4">Let's build something together.</span>
          </p>

          <div className="flex flex-wrap gap-6 pt-4 max-sm:grid max-sm:w-fit max-sm:grid-cols-2">
            <a
              href="mailto:hello@petryga.com"
              data-umami-event="contact-click"
              data-umami-event-type="email"
              className="inline-flex items-center gap-2 text-foreground hover:text-accent-readable transition-smooth group"
            >
              <Mail className="w-5 h-5 text-accent" strokeWidth={1.5} />
              <span className="font-mono font-medium">Email</span>
            </a>
            <a
              href="https://github.com/petryga"
              data-umami-event="contact-click"
              data-umami-event-type="github"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground hover:text-accent-readable transition-smooth group"
            >
              <Github className="w-5 h-5 text-accent" strokeWidth={1.5} />
              <span className="font-mono font-medium">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/petryga"
              data-umami-event="contact-click"
              data-umami-event-type="linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground hover:text-accent-readable transition-smooth group"
            >
              <Linkedin className="w-5 h-5 text-accent" strokeWidth={1.5} />
              <span className="font-mono font-medium">LinkedIn</span>
            </a>
            <a
              href="/r/eb87tr/Alexandra_Petryga_Resume.pdf"
              data-umami-event="contact-click"
              data-umami-event-type="resume"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground hover:text-accent-readable transition-smooth group"
            >
              <FileText className="w-5 h-5 text-accent" strokeWidth={1.5} />
              <span className="font-mono font-medium">Resume</span>
            </a>
          </div>
        </div>
      </div>

      <OffTheClock />

      <footer className="-mx-6 px-6 md:-mx-12 md:px-12 pt-8 border-t border-border">
        <div className="max-w-[88rem] mx-auto flex justify-between items-center text-sm text-subtle">
          <p className="max-sm:text-[clamp(0.6875rem,3.3vw,0.75rem)] -mx-3 -my-1 px-3 py-1 bg-background rounded-lg">{new Date().getFullYear()}  ·  Alexandra Petryga. With <span className="text-accent">♥</span> from the East Bay</p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
