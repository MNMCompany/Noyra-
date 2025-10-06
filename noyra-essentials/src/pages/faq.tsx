import SEO from "@/components/common/SEO";

const faqs = [
  {
    title: "Shipping",
    content: "We ship plastic-free with carbon-neutral carriers. Orders dispatch within 2-3 business days.",
  },
  {
    title: "Packaging",
    content: "Glass, aluminum, and FSC-certified cartons. We avoid virgin plastic and encourage refills.",
  },
  {
    title: "Returns",
    content: "Unused products can be returned within 30 days. Contact support for assistance.",
  },
];

export default function FAQPage() {
  return (
    <>
      <SEO title="Sustainability & FAQ — Noyra Essentials" description="Shipping, packaging, returns, and sustainability." />
      <section className="bg-cream">
        <div className="container py-16 max-w-3xl">
          <h1 className="font-serif text-4xl text-charcoal">Sustainability & FAQ</h1>
          <div className="mt-8 divide-y divide-charcoal/10">
            {faqs.map((faq) => (
              <details key={faq.title} className="py-4">
                <summary className="cursor-pointer text-charcoal font-medium">{faq.title}</summary>
                <p className="mt-2 text-charcoal/80">{faq.content}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
