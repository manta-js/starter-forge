"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { useDemo } from "@/lib/demo-store"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ProductCard } from "./shared"

function ForgeStatement() {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const words = ref.current?.querySelectorAll<HTMLSpanElement>("[data-forge-word]")
    if (!words || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("forge-word-visible")
        observer.unobserve(entry.target)
      }
    }, { threshold: 1 })
    words.forEach((word) => observer.observe(word))
    return () => observer.disconnect()
  }, [])
  return (
    <h2 ref={ref} className="forge-statement text-4xl font-semibold tracking-tight sm:text-5xl">
      {[["Less", "time", "sourcing."], ["More", "time", "making."]].map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.map((word, index) => <span key={word} data-forge-word style={{ transitionDelay: `${(lineIndex * 3 + index) * 60}ms` }}>{word}{index < line.length - 1 ? " " : ""}</span>)}
        </span>
      ))}
    </h2>
  )
}

export function ForgeHomePage() {
  const demo = useDemo()
  const industrial = demo.products.filter(product => product.collection === "Industrial essentials")
  const displayedProducts = industrial.length ? industrial : demo.products
  const categories = [...new Set(displayedProducts.map((product) => product.category).filter(Boolean))]
  const help = [
    ["Can I buy as an individual?", "In a mixed or retail storefront, you can browse and shop without a company account. Your personal selection stays separate from business shopping."],
    ["How do I shop for my business?", "Sign in and choose an authorised company workspace. Your available products, prices and purchasing terms are provided by your company account."],
    ["Where can I check the specification?", "Open a product to review its available variants and product information. Confirm compatibility against the supplier’s technical documentation before ordering."],
    ["How are delivery and totals calculated?", "Review your delivery details at checkout. The available delivery methods, tax and order total come from the connected commerce service."],
    ["Can I order the same products again?", "Your business workspace includes a reorder view based on its order history. Review current availability, variants and quantities before completing a new order."],
    ["Where can I find my order?", "Open Orders in the account or company workspace used for the purchase. Payment and fulfilment states are displayed separately."],
  ]
  return (
    <div className="forge-home">
      <section className="forge-hero">
        <div className="forge-hero-copy">
          <p className="eyebrow flex items-center gap-2"><span className="size-2 bg-primary" /> The industrial essentials</p>
          <h1 className="forge-hero-title mt-6 max-w-2xl text-5xl leading-none font-semibold tracking-tight sm:text-6xl">Keep your<br />business moving.</h1>
          <p className="mt-6 max-w-sm text-base leading-6 text-muted-foreground">Components, tooling and workshop essentials. Find the right part. Get back to work.</p>
          <Button asChild size="lg" className="mt-8 min-h-12 gap-6 px-3 text-base font-semibold"><Link href={demo.href("/catalog")}>Explore the catalogue <span aria-hidden="true">↗</span></Link></Button>
        </div>
        <div className="forge-hero-photo">
          <Image src="/media/forge/workshop.png" alt="Precision components on a workbench in a machining workshop" fill priority unoptimized sizes="(min-width: 1024px) 57vw, 100vw" className="object-cover" />
          <div className="forge-photo-caption"><span>PRECISION IN EVERY PART.</span><span>01 / The workshop</span></div>
        </div>
      </section>
      <div className="page-width forge-benefit-row">
        {[
          ["01", "Find the right specification", "Product details and available variants, together."],
          ["02", "Buy for yourself or your business", "One catalogue. Your buying context."],
          ["03", "Make repeat purchases simpler", "References and quantities, all in one place."],
        ].map(([number, title, description]) => <div key={number} className="flex gap-4"><span className="forge-step-number">{number}</span><div><p className="font-medium">{title}</p><p className="mt-1 text-xs leading-4 text-muted-foreground">{description}</p></div></div>)}
      </div>
      <section className="page-width py-10 sm:py-16">
        <div className="mb-8 flex items-end justify-between gap-6"><div><p className="eyebrow mb-3">Find your field</p><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Made for the job.</h2></div><Link href={demo.href("/catalog")} className="text-sm font-medium">All products <span className="ml-4" aria-hidden="true">↗</span></Link></div>
        {categories.length > 0 ? <div className="forge-families">{categories.map((category, index) => <Link className="forge-family" href={demo.href(`/catalog?category=${encodeURIComponent(category)}`)} key={category}><span className="text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span><span className="flex-1 text-lg font-medium">{category}</span><span aria-hidden="true">↗</span></Link>)}</div> : <p className="rounded border bg-muted p-6 text-muted-foreground">No product families are currently available.</p>}
      </section>
      <section className="page-width pb-10 sm:pb-16">
        <div className="mb-8 flex items-end justify-between gap-6"><div><p className="eyebrow mb-3">From the workbench</p><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Everyday workhorses.</h2></div><p className="hidden text-xs text-muted-foreground sm:block">Your current catalogue and prices</p></div>
        {displayedProducts.length > 0 ? <div className="forge-product-grid">{displayedProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="rounded border bg-muted p-8"><p className="font-medium">No products are currently available.</p><p className="mt-2 text-muted-foreground">Your connected catalogue will appear here when products are available for this buying context.</p></div>}
      </section>
      <section className="forge-business-band">
        <div className="page-width forge-business-grid"><div><p className="eyebrow mb-6">Forge for the working world</p><ForgeStatement /></div><div className="space-y-6"><p className="max-w-md text-base leading-6">A workspace for the way you buy. Keep your business selection separate and build a repeat order by reference.</p>{demo.mode !== "b2c" ? <Button variant="outline" className="forge-business-link gap-6" onClick={() => demo.signedIn ? demo.setWorkspaceOpen(true) : demo.go("/login")}>Open business workspace <span aria-hidden="true">↗</span></Button> : <Button asChild variant="outline" className="forge-business-link gap-6"><Link href="/account">Open your account <span aria-hidden="true">↗</span></Link></Button>}</div></div>
      </section>
      <section className="page-width forge-faq py-10 sm:py-16"><div><p className="eyebrow mb-4">The essentials, explained</p><h2 className="max-w-sm text-3xl font-semibold tracking-tight">Before you get<br />back to work.</h2></div><Accordion type="multiple">{help.map(([question, answer], index) => <AccordionItem key={question} value={`forge-help-${index}`}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent className="text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion></section>
    </div>
  )
}
