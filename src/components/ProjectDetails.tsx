import { useState, type ReactNode } from "react";

// Longer than this doesn't fit in four lines on a phone.
const LONG_TEXT = 160;

interface ProjectDetailsProps {
  title: string;
  text: string;
  tech: string[];
  /** Goes between the text and the tech, like the code link. */
  children?: ReactNode;
}

// Phones show the first lines of text and a button for the rest. Wider screens show it all.
const ProjectDetails = ({ title, text, tech, children }: ProjectDetailsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isLong = text.length > LONG_TEXT;

  return (
    <>
      <div className="mb-8 flex-1">
        <p
          className={`text-base text-muted-foreground font-light leading-relaxed ${
            isLong && !isOpen ? "max-sm:line-clamp-4" : ""
          }`}
        >
          {text}
        </p>
        {isLong && (
          <button
            type="button"
            aria-expanded={isOpen}
            aria-label={`${isOpen ? "Show less" : "Read more"} about ${title}`}
            data-umami-event="project-read-more"
            data-umami-event-project={title}
            onClick={() => setIsOpen((current) => !current)}
            // Above the link that covers the card, so a tap here doesn't open the project.
            className="tap-area relative z-10 mt-3 font-mono text-xs text-accent-readable sm:hidden"
          >
            {isOpen ? "Show less" : "Read more"}
          </button>
        )}
      </div>
      {children}
      <div className="font-mono text-xs leading-relaxed text-subtle md:row-start-3">
        {tech.join(" · ")}
      </div>
    </>
  );
};

export default ProjectDetails;
