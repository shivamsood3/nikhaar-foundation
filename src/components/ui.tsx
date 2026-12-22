import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[82rem] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <p className={`eyebrow ${tone === "light" ? "text-wall" : "text-pump"}`}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        className={`display mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[3.125rem] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-2xl text-lg leading-relaxed ${
            tone === "light" ? "text-white/80" : "text-ink-soft"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost" | "wall";
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-ink text-white hover:bg-pump",
    secondary: "text-ink ring-2 ring-inset ring-ink hover:bg-ink hover:text-white",
    ghost: "text-white ring-2 ring-inset ring-white hover:bg-white hover:text-well",
    wall: "bg-wall text-ink hover:bg-white",
  };
  return (
    <Link
      className={`group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 py-3 text-[1.0625rem] font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1 ${className}`}
    >
      <path
        d="M2.5 8h11m0 0L9 3.500M13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  size = "lg",
}: {
  eyebrow: string;
  title: string;
  lead: string;
  size?: "lg" | "article";
}) {
  return (
    <section className="bg-wall">
      <Container className="pt-10 pb-14 lg:pt-16 lg:pb-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1
          className={`display mt-4 max-w-5xl ${
            size === "article"
              ? "text-[2.125rem] sm:text-5xl lg:text-[3.5rem]"
              : "text-[2.5rem] sm:text-6xl lg:text-[4.5rem]"
          }`}
        >
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed lg:text-xl">{lead}</p>
      </Container>
    </section>
  );
}
