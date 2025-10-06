import Image from "next/image";

export default function AboutIntro() {
  return (
    <section className="bg-cream">
      <div className="container py-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl text-charcoal">Our Philosophy</h2>
          <p className="mt-4 text-charcoal/80">
            We believe beauty should be clean, effective, and kind to the planet. Noyra Essentials blends botanical science with minimalist design.
          </p>
        </div>
        <div className="rounded-lg overflow-hidden border border-charcoal/10">
          <Image src="/images/brand/atelier.jpg" alt="Noyra atelier" width={1200} height={675} className="w-full object-cover aspect-video" />
        </div>
      </div>
    </section>
  );
}
