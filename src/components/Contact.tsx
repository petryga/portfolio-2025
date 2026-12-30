import { FileText, Mail, Github, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="pt-12 pb-8 px-6 md:px-12">
      <div className="max-w-4xl mx-auto bg-background p-8 md:p-12 rounded-lg">
        <div className="space-y-8">
          <p className="text-2xl md:text-3xl font-light leading-relaxed">
            Open to full stack roles.
            <span className="text-accent-readable block mt-4">Let's build something together.</span>
          </p>

          <div className="flex flex-wrap gap-6 pt-4">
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

      <footer className="mt-12 pt-8 border-t border-border">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-subtle">
          <p>{new Date().getFullYear()}  ·  Alexandra Petryga. With <span className="text-accent">♥</span> from the East Bay</p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
