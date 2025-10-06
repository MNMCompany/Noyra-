import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="container py-20 sm:py-28">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-charcoal">
            Pure Beauty. Planet-Friendly.
          </h1>
          <p className="mt-6 text-charcoal/80 max-w-xl">
            Minimalist, high-efficacy formulas with sustainably sourced ingredients and low-impact packaging.
          </p>
          <div className="mt-10 flex gap-4">
            <Link href="/shop" className="inline-flex items-center rounded-md bg-sage text-charcoal px-6 py-3 font-medium hover:opacity-90 transition">
              Shop Now
            </Link>
            <Link href="/about" className="inline-flex items-center rounded-md border border-charcoal/20 px-6 py-3 font-medium text-charcoal hover:bg-beige/40 transition">
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
