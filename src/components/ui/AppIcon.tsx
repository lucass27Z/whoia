import clsx from "clsx";

/** Ícone genérico com as iniciais do app (sem uso de logotipos de terceiros). */
export function AppIcon({
  name,
  color,
  size = "md",
}: {
  name: string;
  color: string;
  size?: "sm" | "md";
}) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden
      style={{ backgroundColor: color }}
      className={clsx(
        "inline-flex shrink-0 items-center justify-center rounded-lg font-mono font-semibold text-white",
        size === "sm" ? "size-7 text-[0.65rem]" : "size-10 text-xs",
      )}
    >
      {initials}
    </span>
  );
}
