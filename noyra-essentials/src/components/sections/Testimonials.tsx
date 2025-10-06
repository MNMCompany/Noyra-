import testimonials from "@/data/testimonials.json";

export default function Testimonials() {
  return (
    <section className="bg-cream">
      <div className="container py-16">
        <h2 className="font-serif text-3xl text-charcoal">What people say</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-lg border border-charcoal/10 bg-white/70 p-6">
              <blockquote className="text-charcoal/80">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-charcoal/60">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
