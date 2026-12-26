import { brandIcon } from "@/lib/brand-icons";

/**
 * A tool's real mark in its own colour. Renders nothing when the icon set has
 * no mark for the name, so copy never gets a made-up logo.
 */
export default function BrandIcon({ name }: { name: string }) {
  const icon = brandIcon(name);
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill={icon.color}>
      <path d={icon.path} />
    </svg>
  );
}

/** A tool name with its mark, as a small bordered tag. */
export function Tool({ name }: { name: string }) {
  const icon = brandIcon(name);
  return (
    <span className={icon ? "tool" : "tool tool--plain"}>
      {icon ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill={icon.color}>
          <path d={icon.path} />
        </svg>
      ) : null}
      {name}
    </span>
  );
}
