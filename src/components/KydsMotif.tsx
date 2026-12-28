export function KydsEmblem({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Subtle geometric chinar / pinjrakari motif */}
      <path
        d="M18 7L20.8 14.2L28 13.5L22.5 18.5L25.5 25L18 21.5L10.5 25L13.5 18.5L8 13.5L15.2 14.2L18 7Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M18 21.5V29" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function HairlineDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-4 my-10" aria-hidden={!label}>
      <div className="h-px flex-1 bg-[#E4DFD5]" />
      {label ? (
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#57534E]">
          {label}
        </span>
      ) : (
        <span className="w-1.5 h-1.5 rotate-45 border border-[#8B4230]" />
      )}
      <div className="h-px flex-1 bg-[#E4DFD5]" />
    </div>
  );
}
