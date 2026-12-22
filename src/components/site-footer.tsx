import Link from "next/link";
import { Logo } from "./logo";
import { Container } from "./ui";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Foundation",
    links: [
      { href: "/about", label: "About" },
      { href: "/our-work", label: "Our work" },
      { href: "/impact", label: "Impact" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Give",
    links: [
      { href: "/support", label: "Donate" },
      { href: "/csr", label: "CSR partnerships" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Read",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/donor-guide", label: "Donor’s guide" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-well text-white">
      <Container className="pt-16 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo tone="light" />
            <ul className="mt-7 space-y-2 text-lg">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-wall">
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-wall"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold text-wall">{col.title}</h3>
              <ul className="mt-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-1.5 text-lg hover:text-wall"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-14 max-w-3xl text-base leading-relaxed text-white/75">
          Registered under Section 12A and Section 80G of the Income Tax Act, 1961.
          CSR Registration Number {site.csrNumber}, Ministry of Corporate Affairs. ©{" "}
          {new Date().getFullYear()} Nikhaar Foundation.
        </p>
      </Container>
      <p
        aria-hidden="true"
        lang="hi"
        className="mt-[0.12em] -mb-[0.47em] text-center font-deva text-[clamp(9rem,34vw,34rem)] leading-[1.45] font-extrabold text-wall select-none"
      >
        निखार
      </p>
    </footer>
  );
}
