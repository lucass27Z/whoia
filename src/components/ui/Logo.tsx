import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="who.ia.br — página inicial" className={`inline-flex items-baseline gap-0.5 ${className}`}>
      <span aria-hidden className="mr-1.5 inline-block size-2.5 translate-y-[-2px] rounded-full bg-clay" />
      <span className="font-serif text-2xl leading-none tracking-tight">who</span>
      <span className="font-mono text-xs text-ink-soft">.ia.br</span>
    </Link>
  );
}
