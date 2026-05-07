import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/content/articles";
import { buildMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return buildMetadata({ title: "Article introuvable | Nexari", description: "", path: `/journal/${slug}` });
  return buildMetadata({
    title: `${article.title} | Nexari`,
    description: article.excerpt,
    path: `/journal/${article.slug}`,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  // Simple markdown-like rendering (## headers, ** bold, | tables)
  const renderContent = (content: string) => {
    return content.split("\n\n").map((block, i) => {
      if (block.startsWith("## ")) {
        return (
          <h2 key={i} className="font-heading text-2xl text-graphite mt-10 mb-4">
            {block.replace("## ", "")}
          </h2>
        );
      }
      if (block.startsWith("| ")) {
        const rows = block.split("\n").filter((r) => !r.startsWith("|--"));
        return (
          <div key={i} className="my-6 overflow-x-auto">
            <table className="w-full text-sm border border-graphite/10">
              {rows.map((row, ri) => {
                const cells = row.split("|").filter(Boolean).map((c) => c.trim());
                const Tag = ri === 0 ? "th" : "td";
                return (
                  <tr key={ri} className={ri === 0 ? "bg-gray-near" : "border-t border-graphite/8"}>
                    {cells.map((cell, ci) => (
                      <Tag key={ci} className={`px-4 py-2 text-left ${ri === 0 ? "font-heading text-xs uppercase tracking-widest text-graphite/50" : "text-graphite/70"}`}>
                        {cell.replace(/\*\*/g, "")}
                      </Tag>
                    ))}
                  </tr>
                );
              })}
            </table>
          </div>
        );
      }
      // Bold text
      const html = block.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      return (
        <p
          key={i}
          className="font-body text-base text-graphite/75 leading-relaxed mb-4"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  };

  return (
    <main className="min-h-screen bg-white text-graphite">
      {/* Hero */}
      <section className="pt-32 md:pt-40 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/journal"
            className="font-body text-[10px] uppercase tracking-widest text-graphite/40 hover:text-red transition-colors"
          >
            ← Journal
          </Link>
          <span className="block font-body text-[10px] uppercase tracking-widest text-red mt-6">
            {article.category === "automobile" ? "Automobile" :
             article.category === "copropriete" ? "Copropriété" :
             article.category === "lifestyle" ? "Lifestyle" : "Technique"}
          </span>
          <h1 className="font-heading text-3xl md:text-5xl leading-[1.25] mt-3">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 mt-6 text-[10px] uppercase tracking-widest text-graphite/40">
            <span>{article.author}</span>
            <span>·</span>
            <span>
              {new Date(article.date).toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            <span>·</span>
            <span>{article.readTime} min de lecture</span>
          </div>
        </div>
      </section>

      {/* Image */}
      {article.image && (
        <div className="max-w-4xl mx-auto px-6 md:px-12 mt-10">
          <div className="relative aspect-[21/9] w-full overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-12 md:py-16">
        {renderContent(article.content)}
      </section>

      {/* FAQ */}
      {article.faq.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 md:px-12 pb-12">
          <h2 className="font-heading text-2xl text-graphite mb-6">
            Questions fréquentes
          </h2>
          <div className="space-y-0">
            {article.faq.map((item, i) => (
              <details
                key={i}
                className="border-t border-graphite/10 group"
              >
                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="font-body text-sm text-graphite group-hover:text-red transition-colors">
                    {item.question}
                  </span>
                  <span className="flex-shrink-0 w-4 h-4 relative transition-transform duration-300 group-open:rotate-45">
                    <span className="absolute top-1/2 left-0 right-0 h-px bg-graphite/40 -translate-y-1/2" />
                    <span className="absolute left-1/2 top-0 bottom-0 w-px bg-graphite/40 -translate-x-1/2" />
                  </span>
                </summary>
                <p className="font-body text-sm text-graphite/60 leading-relaxed pb-5 pr-8">
                  {item.answer}
                </p>
              </details>
            ))}
            <div className="border-t border-graphite/10" />
          </div>

          {/* FAQ JSON-LD for SEO */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: article.faq.map((item) => ({
                  "@type": "Question",
                  name: item.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: item.answer,
                  },
                })),
              }),
            }}
          />
        </section>
      )}

      {/* Back + CTA */}
      <section className="border-t border-graphite/10 max-w-3xl mx-auto px-6 md:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link
          href="/journal"
          className="font-body text-[10px] uppercase tracking-widest text-graphite/40 hover:text-red transition-colors"
        >
          ← Tous les articles
        </Link>
        <a
          href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
          className="inline-block bg-red text-white px-8 py-3 font-body text-[10px] uppercase tracking-widest hover:bg-red/90 transition-colors"
        >
          Devenir copropriétaire
        </a>
      </section>
    </main>
  );
}
