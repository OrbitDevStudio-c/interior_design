// Horizontal lockup for the header; "stacked" is the full logo for the footer.
export default function Logo({ tone = "light", stacked = false, className = "" }) {
  if (stacked) {
    return (
      <img
        src={`/brand/aura-logo-${tone}.png`}
        alt="AURA Design Studio. Design, inspire, transform."
        width="560"
        height="335"
        loading="lazy"
        className={`h-auto ${className}`}
      />
    );
  }
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <img src={`/brand/aura-mark-${tone}.png`} alt="" width="289" height="160" className="h-9 w-auto sm:h-10" />
      <img src={`/brand/aura-word-${tone}.png`} alt="AURA Design Studio" width="629" height="120" className="h-6 w-auto sm:h-7" />
    </span>
  );
}
