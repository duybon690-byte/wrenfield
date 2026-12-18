import { LeadForm } from "@/components/LeadForm";

const facts = [
  ["9 chapters", " covering every area of your plan"],
  ["2027 tax tables", ", contribution limits & RMD ages"],
  ["3 worksheets", " you can fill out tonight"],
  ["A 12-point checklist", " to vet any advisor"],
] as const;

function BookMock() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[250px] w-[190px] shrink-0 -rotate-3 rounded-[2px_6px_6px_2px] bg-forest px-5 py-[22px] text-[#f4efe3]"
      style={{
        boxShadow:
          "14px 16px 0 -2px #e8e1d2, 14px 16px 0 -1px #cfc6b2, 22px 30px 40px rgba(31,61,43,.28)",
      }}
    >
      <span className="absolute top-0 bottom-0 left-2.5 w-0.5 bg-white/12" />
      <p className="text-[9px] tracking-[0.2em] uppercase opacity-75">
        Wrenfield Wealth Partners
      </p>
      <p className="mt-3.5 font-serif text-[22px] leading-[1.1] font-normal">
        The Financial Planning Playbook
      </p>
      <div
        className="absolute inset-x-0 top-[168px] h-[46px]"
        style={{
          background:
            "linear-gradient(160deg,transparent 48%,#2d5a40 49%),linear-gradient(200deg,transparent 52%,#3c7051 53%)",
        }}
      />
      <div className="absolute top-[150px] right-5 h-10 w-10 rounded-full bg-clay" />
      <div className="absolute right-5 bottom-5 left-5 flex justify-between border-t border-white/25 pt-2.5 text-[10px] tracking-[0.14em] uppercase">
        <span>2027 Edition</span>
        <span>48 pp.</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="pt-10 pb-[90px]">
      <div className="mx-auto grid w-full max-w-[1140px] items-start gap-10 px-7 min-[941px]:grid-cols-[1.05fr_0.95fr] min-[941px]:gap-[70px]">
        <div>
          <span className="inline-block rounded-full bg-sage px-3 py-[5px] text-[13px] font-bold text-forest-2">
            Free guide · 2027 edition
          </span>
          <h1 className="mt-5 mb-[22px] text-[clamp(40px,4.6vw,62px)]">
            The Comprehensive Financial Planning{" "}
            <i className="text-forest-2">Playbook</i>
          </h1>
          <p className="max-w-[520px] text-[19px] text-muted">
            Forty-eight pages on how the pieces of your financial life fit
            together — written by the CFP® professionals who build these plans
            for Colorado families every week. No jargon, no sales pitch.
          </p>
          <div className="mt-11 flex flex-col items-start gap-[34px] min-[561px]:flex-row min-[561px]:items-center">
            <BookMock />
            <ul className="list-none text-[15px] text-muted">
              {facts.map(([lead, rest]) => (
                <li
                  key={lead}
                  className="border-b border-dashed border-[#d6d0c1] py-2"
                >
                  <b className="font-bold text-ink">{lead}</b>
                  {rest}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside
          id="get"
          className="scroll-mt-6 rounded-[14px] border border-[#e6e0d2] bg-white p-[34px] min-[941px]:sticky min-[941px]:top-6"
          style={{
            boxShadow:
              "0 1px 0 #e6e0d2, 0 24px 48px -28px rgba(31,61,43,.35)",
          }}
        >
          <LeadForm />
        </aside>
      </div>
    </section>
  );
}
