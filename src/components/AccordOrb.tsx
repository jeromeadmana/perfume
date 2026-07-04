import type { CSSProperties } from "react";

type Props = {
  accord: [string, string];
  shadow?: string;
  /** CSS size, e.g. "clamp(9rem, 26vw, 20rem)" */
  size?: string;
  drift?: boolean;
  className?: string;
};

/**
 * A CSS-rendered "accord orb" — a soft gradient sphere keyed to a fragrance's
 * scent color. Used in place of stock photography so every card looks
 * intentional and never breaks.
 */
export default function AccordOrb({
  accord,
  shadow,
  size = "12rem",
  drift = false,
  className = "",
}: Props) {
  const style = {
    width: size,
    height: size,
    "--orb-color": accord[0],
    "--orb-color-2": accord[1],
    "--orb-shadow": shadow ?? "rgba(0,0,0,0.28)",
  } as CSSProperties;

  return (
    <div
      aria-hidden
      className={`orb ${drift ? "orb-drift" : ""} ${className}`}
      style={style}
    />
  );
}
