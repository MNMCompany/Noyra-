import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function Newsletter() {
  return (
    <section className="bg-beige/50">
      <div className="container py-16 grid gap-6 md:grid-cols-[1fr_auto] items-center">
        <div>
          <h2 className="font-serif text-2xl text-charcoal">Join the Journal</h2>
          <p className="text-charcoal/70 mt-2">Be the first to know about new releases and stories.</p>
        </div>
        <form className="flex gap-3">
          <Input type="email" placeholder="Your email" aria-label="Email address" required />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </section>
  );
}
