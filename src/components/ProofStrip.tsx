const stats = [
  ["6,200+", "downloads of past editions"],
  ["$1.3B", "advised for 780 households*"],
  ["11", "CFP® professionals on staff"],
  ["Fee-only", "fiduciary since 2009"],
] as const;

export function ProofStrip() {
  return (
    <section
      aria-label="Credentials"
      className="border-y border-[#e3dccd] py-[26px] text-[14.5px] text-muted"
    >
      <div className="mx-auto flex w-full max-w-[1140px] flex-wrap justify-between gap-x-[30px] gap-y-4 px-7">
        {stats.map(([figure, label]) => (
          <p key={figure}>
            <strong className="mr-1.5 font-serif text-[22px] font-semibold text-ink">
              {figure}
            </strong>
            {label}
          </p>
        ))}
      </div>
    </section>
  );
}
