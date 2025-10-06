import SEO from "@/components/common/SEO";
import posts from "@/data/posts.json";
import { useRouter } from "next/router";
import Image from "next/image";

export default function PostPage() {
  const router = useRouter();
  const { slug } = router.query as { slug?: string };
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return <div className="container py-16">Loading...</div>;
  }

  return (
    <>
      <SEO title={`${post.title} — Noyra Journal`} description={post.excerpt} />
      <section className="bg-cream">
        <div className="container py-16">
          <article className="prose prose-neutral max-w-3xl">
            <h1 className="font-serif text-4xl text-charcoal">{post.title}</h1>
            <Image src={post.image} alt="" width={1200} height={675} className="w-full aspect-video object-cover rounded-lg border border-charcoal/10 my-6" />
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>
        </div>
      </section>
    </>
  );
}
