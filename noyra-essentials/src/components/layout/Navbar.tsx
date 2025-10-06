import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="hidden md:flex items-center gap-8 text-charcoal/80">
      <Link href="/shop" className="hover:text-charcoal">Shop</Link>
      <Link href="/about" className="hover:text-charcoal">About</Link>
      <Link href="/journal" className="hover:text-charcoal">Journal</Link>
      <Link href="/faq" className="hover:text-charcoal">Sustainability</Link>
      <Link href="/contact" className="hover:text-charcoal">Contact</Link>
    </nav>
  );
}
