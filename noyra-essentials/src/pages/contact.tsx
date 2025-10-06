import SEO from "@/components/common/SEO";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <>
      <SEO title="Contact — Noyra Essentials" description="We'd love to hear from you." />
      <section className="bg-cream">
        <div className="container py-16 grid gap-6 md:grid-cols-2">
          <div>
            <h1 className="font-serif text-4xl text-charcoal">Contact</h1>
            <p className="mt-4 text-charcoal/80">Email us at <a href="mailto:hello@noyra.co" className="underline">hello@noyra.co</a> or use the form.</p>
            <div className="mt-6 flex gap-4 text-charcoal/70">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-charcoal">Instagram</a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-charcoal">Pinterest</a>
            </div>
          </div>
          <form className="space-y-4">
            <Input placeholder="Your name" required />
            <Input type="email" placeholder="Your email" required />
            <textarea className="w-full rounded-md border border-charcoal/20 bg-white/80 px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-sage" placeholder="Your message" />
            <Button type="submit">Send</Button>
          </form>
        </div>
      </section>
    </>
  );
}
