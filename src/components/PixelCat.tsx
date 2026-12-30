// Front-facing walk sprite, one character per pixel. Legs and tail alternate between steps.
const HEAD = [
  ".o........o....",
  "oko......oao...",
  "okkooooooaao...",
  "okkkwwwwaaao...",
  "okkwwwwwwaao...",
  "owewwwwwwewo...",
  "owewwppwwewo...",
  "owwwwwwwwwwo...",
  ".occcccccco....",
];
const TAIL_UP = [
  ".owwwwwwaao.oo.",
  ".owwwwwwaaooao.",
  ".owwwwwwwaaao..",
];
const TAIL_OUT = [
  ".owwwwwwaao....",
  ".owwwwwwaaooooo",
  ".owwwwwwwaaaaao",
];
const FRAMES = {
  both: [...TAIL_UP, ".owwo..owwo....", ".oooo..oooo...."],
  left: [...TAIL_UP, ".owwo..oooo....", ".oooo.........."],
  right: [...TAIL_OUT, ".oooo..owwo....", ".......oooo...."],
};

const COLORS: Record<string, string> = {
  o: "hsl(20 14% 24%)",
  w: "hsl(36 50% 95%)",
  a: "hsl(28 72% 58%)",
  k: "hsl(20 8% 36%)",
  e: "hsl(20 25% 12%)",
  p: "hsl(350 70% 70%)",
  c: "hsl(var(--accent))",
};

const PixelCat = ({ step }: { step: keyof typeof FRAMES }) => (
  <svg
    viewBox="0 0 15 14"
    width="45"
    height="42"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {[...HEAD, ...FRAMES[step]].flatMap((row, y) =>
      [...row].map((pixel, x) =>
        pixel === "." ? null : (
          <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[pixel]} />
        ),
      ),
    )}
  </svg>
);

export default PixelCat;
