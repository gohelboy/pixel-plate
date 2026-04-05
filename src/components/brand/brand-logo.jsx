import Image from "next/image";

/** Public asset: full brand mark (square) */
const LOGO_SRC = "/apple-touch-icon.png";

/**
 * Digithela mark for nav, auth, dashboard, and marketing chrome.
 * @param {object} props
 * @param {number} [props.size]
 * @param {string} [props.className]
 * @param {boolean} [props.priority] — set on LCP / above-the-fold usage
 */
export function BrandLogo({ size = 36, className = "", priority = false }) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Digithela"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      priority={priority}
    />
  );
}
