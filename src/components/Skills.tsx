import { skillCategories } from "@/data/skills";

const Skills = () => {
  return (
    <section id="skills" className="py-12 px-6 md:px-12">
      <div className="max-w-4xl mx-auto bg-background p-8 md:p-12 rounded-lg">
        <h2 className="text-sm uppercase tracking-wide text-subtle mb-8 font-mono">
          Skills
        </h2>
        <div className="border-b border-border">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="skill-row grid gap-x-8 gap-y-1 border-t border-border py-4 md:grid-cols-[9rem_1fr] md:items-baseline"
            >
              <h3 className="font-mono text-sm text-subtle">{category.category}</h3>
              <p className="text-base font-light leading-relaxed">
                {category.skills.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
