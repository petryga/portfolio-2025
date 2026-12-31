import PixelArt from "@/components/PixelArt";
import { offTheClock } from "@/data/offTheClock";

// Stands on the footer's top border. When it wraps, the upper rows get lines of their own.
// The negative margins cancel the section's padding, so the lines reach the screen edges.
const OffTheClock = () => (
  <div className="group/row -mx-6 px-6 md:-mx-12 md:px-12 border-t border-border bg-background">
    <div className="relative max-w-[88rem] mx-auto pt-7">
      {/* Sits above the line and shows while the row is hovered or focused, so it needs no
          space of its own. Only faded out, so screen readers still get the heading. */}
      <h2 className="pointer-events-none absolute left-0 bottom-full mb-3 translate-y-1 bg-background text-sm uppercase tracking-wide text-subtle font-mono opacity-0 transition-smooth group-hover/row:translate-y-0 group-hover/row:opacity-100 group-focus-within/row:translate-y-0 group-focus-within/row:opacity-100">
        Off the clock
      </h2>
      <ul className="grid max-lg:-mx-6 md:max-lg:-mx-12 grid-cols-7 gap-y-7 sm:gap-y-10 lg:flex lg:justify-between">
        {offTheClock.map((picture) => (
          // Focusable, so a tap or the keyboard shows the label too. On phones the outer
          // labels line up with the screen edge, since centered ones would run off it.
          <li
            key={picture.label}
            tabIndex={0}
            className="pixel-picture group relative flex justify-center border-border max-lg:[&:nth-child(-n+7)]:border-b max-sm:[&:nth-child(7n+1)>span]:left-2 max-sm:[&:nth-child(7n)>span]:right-2"
          >
            <span className="pointer-events-none absolute bottom-full mb-1 translate-y-1 whitespace-nowrap font-mono text-xs text-foreground opacity-0 transition-smooth group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
              {picture.label}
            </span>
            <PixelArt picture={picture} />
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default OffTheClock;
