import SEO from "@/components/common/SEO";
import { getProductById, listProducts, type Product } from "@/lib/shopify";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { formatPrice } from "@/utils/formatPrice";
import Image from "next/image";

export default function ProductPage() {
  const router = useRouter();
  const { product: productId } = router.query as { product?: string };
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);

  useEffect(() => {
    if (!productId) return;
    getProductById(productId).then(async (p) => {
      setProduct(p);
      if (p) {
        const all = await listProducts({ collection: p.collection });
        setRelated(all.filter((i) => i.id !== p.id).slice(0, 4));
      }
    });
  }, [productId]);

  if (!product) {
    return <div className="container py-16">Loading...</div>;
  }

  return (
    <>
      <SEO title={`${product.name} — Noyra Essentials`} description={product.description} />
      <section className="bg-cream">
        <div className="container py-10 grid gap-10 md:grid-cols-2">
          <div className="rounded-lg overflow-hidden border border-charcoal/10">
            <Image src={product.image} alt={product.name} width={1000} height={1000} className="w-full object-cover aspect-square" />
          </div>
          <div>
            <h1 className="font-serif text-3xl text-charcoal">{product.name}</h1>
            <p className="mt-2 text-charcoal/70">{formatPrice(product.price)}</p>
            <p className="mt-6 text-charcoal/80 max-w-prose">{product.description}</p>

            <div className="mt-6">
              <h2 className="font-serif text-xl text-charcoal">Ingredients</h2>
              <ul className="mt-2 list-disc pl-5 text-charcoal/80">
                {product.ingredients.map((i: string) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h2 className="font-serif text-xl text-charcoal">Sustainability</h2>
              <p className="text-charcoal/80">{product.sustainability}</p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream">
          <div className="container py-12">
            <h2 className="font-serif text-2xl text-charcoal">Related Products</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <div key={p.id} className="rounded-lg border border-charcoal/10 overflow-hidden bg-white/70">
                  <Image src={p.image} alt={p.name} width={800} height={800} className="w-full aspect-square object-cover" />
                  <div className="p-4">
                    <a href={`/shop/${p.id}`} className="font-serif text-lg text-charcoal hover:underline">{p.name}</a>
                    <p className="text-charcoal/70">{formatPrice(p.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
