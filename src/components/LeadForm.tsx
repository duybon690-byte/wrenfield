"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ctaClass } from "@/components/cta";

const stages = [
  "Building wealth (career & family)",
  "5–10 years from retirement",
  "Recently retired",
  "Navigating a transition (sale, inheritance, divorce)",
] as const;

const controlClass =
  "w-full rounded-lg border border-[#d5cfc0] bg-cream px-3.5 py-3 font-sans text-base text-ink focus:border-forest-2 focus:shadow-[0_0_0_3px_rgb(45_90_64_/_0.15)] focus:outline-none";

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const noteId = useId();

  useEffect(() => {
    if (submitted) {
      headingRef.current?.focus();
    }
  }, [submitted]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="py-5 text-center" role="status">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mb-2.5 text-[28px] outline-none"
        >
          Check your inbox.
        </h2>
        <p className="text-muted">
          Your copy of the Playbook is on its way. While you wait, you&apos;re
          welcome to book a free 20-minute call with one of our planners.
        </p>
        <a
          className={`${ctaClass} mt-5 block w-full py-[15px]`}
          href="tel:+13035186642"
        >
          Call (303) 518-6642
        </a>
      </div>
    );
  }

  return (
    <>
      <h2 className="mb-1.5 text-[28px]">Get your free copy</h2>
      <p className="mb-[22px] text-[15px] text-muted">
        We&apos;ll email the PDF instantly. Prefer print? Check the box and
        we&apos;ll mail one.
      </p>
      <form aria-describedby={noteId} onSubmit={onSubmit}>
        <div className="grid grid-cols-1 gap-3 min-[561px]:grid-cols-2">
          <div className="mb-3.5">
            <label htmlFor="first-name" className="mb-[5px] block text-sm font-medium">
              First name
            </label>
            <input
              id="first-name"
              name="firstName"
              autoComplete="given-name"
              required
              className={controlClass}
            />
          </div>
          <div className="mb-3.5">
            <label htmlFor="last-name" className="mb-[5px] block text-sm font-medium">
              Last name
            </label>
            <input
              id="last-name"
              name="lastName"
              autoComplete="family-name"
              required
              className={controlClass}
            />
          </div>
        </div>
        <div className="mb-3.5">
          <label htmlFor="email" className="mb-[5px] block text-sm font-medium">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            className={controlClass}
          />
        </div>
        <div className="mb-3.5">
          <label htmlFor="life-stage" className="mb-[5px] block text-sm font-medium">
            Where are you in life right now?
          </label>
          <select
            id="life-stage"
            name="lifeStage"
            defaultValue={stages[0]}
            className={controlClass}
          >
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3.5 flex items-start gap-2.5 text-[14.5px]">
          <input
            id="print-copy"
            name="printCopy"
            type="checkbox"
            className="mt-[5px] h-4 w-4 shrink-0 accent-forest"
          />
          <label htmlFor="print-copy" className="font-normal">
            Also mail me a printed copy (Colorado residents)
          </label>
        </div>
        <button type="submit" className={`${ctaClass} block w-full py-[15px]`}>
          Send Me the Guide
        </button>
        <p id={noteId} className="mt-3.5 text-[12.5px] text-muted">
          We respect your inbox. You&apos;ll receive the guide plus our monthly
          letter, <em>The Trailhead</em>. Unsubscribe anytime.
        </p>
      </form>
    </>
  );
}
