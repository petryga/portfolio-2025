import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import PixelGirl from "@/components/PixelGirl";
import PixelRobot from "@/components/PixelRobot";
import { timeline } from "@/data/experience";

// Graph geometry in px, shared by the lines, the dots and the robot.
const MAIN_X = 18;
const BRANCH_X = 56;
const NODE_Y = 14;
const CURVE = 32;
const STEP_PX = 14;

const isMain = (index: number) => timeline[index]?.branch === "main";
const isBranch = (index: number) =>
  timeline[index] !== undefined && timeline[index].branch !== "main";

const Experience = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const [trackLength, setTrackLength] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const [reached, setReached] = useState(0);
  const [isGirl, setIsGirl] = useState(false);
  const Walker = isGirl ? PixelGirl : PixelRobot;

  // CSS holds the robot mid-screen (position: sticky), so it never lags behind the
  // scroll. This only measures the track, swaps the walk frames and fills the dots.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = listRef.current;
      if (!list) return;
      const rows = Array.from(list.children) as HTMLElement[];
      const end = rows[rows.length - 1].offsetTop;
      const middle =
        window.innerHeight * 0.5 - list.getBoundingClientRect().top - NODE_Y;
      const walked = Math.min(Math.max(middle, 0), end);
      setTrackLength(end);
      setStepCount(Math.ceil(walked / STEP_PX));
      setReached(rows.filter((row) => row.offsetTop <= walked).length);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const step = stepCount === 0 ? "both" : stepCount % 2 ? "left" : "right";
  const track = { top: NODE_Y, height: trackLength };

  return (
    <section id="experience" className="py-12 px-6 md:px-12 max-sm:py-4 max-sm:scroll-mt-10">
      <div className="max-w-6xl mx-auto bg-background p-4 sm:p-8 md:p-12 max-sm:-mx-3 max-sm:px-3 max-sm:py-8 rounded-lg">
        <h2 className="text-sm uppercase tracking-wide text-subtle mb-5 sm:mb-8 font-mono">
          Experience
        </h2>

        <div className="relative">
          <ol ref={listRef} className="relative">
            {timeline.map((entry, index) => {
              const onMain = entry.branch === "main";
              const isLast = index === timeline.length - 1;
              const isReached = index < reached;
              return (
                <li
                  key={`${entry.dates}-${entry.title}`}
                  className={`relative pl-20 sm:pl-24 ${isLast ? "" : "pb-10"}`}
                >
                  <div aria-hidden="true" className="absolute inset-y-0 left-0">
                    {!isLast && (
                      <span
                        className="absolute w-0.5 -translate-x-1/2 bg-border"
                        style={{ left: MAIN_X, top: NODE_Y, bottom: -NODE_Y }}
                      />
                    )}
                    {/* Side branch: merges into the entry above, forks from the one below. */}
                    {!onMain && (
                      <span
                        className="absolute w-0.5 -translate-x-1/2 bg-accent-secondary"
                        style={{
                          left: BRANCH_X,
                          top: 0,
                          bottom: isMain(index + 1) ? CURVE - NODE_Y : 0,
                        }}
                      />
                    )}
                    {onMain && isBranch(index + 1) && (
                      <>
                        <svg
                          className="absolute left-0 overflow-visible text-accent-secondary"
                          style={{ top: NODE_Y }}
                          width={BRANCH_X}
                          height={CURVE}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            d={`M${MAIN_X} 0 C${MAIN_X} ${CURVE * 0.6} ${BRANCH_X} ${CURVE * 0.4} ${BRANCH_X} ${CURVE}`}
                          />
                        </svg>
                        <span
                          className="absolute w-0.5 -translate-x-1/2 bg-accent-secondary"
                          style={{ left: BRANCH_X, top: NODE_Y + CURVE, bottom: 0 }}
                        />
                      </>
                    )}
                    {onMain && isBranch(index - 1) && (
                      <svg
                        className="absolute left-0 overflow-visible text-accent-secondary"
                        style={{ top: NODE_Y - CURVE }}
                        width={BRANCH_X}
                        height={CURVE}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          d={`M${BRANCH_X} 0 C${BRANCH_X} ${CURVE * 0.6} ${MAIN_X} ${CURVE * 0.4} ${MAIN_X} ${CURVE}`}
                        />
                      </svg>
                    )}
                    <span
                      className={`absolute z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-300 motion-reduce:transition-none ${
                        onMain ? "border-accent" : "border-accent-secondary"
                      } ${
                        isReached ? (onMain ? "bg-accent" : "bg-accent-secondary") : "bg-background"
                      }`}
                      style={{ left: onMain ? MAIN_X : BRANCH_X, top: NODE_Y }}
                    />
                  </div>

                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm leading-7 text-muted-foreground">
                    {entry.dates}
                    {!onMain && (
                      <span className="rounded-full border border-accent-secondary px-2.5 text-xs leading-5 text-foreground">
                        {entry.branch}
                      </span>
                    )}
                  </p>
                  <h3 className="mt-1 text-xl md:text-2xl font-medium tracking-tight">
                    {entry.title}
                  </h3>
                  {entry.place && (
                    <p className="mt-1 text-base text-muted-foreground font-light">
                      {entry.place}
                    </p>
                  )}
                  <p className="mt-3 max-w-[60ch] text-base md:text-lg font-light leading-relaxed">
                    {entry.summary}
                  </p>
                  {entry.highlights && (
                    <ul className="terminal-card mt-6 grid gap-x-10 gap-y-3 rounded-lg p-3 sm:p-6 lg:grid-cols-2 lg:gap-y-5">
                      {entry.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2 sm:gap-3 text-base font-light leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono font-medium text-accent-readable"
                          >
                            +
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.link && (
                    <a
                      href={entry.link.href}
                      {...(entry.link.href.startsWith("http") && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="tap-area group mt-3 inline-flex items-center gap-2 font-mono text-sm font-medium hover:text-accent-readable transition-smooth"
                    >
                      {entry.link.label}
                      {entry.link.href.startsWith("http") ? (
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <ArrowDown
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none"
                          strokeWidth={1.5}
                        />
                      )}
                    </a>
                  )}
                </li>
              );
            })}
          </ol>

          {/* The walked part of the line hangs above the robot; the track clips its top. */}
          <div
            aria-hidden="true"
            className="absolute left-0 w-9 [clip-path:inset(0)]"
            style={track}
          >
            <div className="sticky top-[50vh] h-0">
              <span
                className="absolute bottom-0 w-0.5 -translate-x-1/2 bg-accent"
                style={{ left: MAIN_X, height: trackLength }}
              />
            </div>
          </div>
          <div className="absolute left-0 z-20" style={track}>
            <div className="sticky top-[50vh] h-0">
              <button
                type="button"
                aria-label={isGirl ? "Switch to the robot" : "Switch to Alexandra"}
                data-umami-event="timeline-walker-click"
                onClick={() => setIsGirl((current) => !current)}
                className="block -translate-y-1/2 cursor-pointer"
              >
                <Walker step={step} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
