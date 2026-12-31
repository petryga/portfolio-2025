import type { CSSProperties } from "react";
import type { PixelPicture } from "@/data/offTheClock";

// One path per color: each horizontal run of same-colored pixels becomes a rectangle.
const toPaths = (rows: string[]) => {
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (const run of row.matchAll(/([^.])\1*/g)) {
      const width = run[0].length;
      paths[run[1]] = `${paths[run[1]] ?? ""}M${run.index} ${y}h${width}v1h-${width}z`;
    }
  });
  return Object.entries(paths);
};

// Columns the resting picture really covers, so spacing goes by its visible edges.
const visibleColumns = (rows: string[]) => {
  const left = Math.min(...rows.map((row) => row.search(/[^.]/)).filter((x) => x >= 0));
  const right = Math.max(...rows.map((row) => row.replace(/\.+$/, "").length));
  return { left, width: right - left };
};

const PixelArt = ({ picture }: { picture: PixelPicture }) => {
  const { colors, frames } = picture;
  // With three or more frames, the resting one steps aside while the rest loop. Turns
  // count from the first frame of the loop, so that resting frame gets -1.
  const loopStart = frames.length > 2 ? 1 : 0;
  const loopLength = frames.length - loopStart;
  const { left, width } = visibleColumns(frames[0]);

  return (
    <svg
      viewBox={`${left} 0 ${width} ${frames[0].length}`}
      // Two or three screen pixels per drawn one, or one and a half on phones. Moving frames may reach past the edges.
      style={{ "--columns": width, "--frame": -loopStart } as CSSProperties}
      className={`pixel-loop-${loopLength} block overflow-visible w-[calc(var(--columns)*2px)] max-sm:w-[calc(var(--columns)*1.5px)] sm:max-lg:w-[calc(var(--columns)*3px)] xl:w-[calc(var(--columns)*3px)]`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {frames.map((rows, index) => (
        <g
          key={index}
          className="pixel-frame"
          style={{ "--turn": index - loopStart } as CSSProperties}
        >
          {toPaths(rows).map(([color, d]) => (
            <path key={color} d={d} fill={colors[color]} />
          ))}
        </g>
      ))}
    </svg>
  );
};

export default PixelArt;
