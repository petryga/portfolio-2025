// Front-facing walk sprite, one character per pixel. Arms, legs and hair ends alternate between steps.
const HEAD = [
  "...oooooo...",
  "..ohhhhlho..",
  ".ohhhhlhhho.",
  ".ohhhlsshho.",
  ".ohhsssssho.",
  ".ohsissisho.",
  ".ohsssssslo.",
  ".olhsmmshho.",
];
const FRAMES = {
  both: [
    ".ohhgggghho.",
    ".ohlgggghlo.",
    ".shhgggghhs.",
    "..ojjjjjjo..",
    "...jj..jj...",
    "...bb..bb...",
  ],
  left: [
    "ohhhgggghho.",
    "ohlggggghlo.",
    "shhggggghho.",
    "..ojjjjjj...",
    "...jj..bb...",
    "...bb.......",
  ],
  right: [
    ".ohhgggghhho",
    ".olhggggglho",
    ".ohhggggghhs",
    "...jjjjjjo..",
    "...bb..jj...",
    ".......bb...",
  ],
};

// The outline is lighter than the hair, so black hair still shows on the dark theme.
const COLORS: Record<string, string> = {
  o: "hsl(18 12% 26%)",
  h: "hsl(18 12% 15%)",
  l: "hsl(18 12% 27%)",
  s: "hsl(22 62% 87%)",
  i: "hsl(205 26% 42%)",
  m: "hsl(352 52% 66%)",
  g: "hsl(210 5% 48%)",
  j: "hsl(213 30% 48%)",
  b: "hsl(26 38% 34%)",
};

const PixelGirl = ({ step }: { step: keyof typeof FRAMES }) => (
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

export default PixelGirl;
