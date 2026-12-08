import type { CategorySlug, Product } from "./types";

const labels = [
  { slug: "almonds", name: "Almonds", category: "almonds", aliases: ["premium-almonds"] },
  { slug: "cashews", name: "Cashews", category: "cashews", aliases: ["premium-cashews"] },
  { slug: "anjeer", name: "Anjeer", category: "figs", aliases: ["premium-figs"] },
  { slug: "walnuts", name: "Walnuts", category: "walnuts", aliases: ["premium-walnuts", "walnut-kernels"] },
  { slug: "peanuts", name: "Peanuts", category: "peanuts", aliases: ["salted-peanuts"] },
  { slug: "pumpkin-seeds", name: "Pumpkin Seeds", category: "pumpkin-seeds", aliases: ["pumpkin-seed"] },
  { slug: "pistachios", name: "Pistachios", category: "pistachios", aliases: ["in-shell-pistachios"] }
] satisfies { slug: string; name: string; category: CategorySlug; aliases: string[] }[];

export function applyCatalogLabels(products: Product[]): Product[] {
  const catalog = [...products];
  for (const { slug, name, category, aliases } of labels) {
    const image = `/products/labels/${slug}.webp`;
    const index = catalog.findIndex(product =>
      product.category === category && [slug, ...aliases].includes(product.slug.replace(/^demo-/, "")));
    if (index >= 0) {
      const product = catalog[index];
      catalog[index] = { ...product, images: [image, ...product.images.filter(src => src !== image)] };
    } else {
      catalog.push({
        id: slug, slug, name, category, images: [image], variants: [],
        shortDescription: "Ordering is currently unavailable for this product.",
        description: "", ingredients: "", storage: "", active: false,
        featured: false, bestSeller: false, isSample: false
      });
    }
  }
  return catalog;
}
