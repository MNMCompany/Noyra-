import SEO from "@/components/common/SEO";
import { listProducts, type Collection, type Product } from "@/lib/shopify";
import Card from "@/components/ui/Card";
import { useEffect, useState } from "react";
import { formatPrice } from "@/utils/formatPrice";
import Link from "next/link";
import Image from "next/image";

export default function ShopPage() {
  const [collection, setCollection] = useState<Collection | "All">("All");
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    async function load() {
      const col = collection === "All" ? undefined : collection;
      const data = await listProducts({ collection: col });
      setItems(data);
    }
    load();
  }, [collection]);

  const filterTabs: (Collection | "All")[] = ["All", "Skincare", "Bodycare", "Hair", "Makeup"];

  return (
    <>
      <SEO title="Shop — Noyra Essentials" description="Explore skincare, bodycare, hair, and makeup collections." />
      <section className="bg-cream">
        <div className="container py-10">
          <div className="flex items-center gap-3 overflow-x-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setCollection(tab)}
                className={
                  "px-4 py-2 rounded-md whitespace-nowrap " +
                  (collection === tab ? "bg-sage text-charcoal" : "border border-charcoal/20 hover:bg-beige/50")
                }
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => (
              <Card
                key={p.id}
                title={p.name}
                description={formatPrice(p.price)}
                media={
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={800}
                    height={800}
                    className="aspect-square w-full object-cover"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                }
              >
                <Link href={`/shop/${p.id}`} className="text-charcoal hover:underline">View details</Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
