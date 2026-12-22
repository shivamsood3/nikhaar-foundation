import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { Arrow, Button, Container } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Impact | 3,000+ people with water at their doorstep in Delhi",
  description:
    "Case study of the community water pump Nikhaar Foundation gifted to Indira Gandhi Camp, Kasturba Nagar, and how a small Delhi NGO reports what it delivers.",
  path: "/impact",
});

const rules = [
  {
    title: "People, not impressions",
    body: "A campaign that reached a lot of phones has not necessarily reached anybody. We report a place and an estimate of the people served there.",
  },
  {
    title: "What we did, not what we hope follows",
    body: "The pump serves roughly 3,000 people. We have not measured hours saved, illness prevented or income gained, so we do not claim them.",
  },
  {
    title: "An answer when you ask",
    body: `Any donor or CSR partner can ask what their contribution paid for. Write to ${site.email}.`,
  },
];

export default function ImpactPage() {
  return (
    <>
      <section className="bg-wall">
        <Container className="pt-10 pb-14 lg:pt-14 lg:pb-20">
          <h1>
            <span className="display block text-[6rem] leading-[0.82] sm:text-[11rem] lg:text-[16rem] xl:text-[19rem]">
              3,000
            </span>
            <span className="display mt-5 block max-w-4xl text-[1.75rem] lg:mt-8 lg:text-[3rem]">
              people, roughly, with water at their doorstep in Indira Gandhi Camp.
            </span>
          </h1>
        </Container>
      </section>

      <section className="grid lg:grid-cols-2">
        <Photo
          src="/images/water-pump-installed.webp"
          alt="The blue water pump installed at Indira Gandhi Camp, covered in flower petals"
          className="aspect-square"
          priority
        />
        <Photo
          src="/images/water-pump-community.webp"
          alt="Shivam Sood with residents of Indira Gandhi Camp beside the newly installed pump"
          className="aspect-square"
          position="center 30%"
        />
      </section>

      <section>
        <Container className="grid gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:py-28">
          <h2 className="display text-[2.25rem] lg:col-span-5 lg:text-[3.25rem]">
            One pump in Kasturba Nagar
          </h2>
          <div className="space-y-6 text-xl leading-relaxed text-ink-soft lg:col-span-7">
            <p className="text-ink">
              Nikhaar Foundation gifted a water pump to Indira Gandhi Camp, a
              settlement in Kasturba Nagar, Delhi. It brings water door to door for
              around 3,000 people.
            </p>
            <p>
              We lead with it because it is the clearest example of what we ask
              people to fund: a known problem in a named place, a physical fix, and a
              number of people you can count.
            </p>
            <p>
              For companies, a project like this falls under safe drinking water in
              Schedule VII (i) of the Companies Act.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-pump text-white">
        <Container className="py-16 lg:py-28">
          <h2 className="display max-w-3xl text-[2.25rem] lg:text-[3.5rem]">
            How we count, so you can hold us to it
          </h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 lg:mt-16 lg:grid-cols-3">
            {rules.map((r) => (
              <div key={r.title}>
                <h3 className="display text-[1.5rem] text-wall">{r.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/90">{r.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="flex flex-wrap items-end justify-between gap-8 py-16 lg:py-24">
          <h2 className="display max-w-2xl text-[2.25rem] lg:text-[3.5rem]">
            Fund the next one.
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
          { name: "Impact", path: "/impact" },
        ])}
      />
    </>
  );
}
