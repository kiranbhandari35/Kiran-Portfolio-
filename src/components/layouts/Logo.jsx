function Logo({ onDark = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          onDark
            ? "bg-accent-soft/15 text-accent-soft ring-1 ring-white/10"
            : "bg-accent text-surface shadow-[0_6px_16px_rgba(47,107,90,0.25)]"
        }`}
      >
        <span className="text-[13px] font-extrabold tracking-[0.06em]">KB</span>
      </div>
      <div className="leading-tight hidden sm:block">
        <p
          className={`text-[15px] font-bold tracking-tight ${
            onDark ? "text-surface" : "text-ink"
          }`}
        >
          Kiran Bhandari
        </p>
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
            onDark ? "text-mist-deep/70" : "text-muted"
          }`}
        >
          Civil Engineer
        </p>
      </div>
    </div>
  );
}

export default Logo;
