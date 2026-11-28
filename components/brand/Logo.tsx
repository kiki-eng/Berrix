import Link from "next/link";

/**
 * theNookhq logo, matching the bootcamp app (thenookhq.vercel.app):
 * a small multicolour mark followed by "the nook hq" with "nook" in the brand accent.
 */
export function Logo({ onClick, className = "" }: { onClick?: () => void; className?: string }) {
  return (
    <Link href="/" onClick={onClick} className={`inline-flex items-center gap-2 font-bold text-[1.2rem] text-foreground no-underline ${className}`}>
      <span
        aria-hidden="true"
        className="h-6 w-6 rounded-md"
        style={{
          background: "conic-gradient(from 180deg at 50% 50%, #06b6d4, #e83e8c, #fbbf24, #06b6d4)",
          boxShadow: "0 4px 12px rgba(17,24,39,0.12)",
        }}
      />
      <span className="leading-none">
        the
        <span
          style={{
            background: "linear-gradient(90deg, #e83e8c, #06b6d4)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          nook
        </span>
        hq
      </span>
    </Link>
  );
}
