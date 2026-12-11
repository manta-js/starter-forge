import Link from "next/link"

export function ForgeBrand({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} aria-label="Forge home" className="forge-brand inline-flex shrink-0 items-center gap-2">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 shrink-0 fill-primary">
        <path d="M4 3h24v7H12v5h12v7H12v10H4z" />
      </svg>
      <span className="text-3xl leading-none font-bold tracking-tight">FORGE</span>
      <span className="forge-brand-supply self-end pb-0.5 text-xs leading-4 font-medium tracking-widest">SUPPLY</span>
    </Link>
  )
}
