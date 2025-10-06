export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-cream">
      <div className="container py-10 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="font-serif text-xl text-charcoal">Noyra Essentials</p>
          <p className="text-charcoal/70 mt-2">Pure Beauty. Planet-Friendly.</p>
        </div>
        <div className="flex items-center gap-4 sm:justify-end text-charcoal/70">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-charcoal">Instagram</a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-charcoal">Pinterest</a>
          <a href="mailto:hello@noyra.co" className="hover:text-charcoal">hello@noyra.co</a>
        </div>
      </div>
      <div className="container py-4 text-sm text-charcoal/60 border-t border-charcoal/10">
        © {new Date().getFullYear()} Noyra Essentials. All rights reserved.
      </div>
    </footer>
  );
}
