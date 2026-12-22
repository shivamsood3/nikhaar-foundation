import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { Registrations } from "@/components/registrations";
import { Arrow, Button, Container, PageHero } from "@/components/ui";
import { compliance, site } from "@/lib/site";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Nikhaar Foundation | Founder, mission and governance",
  description:
    "Nikhaar Foundation is a Delhi-based Indian NGO founded by Shivam Sood, registered under Section 12A and Section 80G of the Income Tax Act, and holding CSR-1 registration (CSR00107287) with the Ministry of Corporate Affairs.",
  path: "/about",
});

const founderPersonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/about#founder`,
  name: "Shivam Sood",
  jobTitle: "Founder",
  worksFor: { "@id": `${site.url}/#organization` },
  url: `${site.url}/about`,
  nationality: { "@type": "Country", name: "India" },
  sameAs: [site.instagram],
};

const principles = [
  {
    title: "Go where the basics are missing",
    body: "Water, clean air and children’s welfare are the things a community can least afford to go without, so that is where we work.",
  },
  {
    title: "Fix the thing, then hand it over",
    body: "The pump at Indira Gandhi Camp was a gift to the people who live there.",
  },
  {
    title: "Consistency over spectacle",
    body: "Small, consistent effort changes more than big, occasional gestures.",
  },
  {
    title: "Say what actually happened",
    body: "We report what we did, where, and for roughly how many people, and leave out what we did not measure.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A small foundation, close to the ground in Delhi."
        lead="We work on water conservation, clean air, and the education and welfare of children."
      />

      <Photo
        src="/images/childrens-welfare.webp"
        alt="Around thirty children from the community with the Nikhaar team on a park lawn"
        className="aspect-[4/3] lg:aspect-[2/1]"
        position="center 22%"
        priority
      />

      <section>
        <Container className="grid gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <p lang="hi" className="font-deva text-[4.5rem] leading-tight text-pump lg:text-[7rem]">
              निखार
            </p>
            <h2 className="display text-[1.75rem] lg:text-[2.25rem]">
              Nikhaar: a glow, a coming into bloom.
            </h2>
          </div>
          <div className="space-y-6 text-xl leading-relaxed text-ink-soft lg:col-span-7 lg:pt-6">
            <p className="text-ink">
              The name is close to what we are trying to do: clear the obstacles that
              keep a family or a child from what they are already capable of.
            </p>
            <p>
              So far that has meant a water pump for a settlement, a painting
              competition that gave children a stage, a Diwali campaign that asked a
              neighbourhood to rethink a habit, and drives to clear litter from shared
              streets.
            </p>
            <p>
              We are not a large organisation. What we offer a funder is a short
              distance between the money and the ground.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-pump text-white">
        <Container className="py-16 lg:py-28">
          <h2 className="display text-[2.25rem] lg:text-[3.5rem]">How we work</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:mt-16">
            {principles.map((p) => (
              <div key={p.title}>
                <h3 className="display text-[1.625rem] text-wall">{p.title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-white/90">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="grid lg:grid-cols-2">
        <Photo
          src="/images/water-pump-community.webp"
          alt="Shivam Sood, founder, with residents of Indira Gandhi Camp"
          className="aspect-square lg:aspect-auto lg:min-h-[40rem]"
          position="center 20%"
        />
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:max-w-[41rem] lg:px-16 lg:py-20">
          <h2 className="display text-[2.25rem] lg:text-[3.25rem]">Shivam Sood</h2>
          <p className="mt-2 text-lg font-semibold text-pump">Founder</p>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            Shivam founded Nikhaar Foundation and writes and speaks about business,
            money, and what the numbers don’t tell you. If you are thinking of funding
            the work, you can reach him directly.
          </p>
          <div className="mt-8">
            <Button href="/contact">
              Get in touch <Arrow />
            </Button>
          </div>
        </div>
      </section>

      <section id="compliance" className="scroll-mt-20 bg-plaster">
        <Container className="py-16 lg:py-28">
          <h2 className="display text-[2.25rem] lg:text-[3.5rem]">Registrations</h2>
          <div className="mt-10">
            <Registrations />
          </div>
          <div className="mt-10 grid gap-x-12 gap-y-8 lg:mt-14 lg:grid-cols-3">
            {compliance.map((c) => (
              <div key={c.label}>
                <h3 className="text-xl font-semibold">{c.label}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{c.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-lg">
            For copies of our certificates, write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-pump underline decoration-wall decoration-2 underline-offset-4"
            >
              {site.email}
            </a>
            .
          </p>
        </Container>
      </section>

      <JsonLd data={founderPersonLd} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}
