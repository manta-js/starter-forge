import type { Product } from "./data"

export function productSearchText(product: Product): string {
  return [
    product.id, product.nativeId, product.handle, product.name, product.category, product.collection,
    product.description, product.color, product.material, product.packaging, product.care,
    ...product.specifications.map(({label,value})=>`${label}: ${value}`),
    ...(product.variants??[]).flatMap(variant=>[
      variant.id, variant.sku, variant.size,
      ...variant.options.map(({title,value})=>`${title}: ${value}`),
    ]),
  ].filter(Boolean).join(" ").toLowerCase()
}

export function selectedProductVariant(product: Product | undefined, selection: {variantId?: unknown; size?: unknown}) {
  const variants = product?.variants ?? []
  // An explicit ID is authoritative. Never substitute another variant after a stale or invalid ID.
  if (selection.variantId !== undefined) return variants.find(variant => variant.id === selection.variantId)
  const matches = variants.filter(variant => variant.size === selection.size)
  return matches.length === 1 ? matches[0] : undefined
}

/** Display native selected variant media/colour without mutating its product. */
export function productVariantView(product: Product, variantId?: string): Product {
  const variant = product.variants?.find(value => value.id === variantId)
  const color = variant?.options.find(option => /^(colou?r)$/i.test(option.title))?.value || product.color
  const image = variant && "image" in variant && typeof variant.image === "string" ? variant.image : ""
  return { ...product, color, image: image || product.image }
}
