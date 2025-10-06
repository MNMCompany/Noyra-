import SEO from "@/components/common/SEO";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <SEO title="About — Noyra Essentials" description="Our story and sustainability mission." />
      <section className="bg-cream">
        <div className="container py-16 grid gap-10 md:grid-cols-2">
          <div>
            <h1 className="font-serif text-4xl text-charcoal">About Noyra</h1>
            <p className="mt-4 text-charcoal/80">
              We craft premium eco-beauty and lifestyle essentials designed for mindful routines. Our formulas prioritize efficacy, transparency, and low-impact packaging.
            </p>
            <p className="mt-4 text-charcoal/80">
              Founder’s note: Noyra began with a simple idea — beauty should elevate you and respect the planet. Thank you for being here.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden border border-charcoal/10">
            <Image src="/images/brand/founder.jpg" alt="Founder portrait" width={1200} height={675} className="w-full object-cover aspect-video" />
          </div>
        </div>
      </section>
    </>
  );
}
