import { site } from "@/lib/site";

const rows = [
  { label: "CSR-1", value: site.csrNumber, by: "Ministry of Corporate Affairs" },
  { label: "80G", value: site.urn80g, by: "Income Tax Act, 1961" },
  { label: "12A", value: "Registered", by: "Income Tax Act, 1961" },
  { label: "PAN", value: site.pan, by: "Income Tax Department" },
];

export function Registrations() {
  return (
    <dl className="grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
      {rows.map((r) => (
        <div
          key={r.label}
          className="border-b border-line py-5 pr-4 lg:border-b-0 lg:py-6"
        >
          <dt className="font-semibold text-pump">{r.label}</dt>
          <dd className="display mt-1 text-[1.375rem] tracking-tight">{r.value}</dd>
          <dd className="mt-1.5 text-base text-ink-muted">{r.by}</dd>
        </div>
      ))}
    </dl>
  );
}
