const About = () => {
  return (
    <section id="about" className="py-12 px-6 md:px-12 max-sm:py-4 max-sm:scroll-mt-10">
      <div className="max-w-4xl mx-auto bg-background p-8 md:p-12 max-sm:-mx-3 max-sm:px-3 rounded-lg">
        <h2 className="text-sm uppercase tracking-wide text-subtle mb-5 sm:mb-8 font-mono">
          About
        </h2>
        <div className="space-y-6 text-lg md:text-xl font-light leading-relaxed">
          <p>
            I grew from frontend into full-stack at an early-stage legal tech startup — schema to UI,
            backend logic to frontend polish, whatever a feature called for.
          </p>
          <p>
            Lately I build with LLMs: transaction categorization with Claude, retrieval over my own
            past purchases, and a spending assistant on my own MCP server.
          </p>
          <p>
            Off the clock, I run a home server, build voice automations, and script away anything I have to do twice.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
