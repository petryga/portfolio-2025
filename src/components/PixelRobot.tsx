// Front-facing walk sprite, one character per pixel. Legs and arms alternate between steps.
const HEAD = [
  ".....cc.....",
  ".....oo.....",
  ".oooooooooo.",
  ".owwwwwwwwo.",
  "oowkkkkkkwoo",
  "ogwkckkckwgo",
  "oowkkkkkkwoo",
  ".owwwwwwwwo.",
  ".oooooooooo.",
];
const FRAMES = {
  both: [
    "..owwccwwo..",
    ".gowwwwwwog.",
    ".goooooooog.",
    "..ogo..ogo..",
    "..ooo..ooo..",
  ],
  left: [
    "g.owwccwwo..",
    ".gowwwwwwog.",
    "..oooooooog.",
    "..ogo..ooo..",
    "..ooo.......",
  ],
  right: [
    "..owwccwwo.g",
    ".gowwwwwwog.",
    ".goooooooo..",
    "..ooo..ogo..",
    ".......ooo..",
  ],
};

const COLORS: Record<string, string> = {
  o: "hsl(210 9% 36%)",
  w: "hsl(210 14% 88%)",
  g: "hsl(210 7% 60%)",
  k: "hsl(210 15% 14%)",
  c: "hsl(150 38% 58%)",
};

const PixelRobot = ({ step }: { step: keyof typeof FRAMES }) => (
  <svg
    viewBox="0 0 12 14"
    width="36"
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

export default PixelRobot;
