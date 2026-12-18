import Image from "next/image";

const limits = [
  ["401(k) / 403(b) employee deferral", "$24,500"],
  ["Catch-up, age 50+", "$8,000"],
  ["Super catch-up, ages 60–63", "$11,250"],
  ["Traditional / Roth IRA", "$7,500"],
  ["HSA, family coverage", "$8,750"],
] as const;

export function Excerpt() {
  return (
    <section className="bg-forest text-[#e9efe6]" aria-labelledby="excerpt-heading">
      <h2 id="excerpt-heading" className="sr-only">
        From Chapter 4, Retirement Income
      </h2>
      <div className="grid min-[941px]:grid-cols-2">
        <div className="relative min-h-[300px] min-[941px]:min-h-[520px]">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80"
            alt="Rocky Mountain ridgeline at sunrise"
            fill
            sizes="(min-width: 941px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="max-w-[620px] px-7 py-[60px] min-[941px]:px-[70px] min-[941px]:py-[90px]">
          <p className="text-[12px] tracking-[0.18em] text-[#a9c2ad] uppercase">
            From Chapter 4 · Retirement Income
          </p>
          <blockquote className="mt-[22px] mb-[26px] font-serif text-[30px] leading-[1.3] font-normal text-white">
            “The goal isn&apos;t to die with the most money. It&apos;s to spend
            confidently in your sixties, without fear that you&apos;ll run short
            in your nineties.”
          </blockquote>
          <p className="text-base text-[#c3d1c4]">
            Below is one of the reference tables you&apos;ll find in the guide —
            the 2027 retirement account contribution limits, updated for the
            latest IRS cost-of-living adjustments.
          </p>
          <table className="mt-[30px] w-full border-collapse border-t border-[#3e6a50] text-[15px]">
            <caption className="sr-only">
              2027 retirement account contribution limits
            </caption>
            <tbody>
              {limits.map(([label, amount]) => (
                <tr key={label}>
                  <th
                    scope="row"
                    className="border-b border-[#3e6a50] py-2.5 pr-4 text-left font-normal text-[#e9efe6]"
                  >
                    {label}
                  </th>
                  <td className="border-b border-[#3e6a50] py-2.5 text-right font-medium whitespace-nowrap text-white">
                    {amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[12.5px] text-[#8fa995]">
            Figures reflect published or projected limits at time of writing;
            see guide for sources.
          </p>
        </div>
      </div>
    </section>
  );
}
