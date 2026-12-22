import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { Photo } from "@/components/photo";
import { Registrations } from "@/components/registrations";
import { Arrow, Button, Container } from "@/components/ui";
import { getPost } from "@/content/blog/posts";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { site, upi } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: `${site.name} | 80G and CSR-1 registered NGO in Delhi`,
  description:
    "Nikhaar Foundation is a 12A, 80G and CSR-1 registered NGO in Delhi working on water conservation, clean air, and children's welfare. Founded by Shivam Sood. Donations are tax deductible under Section 80G. CSR Registration Number CSR00107287.",
  path: "/",
});

const reading = [
  "how-to-donate-to-an-ngo-in-india-80g-tax-deduction",
  "how-to-pick-csr-implementing-agency-india",
  "csr-rules-india-section-135-schedule-vii-csr-2-guide",
].flatMap((slug) => getPost(slug) ?? []);

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-wall">
        <div className="relative aspect-[5/4] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%]">
          <Image
            src="/images/water-is-a-human-right.webp"
            alt="A stencil on a yellow wall: a girl carrying a bucket, beside the words Water is a human right and #DefendWater"
            fill
            priority
            className="wall-fade object-cover object-[50%_60%] lg:object-[50%_82%]"
          />
        </div>
        <Container className="relative pt-3 pb-14 lg:flex lg:min-h-[min(46rem,calc(100svh-4.5rem))] lg:items-center lg:py-16">
          <div className="lg:w-[52%]">
            <h1 className="display text-[3.25rem] leading-[0.94] sm:text-7xl lg:text-[4.25rem] xl:text-[6rem]">
              Water should come to her.
            </h1>
            <p className="mt-6 max-w-md text-xl leading-normal lg:mt-8">
              Nikhaar Foundation works on water, clean air and children’s
              welfare in Delhi’s underserved neighbourhoods.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/support#donate">
                Donate <Arrow />
              </Button>
              <Button href="/csr" variant="secondary">
                Partner through CSR
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-pump text-white">
        <div className="grid lg:grid-cols-2">
          <Photo
            src="/images/water-pump-installed.webp"
            alt="The blue water pump installed at Indira Gandhi Camp, covered in flower petals and marigolds"
            className="aspect-[4/3] lg:aspect-auto lg:min-h-[44rem]"
            position="60% 60%"
          />
          <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:px-16 lg:py-20">
            <h2 className="display text-[2.25rem] lg:text-[3.25rem]">
              In Indira Gandhi Camp, now it does.
            </h2>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/90">
              We gifted this pump to the camp in Kasturba Nagar. It brings water
              door to door.
            </p>
            <p className="mt-10 lg:mt-14">
              <span className="display block text-[5.5rem] leading-[0.85] text-wall sm:text-[8rem] xl:text-[10rem]">
                3,000
              </span>
              <span className="mt-4 block text-xl">
                people, roughly, with water at their doorstep
              </span>
            </p>
            <div className="mt-10">
              <Button href="/impact" variant="ghost">
                Read about the pump <Arrow />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <Container className="py-16 lg:py-28">
          <h2 className="display max-w-3xl text-[2.25rem] lg:text-[3.5rem]">
            We also work for clean air, and for children.
          </h2>

          <div className="mt-10 grid gap-x-8 gap-y-12 lg:mt-16 lg:grid-cols-12 lg:gap-y-20">
            <Link href="/our-work#children" className="group lg:col-span-7">
              <Photo
                src="/images/childrens-welfare.webp"
                alt="Around thirty children from the community with the Nikhaar team on a park lawn"
                className="aspect-[4/3]"
              />
              <h3 className="display mt-5 text-[1.75rem] decoration-wall decoration-4 underline-offset-8 group-hover:underline">
                Children
              </h3>
              <p className="mt-2 max-w-lg text-lg text-ink-soft">
                Learning support, creative outlets, and the basics of a safe,
                dignified childhood.
              </p>
            </Link>
            <Link
              href="/our-work#children"
              className="group lg:col-span-5 lg:self-end"
            >
              <Photo
                src="/images/painting-competition.webp"
                alt="Three children hold their painting competition certificates beside Delhi Police officers and the Nikhaar team"
                className="aspect-[4/3] lg:aspect-square"
                position="62% center"
              />
              <p className="mt-4 text-lg text-ink-soft">
                Winners at the painting competition we held with the Delhi Police.
              </p>
            </Link>
            <Link href="/our-work#air" className="group lg:col-span-5">
              <Photo
                src="/images/waste-segregation.webp"
                alt="Sacks of sorted waste being loaded during a neighbourhood collection drive"
                className="aspect-[4/3] lg:aspect-square"
              />
              <p className="mt-4 text-lg text-ink-soft">
                Collecting and sorting waste on a neighbourhood drive.
              </p>
            </Link>
            <Link href="/our-work#air" className="group lg:col-span-7">
              <Photo
                src="/images/cracker-free-diwali.webp"
                alt="Children, residents and a police officer under yellow banners reading Let's celebrate a cracker free Diwali, #MyRightToBreathe"
                className="aspect-[4/3]"
                position="center 40%"
              />
              <h3 className="display mt-5 text-[1.75rem] decoration-wall decoration-4 underline-offset-8 group-hover:underline">
                Clean air
              </h3>
              <p className="mt-2 max-w-lg text-lg text-ink-soft">
                Cracker-free Diwali drives with the Delhi Police, and cleanups in
                shared streets.
              </p>
            </Link>
          </div>
        </Container>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="bg-wall">
          <div className="flex h-full flex-col px-5 py-14 sm:px-8 lg:ml-auto lg:max-w-[41rem] lg:px-12 lg:py-20">
            <h2 className="display text-[2.25rem] lg:text-[3rem]">Give as a person</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              Pay from any UPI app. Email us the reference and your PAN for an 80G
              receipt.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="display text-[1.375rem] sm:text-[1.75rem]">{upi.id}</span>
              <CopyButton value={upi.id} label="Copy UPI ID" />
            </div>
            <div className="mt-10 lg:mt-auto lg:pt-12">
              <Button href="/support#donate">
                QR code and bank details <Arrow />
              </Button>
            </div>
          </div>
        </div>
        <div className="bg-ink text-white">
          <div className="flex h-full flex-col px-5 py-14 sm:px-8 lg:max-w-[41rem] lg:px-12 lg:py-20">
            <h2 className="display text-[2.25rem] lg:text-[3rem]">Give as a company</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-white/85">
              We are CSR-1 registered, so CSR funds can go to our water, education
              and environment work under Schedule VII.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="display text-[1.375rem] text-wall sm:text-[1.75rem]">
                {site.csrNumber}
              </span>
            </div>
            <div className="mt-10 lg:mt-auto lg:pt-12">
              <Button href="/csr" variant="wall">
                How a partnership works <Arrow />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <Container className="pt-16 lg:pt-24">
          <h2 className="display text-[1.75rem] lg:text-[2.25rem]">
            Check us before you fund us
          </h2>
          <div className="mt-8">
            <Registrations />
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[1.75rem] lg:text-[2.25rem]">
              Guides to giving well
            </h2>
            <Link
              href="/blog"
              className="text-lg font-semibold text-pump underline decoration-wall decoration-2 underline-offset-4"
            >
              All guides
            </Link>
          </div>
          <ul className="mt-8 border-t-2 border-ink">
            {reading.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-1 py-6 lg:grid-cols-[1fr_auto] lg:items-baseline lg:gap-10"
                >
                  <span className="display max-w-3xl text-[1.375rem] leading-tight group-hover:text-pump lg:text-[1.625rem]">
                    {post.title}
                  </span>
                  <span className="text-ink-muted">{post.readingTime}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }])} />
    </>
  );
}
