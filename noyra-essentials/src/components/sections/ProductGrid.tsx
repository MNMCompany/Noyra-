import Card from "@/components/ui/Card";
import { formatPrice } from "@/utils/formatPrice";
import products from "@/data/products.json";
import Link from "next/link";
import Image from "next/image";

export default function ProductGrid() {
  return (
    <section className="bg-cream">
      <div className="container py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl text-charcoal">Featured</h2>
          <Link href="/shop" className="text-charcoal/70 hover:text-charcoal">View all</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((p) => (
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
                  priority={false}
                />
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
