/**
 * The one arrow used across the site. It moves a few pixels in its own
 * direction when the link that holds it is hovered (see .arrow in globals.css).
 */
const PATHS = {
  up: "M4 10 10 4M5 4h5v5",
  right: "M3 7h8M8 4l3 3-3 3",
  left: "M11 7H3M6 4 3 7l3 3",
  down: "M7 3v8M4 8l3 3 3-3",
} as const;

export default function Arrow({
  dir = "up",
  className = "",
}: {
  dir?: keyof typeof PATHS;
  className?: string;
}) {
  return (
    <svg
      className={`arrow arrow--${dir} ${className}`.trim()}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[dir]} />
    </svg>
  );
}
