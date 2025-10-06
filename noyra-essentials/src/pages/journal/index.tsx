import SEO from "@/components/common/SEO";
import posts from "@/data/posts.json";
import Link from "next/link";
import Image from "next/image";

export default function JournalPage() {
  return (
    <>
      <SEO title="Journal — Noyra Essentials" description="Articles on eco-beauty, self-care, and sustainability." />
      <section className="bg-cream">
        <div className="container py-16 grid gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.slug} href={`/journal/${post.slug}`} className="group rounded-lg border border-charcoal/10 bg-white/70 overflow-hidden">
              <Image src={post.image} alt="" width={1200} height={675} className="w-full aspect-video object-cover group-hover:opacity-95 transition" />
              <div className="p-5">
                <h2 className="font-serif text-2xl text-charcoal">{post.title}</h2>
                <p className="text-charcoal/70 mt-1">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
