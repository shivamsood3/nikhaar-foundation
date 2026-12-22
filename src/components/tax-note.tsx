import Link from "next/link";

export function TaxNote({ className = "" }: { className?: string }) {
  return (
    <p
      className={`max-w-2xl border-t-4 border-wall pt-4 text-lg leading-relaxed ${className}`}
    >
      <strong className="font-semibold">Tax update, December 2026:</strong> for donations
      made from 1 April 2026, Section 80G is now Section 133 of the Income-tax Act, 2025.
      You can claim the deduction only under the old tax regime, and the donor certificate
      is now Form 114.{" "}
      <Link
        href="/blog/section-133-replaces-80g-donation-tax-deduction-2026"
        className="font-semibold text-pump underline decoration-wall decoration-2 underline-offset-4"
      >
        Read what changed
      </Link>
    </p>
  );
}
