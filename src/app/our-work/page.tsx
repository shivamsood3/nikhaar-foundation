import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { Arrow, Button, Container, PageHero } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { campaigns, programs } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Our Programmes | Water, clean air and children's welfare in Delhi",
  description:
    "Nikhaar Foundation runs four programmes in Delhi's underserved neighbourhoods: water conservation and access, children's education and welfare, clean air and environment, and civic awareness campaigns.",
  path: "/our-work",
});

const fields = [
  { panel: "bg-white", body: "text-ink-soft", marker: "bg-pump" },
  { panel: "bg-pump text-white", body: "text-white/90", marker: "bg-wall" },
  { panel: "bg-white", body: "text-ink-soft", marker: "bg-pump" },
  { panel: "bg-ink text-white", body: "text-white/85", marker: "bg-wall" },
];

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Water, children, clean air, and the campaigns around them."
        lead="Four programmes in Delhi’s underserved neighbourhoods, several of them run with the Delhi Police."
      />

      {programs.map((program, i) => {
        const f = fields[i % fields.length];
        return (
          <section
            key={program.slug}
            id={program.slug}
            className={`grid scroll-mt-[4.5rem] lg:grid-cols-2 ${f.panel}`}
          >
            <Photo
              src={program.image}
              alt={program.imageAlt}
              className={`aspect-[4/3] lg:aspect-auto lg:min-h-[42rem] ${i % 2 ? "lg:order-2" : ""}`}
            />
            <div
              className={`flex flex-col justify-center px-5 py-14 sm:px-8 lg:max-w-[41rem] lg:px-12 lg:py-20 xl:px-16 ${
                i % 2 ? "lg:ml-auto lg:w-full" : ""
              }`}
            >
              <h2 className="display text-[2.25rem] lg:text-[3rem]">{program.title}</h2>
              <p className={`mt-6 text-lg leading-relaxed ${f.body}`}>{program.body}</p>
              <ul className="mt-8 space-y-3.5">
                {program.points.map((point) => (
                  <li key={point} className="flex gap-3.5 text-lg leading-snug">
                    <span
                      className={`mt-[0.45em] h-2.5 w-2.5 shrink-0 rounded-[50%_50%_50%_0] rotate-[135deg] ${f.marker}`}
                      aria-hidden
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section>
        <Container className="py-16 lg:py-28">
          <h2 className="display text-[2.25rem] lg:text-[3.5rem]">On the ground</h2>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {campaigns.slice(3).map((c) => (
              <figure key={c.image}>
                <Photo
                  src={c.image}
                  alt={c.caption}
                  className="aspect-[4/3]"
                  position="center 25%"
                />
                <figcaption className="mt-3 text-base leading-relaxed text-ink-soft">
                  {c.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-wall">
        <Container className="flex flex-wrap items-end justify-between gap-8 py-16 lg:py-24">
          <h2 className="display max-w-2xl text-[2.25rem] lg:text-[3.5rem]">
            Help pay for what comes next.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button href="/support#donate">
              Donate <Arrow />
            </Button>
            <Button href="/csr" variant="secondary">
              Partner through CSR
            </Button>
          </div>
        </Container>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work" },
        ])}
      />
    </>
  );
}
