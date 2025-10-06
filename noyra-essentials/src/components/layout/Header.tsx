import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import LanguageSelector from "@/components/common/LanguageSelector";

export default function Header() {
  return (
    <header className="bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/70 sticky top-0 z-40 border-b border-charcoal/10">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="font-serif text-2xl text-charcoal">
          Noyra Essentials
        </Link>
        <div className="flex items-center gap-4">
          <Navbar />
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
}
