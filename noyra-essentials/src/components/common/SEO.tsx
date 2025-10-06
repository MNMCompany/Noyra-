import Head from "next/head";

interface SEOProps {
  title?: string;
  description?: string;
  openGraph?: {
    image?: string;
    type?: string;
  };
}

export default function SEO({
  title = "Noyra Essentials — Pure Beauty. Planet-Friendly.",
  description = "Premium eco-beauty and sustainable lifestyle essentials.",
  openGraph,
}: SEOProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {openGraph?.image && <meta property="og:image" content={openGraph.image} />}
      <meta property="og:type" content={openGraph?.type || "website"} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
}
