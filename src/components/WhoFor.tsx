import Image from "next/image";
import { ctaClass } from "@/components/cta";

const checks = [
  <>
    You&apos;ve saved diligently but aren&apos;t sure your accounts add up to an
    actual <strong className="font-bold text-ink">plan</strong>.
  </>,
  <>
    You&apos;re within ten years of retirement and want to know{" "}
    <strong className="font-bold text-ink">when</strong> you can stop working.
  </>,
  <>
    You have a CPA, an attorney and a 401(k) — but no one looking at the whole
    picture.
  </>,
  <>
    You&apos;ve recently received an inheritance, a bonus or proceeds from a home
    or business sale.
  </>,
  <>
    You want to understand what a good financial planner should actually do
    before you hire one.
  </>,
];

export function WhoFor() {
  return (
    <section className="py-[70px] min-[941px]:py-[100px]" aria-labelledby="who-heading">
      <div className="mx-auto grid w-full max-w-[1140px] items-center gap-10 px-7 min-[941px]:grid-cols-[0.9fr_1.1fr] min-[941px]:gap-20">
        <div className="relative h-[340px] overflow-hidden rounded-xl min-[941px]:h-[520px]">
          <Image
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1100&q=80"
            alt="Couple meeting with a financial planner"
            fill
            sizes="(min-width: 941px) 480px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 id="who-heading" className="text-[clamp(34px,3.6vw,48px)]">
            This guide is for you if…
          </h2>
          <ul className="mt-[30px] list-none">
            {checks.map((item, index) => (
              <li
                key={index}
                className="relative border-b border-[#e3dccd] py-4 pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-[19px] left-0 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-sage"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
                    <path
                      d="M6 12.5l4 4 8-9"
                      fill="none"
                      stroke="#1f3d2b"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#get"
            className={`${ctaClass} mt-[34px] inline-block px-[30px] py-[15px]`}
          >
            Download the Playbook
          </a>
        </div>
      </div>
    </section>
  );
}
