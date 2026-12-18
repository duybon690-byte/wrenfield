import Image from "next/image";

const authors = [
  {
    name: "Kyle Brennan, CFP®",
    role: "Co-Founder & Lead Planner",
    bio: "Started Wrenfield in a Highlands office above a bike shop in 2009. Wrote chapters 1, 4 and 9.",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=700&q=80",
    alt: "Kyle Brennan",
  },
  {
    name: "Alicia Moreno, CFP®, EA",
    role: "Director of Tax Planning",
    bio: "An IRS Enrolled Agent who has prepared more than 1,400 returns. Wrote chapters 2 and 5.",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=700&q=80",
    alt: "Alicia Moreno",
  },
  {
    name: "Jordan Whitaker, CFA",
    role: "Chief Investment Officer",
    bio: "Spent eleven years managing institutional pension assets before joining Wrenfield. Wrote chapter 3.",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
    alt: "Jordan Whitaker",
  },
] as const;

export function Authors() {
  return (
    <section className="bg-sage py-[70px] min-[941px]:py-[100px]" aria-labelledby="authors-heading">
      <div className="mx-auto w-full max-w-[1140px] px-7">
        <h2 id="authors-heading" className="text-[clamp(34px,3.6vw,48px)]">
          Written by planners, not marketers.
        </h2>
        <div className="mt-[50px] grid gap-[30px] min-[941px]:grid-cols-3">
          {authors.map((author) => (
            <article key={author.name} className="overflow-hidden rounded-xl bg-cream">
              <div className="relative h-[280px]">
                <Image
                  src={author.src}
                  alt={author.alt}
                  fill
                  sizes="(min-width: 941px) 340px, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="px-6 pt-[22px] pb-[26px]">
                <h3 className="text-[22px]">{author.name}</h3>
                <p className="text-sm font-medium text-forest-2">{author.role}</p>
                <p className="mt-2.5 text-[15px] text-muted">{author.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
