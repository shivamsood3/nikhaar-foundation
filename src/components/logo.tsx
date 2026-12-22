export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span
      className={`flex items-center gap-2.5 ${tone === "light" ? "text-white" : "text-ink"}`}
    >
      <svg viewBox="0 0 24 32" aria-hidden="true" className="h-8 w-6 shrink-0">
        <path
          d="M12 1c7.2 8.6 11 14.4 11 19.6A11 11 0 0 1 12 31 11 11 0 0 1 1 20.6C1 15.4 4.8 9.6 12 1Z"
          className={tone === "light" ? "fill-wall" : "fill-pump"}
        />
        <path
          d="M6.5 20.5a5.5 5.5 0 0 0 5.5 5.5"
          className={tone === "light" ? "stroke-ink" : "stroke-white"}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span className="display text-[1.375rem] leading-none whitespace-nowrap">
        Nikhaar <span className="font-medium">Foundation</span>
      </span>
    </span>
  );
}
