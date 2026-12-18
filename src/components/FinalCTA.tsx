import { ctaClass } from "@/components/cta";

export function FinalCTA() {
  return (
    <section className="py-[70px] text-center min-[941px]:py-[100px]" aria-labelledby="final-heading">
      <div className="mx-auto w-full max-w-[1140px] px-7">
        <h2
          id="final-heading"
          className="mx-auto mb-[18px] max-w-[760px] text-[clamp(34px,3.6vw,48px)]"
        >
          A clearer plan starts with a single afternoon of reading.
        </h2>
        <p className="mx-auto mb-8 max-w-[560px] text-muted">
          Grab a coffee, open the Playbook and work through the Chapter 1
          worksheet. Most readers tell us it&apos;s the first time they&apos;ve
          seen their finances on one page.
        </p>
        <a href="#get" className={`${ctaClass} inline-block px-[34px] py-4`}>
          Get the Free Guide
        </a>
      </div>
    </section>
  );
}
