import clsx from "clsx";
import type { ReactNode } from "react";

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  align = "left",
  tone = "dark",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className={clsx("eyebrow", tone === "light" && "!text-clay-soft")}>{eyebrow}</p>
      <h2 id={id} className="mt-3 font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {children && (
        <p className={clsx("mt-5 text-lg leading-relaxed text-pretty", tone === "dark" ? "text-ink-soft" : "text-paper/80")}>
          {children}
        </p>
      )}
    </div>
  );
}
