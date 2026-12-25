import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Container, Phoenix } from "@/components/ui";
import { type Member, members, site } from "@/content/site";

const description = `Meet the students of ${site.legalName}, the Science Olympiad team at ${site.school} in ${site.location}.`;

export const metadata: Metadata = {
  title: "Meet Our Team",
  description,
  alternates: { canonical: "/team" },
  openGraph: {
    type: "website",
    url: `${site.url}/team`,
    siteName: site.legalName,
    title: `Meet Our Team | ${site.legalName}`,
    description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.description }],
  },
};

/** Neutral head-and-shoulders outline shown until a member has a photo. */
function HeadshotPlaceholder() {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 200" className="absolute inset-0 size-full" fill="#d3def8">
      <circle cx="80" cy="84" r="30" />
      <path d="M18 200c0-40 26-66 62-66s62 26 62 66z" />
    </svg>
  );
}

function MemberCard({ member: m }: { member: Member }) {
  return (
    <li>
      <div className="relative aspect-[4/5] overflow-hidden rounded-sheet border border-rule bg-sky">
        {m.photo ? (
          <Image
            src={m.photo}
            alt={`Headshot of ${m.name}`}
            fill
            sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 50vw"
            className="object-cover"
          />
        ) : (
          <HeadshotPlaceholder />
        )}
      </div>
      <p className="mt-3 font-display text-[18px] font-semibold leading-tight tracking-[-0.025em] text-ink">
        {m.name}
      </p>
      {m.role ? <p className="mt-1 text-[14px] font-medium text-blue">{m.role}</p> : null}
      {m.events?.length ? <p className="mt-1 text-[14px] text-muted">{m.events.join(", ")}</p> : null}
    </li>
  );
}

/** Captains sit on their own row above the rest of the roster. */
const captains = members.filter((m) => m.role === "Captain");
const others = members.filter((m) => m.role !== "Captain");

export default function TeamPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pb-20 pt-6 sm:pb-28 sm:pt-10">
        <Container>
          <div className="on-deep relative overflow-hidden rounded-sheet bg-blue">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:40px_40px]"
            />
            <Phoenix
              tone="duo"
              priority
              className="absolute -right-6 -top-8 h-48 w-auto max-w-none opacity-95 sm:h-64 md:-right-[26%] md:top-1/2 md:h-[135%] md:-translate-y-1/2 lg:-right-[8%] xl:right-[2%]"
            />
            <div className="relative flex min-h-[27rem] flex-col justify-end p-6 md:min-h-[25rem] md:p-10">
              <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-white">
                Meet Our Team
              </h1>
              <p className="mt-5 max-w-[46ch] text-[17px] md:max-w-[34ch] lg:max-w-[42ch] leading-[1.6] text-[#e8eefd]">
                The students behind {site.legalName}, competing in {site.division} Science Olympiad
                for {site.school}.
              </p>
            </div>
          </div>

          <section aria-labelledby="roster-title" className="mt-14 sm:mt-20">
            <h2
              id="roster-title"
              className="font-display text-[22px] font-semibold tracking-[-0.025em] text-ink"
            >
              {site.season} roster
            </h2>
            <div className="mt-5 space-y-9 border-t-[1.5px] border-ink pt-8 sm:space-y-11">
              {[captains, others].map((group, i) =>
                group.length > 0 ? (
                  <ul
                    key={i}
                    className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-11 lg:grid-cols-6"
                  >
                    {group.map((m) => (
                      <MemberCard key={m.name} member={m} />
                    ))}
                  </ul>
                ) : null,
              )}
            </div>
          </section>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
