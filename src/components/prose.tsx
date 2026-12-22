import type { ReactNode } from "react";

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div
      className={[
        "max-w-2xl text-[1.1875rem] leading-[1.7] text-ink-soft",
        "[&>*+*]:mt-6",
        "[&>p:first-child]:text-[1.375rem] [&>p:first-child]:leading-[1.55] [&>p:first-child]:text-ink",
        "[&_h2]:display [&>h2]:mt-16 [&_h2]:text-[2rem] [&_h2]:text-ink",
        "[&>h3]:mt-10 [&_h3]:text-[1.375rem] [&_h3]:font-semibold [&_h3]:leading-snug [&_h3]:text-ink",
        "[&>h2+p]:mt-5 [&>h3+p]:mt-3",
        "[&_a]:font-medium [&_a]:text-pump [&_a]:underline [&_a]:decoration-2 [&_a]:decoration-wall [&_a]:underline-offset-4 hover:[&_a]:decoration-pump",
        "[&_ul]:list-disc [&_ul]:pl-6 [&_ul>li+li]:mt-3 [&_li]:marker:text-pump",
        "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol>li+li]:mt-3 [&_ol>li]:marker:font-semibold",
        "[&_strong]:font-semibold [&_strong]:text-ink",
        "[&_table]:text-base [&_th]:align-bottom [&_td]:align-top",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
