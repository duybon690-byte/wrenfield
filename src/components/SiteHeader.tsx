export function SiteHeader() {
  return (
    <header className="py-[22px]">
      <div className="mx-auto flex w-full max-w-[1140px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-7">
        <a
          href="/"
          className="flex items-center gap-2.5 text-[16px] font-bold tracking-[-0.01em] text-ink no-underline min-[561px]:text-[19px]"
        >
          <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="h-[30px] w-[30px] shrink-0"
          >
            <circle cx="16" cy="16" r="16" fill="#1f3d2b" />
            <path
              d="M6 21l6-7 4 4 3-3 7 6"
              fill="none"
              stroke="#faf7f0"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="21" cy="10" r="2.4" fill="#c97b4a" />
          </svg>
          Wrenfield Wealth Partners
        </a>
        <a
          href="tel:+13035186642"
          className="ml-auto text-[13px] text-muted no-underline min-[561px]:text-[15px]"
        >
          Questions? <b className="font-bold text-ink">(303) 518-6642</b>
        </a>
      </div>
    </header>
  );
}
