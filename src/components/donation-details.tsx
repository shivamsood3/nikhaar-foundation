import Image from "next/image";
import Link from "next/link";
import { CopyButton } from "./copy-button";
import { Container } from "./ui";
import { bank, site, upi } from "@/lib/site";

const rows: { label: string; value: string; copy?: boolean }[] = [
  { label: "Account name", value: bank.accountName },
  { label: "Account number", value: bank.accountNumber, copy: true },
  { label: "IFSC", value: bank.ifsc, copy: true },
  { label: "Bank", value: `${bank.bankName}, ${bank.branch}` },
  { label: "Account type", value: bank.accountType },
];

export function DonationDetails() {
  return (
    <section id="donate" className="scroll-mt-[4.5rem]">
      <div className="grid lg:grid-cols-2">
        <div className="bg-pump text-white">
          <div className="px-5 py-14 sm:px-8 lg:ml-auto lg:max-w-[41rem] lg:px-12 lg:py-20">
            <h2 className="display text-[2.25rem] lg:text-[3rem]">Pay by UPI</h2>
            <p className="mt-3 text-lg text-white/90">
              Scan with any UPI app, or copy the ID.
            </p>
            <Image
              src={upi.qrImage}
              alt={`UPI QR code for ${bank.accountName}, ${upi.id}`}
              width={720}
              height={720}
              className="mt-8 h-auto w-full max-w-[20rem] bg-white"
            />
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="display text-[1.5rem]">{upi.id}</span>
              <CopyButton value={upi.id} label="Copy UPI ID" />
            </div>
          </div>
        </div>

        <div className="bg-plaster">
          <div className="px-5 py-14 sm:px-8 lg:max-w-[41rem] lg:px-12 lg:py-20">
            <h2 className="display text-[2.25rem] lg:text-[3rem]">Bank transfer</h2>
            <p className="mt-3 text-lg text-ink-soft">
              NEFT, IMPS or RTGS, in Indian rupees.
            </p>
            <dl className="mt-8 border-t-2 border-ink">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex min-h-[4.25rem] flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line py-3"
                >
                  <div>
                    <dt className="text-base text-ink-muted">{row.label}</dt>
                    <dd className="text-xl font-semibold">{row.value}</dd>
                  </div>
                  {row.copy ? <CopyButton value={row.value} /> : null}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="bg-wall">
        <Container className="grid gap-x-12 gap-y-6 py-12 lg:grid-cols-[1fr_1.6fr] lg:py-16">
          <h2 className="display text-[1.75rem] lg:text-[2.25rem]">
            Getting your 80G receipt
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed">
            Email{" "}
            <a
              href={`mailto:${site.email}?subject=80G%20receipt%20request`}
              className="font-semibold underline decoration-2 underline-offset-4"
            >
              {site.email}
            </a>{" "}
            with the transaction reference and your full name, PAN and address. Your
            receipt will carry our PAN, {site.pan}, and 80G registration,{" "}
            {site.urn80g}. Section 80G is now Section 133, and the deduction needs the
            old tax regime.{" "}
            <Link
              href="/blog/section-133-replaces-80g-donation-tax-deduction-2026"
              className="font-semibold underline decoration-2 underline-offset-4"
            >
              How it works
            </Link>
          </p>
        </Container>
      </div>
    </section>
  );
}
