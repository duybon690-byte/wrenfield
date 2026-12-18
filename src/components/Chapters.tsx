const chapters = [
  {
    number: "Chapter 1",
    title: "Your Financial Baseline",
    body: "A one-page net worth and cash-flow snapshot — and why most people underestimate their spending by 18%.",
  },
  {
    number: "Chapter 2",
    title: "Taxes Are a Lifetime Bill",
    body: "Bracket management, Roth conversions and the “tax torpedo” hiding inside Social Security.",
  },
  {
    number: "Chapter 3",
    title: "Investing With a Purpose",
    body: "Matching each dollar to a goal and a time horizon, plus an honest look at fees.",
  },
  {
    number: "Chapter 4",
    title: "Retirement Income",
    body: "Building a paycheck from savings, the 4% rule's blind spots and guardrail-based withdrawals.",
  },
  {
    number: "Chapter 5",
    title: "Social Security & Medicare",
    body: "Claiming strategies for couples, IRMAA surcharges and the Medicare enrollment calendar.",
  },
  {
    number: "Chapter 6",
    title: "Protecting What You've Built",
    body: "Life, disability, umbrella and long-term care coverage — how much is enough.",
  },
  {
    number: "Chapter 7",
    title: "Estate Planning Essentials",
    body: "Wills, revocable trusts, beneficiary designations and the documents every adult needs.",
  },
  {
    number: "Chapter 8",
    title: "Giving With Intention",
    body: "Donor-advised funds, qualified charitable distributions and bunching deductions.",
  },
  {
    number: "Chapter 9",
    title: "Choosing an Advisor",
    body: "Fiduciary vs. suitability, how advisors are paid and the 12 questions to ask in a first meeting.",
  },
] as const;

export function Chapters() {
  return (
    <section className="py-[70px] min-[941px]:py-[100px]" aria-labelledby="chapters-heading">
      <div className="mx-auto w-full max-w-[1140px] px-7">
        <div className="mb-14 grid items-end gap-10 min-[941px]:grid-cols-2 min-[941px]:gap-[60px]">
          <h2 id="chapters-heading" className="text-[clamp(34px,3.6vw,48px)]">
            What&apos;s inside the Playbook
          </h2>
          <p className="text-muted">
            Each chapter ends with three questions to ask yourself and one
            action you can take this month. Read it cover to cover, or jump
            straight to what&apos;s keeping you up at night.
          </p>
        </div>
        <div className="chapter-grid">
          {chapters.map((chapter) => (
            <article key={chapter.number}>
              <p className="font-serif text-[17px] italic text-clay">
                {chapter.number}
              </p>
              <h3 className="mt-1.5 mb-2 text-[23px]">{chapter.title}</h3>
              <p className="text-[15px] text-muted">{chapter.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
