import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { articles } from "@/content/articles";

export const metadata: Metadata = buildMetadata({
  title: "Journal — Actualités automobile de luxe Bruxelles | Nexari",
  description:
    "Actualités, analyses et conseils sur la copropriété de voitures de luxe en Belgique. Club automobile privé à Bruxelles. Acheter une supercar à plusieurs.",
  path: "/journal",
});

const CATEGORY_LABELS: Record<string, string> = {
  automobile: "Automobile",
  copropriete: "Copropriété",
  lifestyle: "Lifestyle",
  technique: "Technique",
};

export default function JournalPage() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <main className="min-h-screen bg-white text-graphite">
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
            Journal
          </span>
          <h1 className="font-heading text-4xl md:text-6xl leading-[1.2] mt-4">
            Le journal Nexari.
          </h1>
          <p className="font-body text-base text-graphite/60 max-w-xl">
            Analyses, conseils et regard d&apos;expert sur le monde de
            l&apos;automobile de luxe et la copropriété.
          </p>
        </div>
      </section>

      {/* Featured article */}
      {featured && (
        <section className="px-6 md:px-12 pb-16">
          <div className="max-w-7xl mx-auto">
            <Link
              href={`/journal/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-near">
                {featured.image && (
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}
              </div>
              <div>
                <span className="font-body text-[10px] uppercase tracking-widest text-red">
                  {CATEGORY_LABELS[featured.category]}
                </span>
                <h2 className="font-heading text-2xl md:text-3xl mt-3 mb-4 group-hover:text-red transition-colors">
                  {featured.title}
                </h2>
                <p className="font-body text-sm text-graphite/60 leading-relaxed mb-4">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-graphite/40">
                  <span>{new Date(featured.date).toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" })}</span>
                  <span>·</span>
                  <span>{featured.readTime} min de lecture</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Article grid */}
      {rest.length > 0 && (
        <section className="section-padding bg-gray-near">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((article) => (
                <Link
                  key={article.slug}
                  href={`/journal/${article.slug}`}
                  className="group bg-white border border-graphite/8 overflow-hidden hover:border-red/30 transition-colors"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {article.image && (
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <span className="font-body text-[10px] uppercase tracking-widest text-red">
                      {CATEGORY_LABELS[article.category]}
                    </span>
                    <h3 className="font-heading text-base mt-2 mb-3 group-hover:text-red transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="font-body text-xs text-graphite/50 leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-3 mt-4 text-[10px] uppercase tracking-widest text-graphite/30">
                      <span>{new Date(article.date).toLocaleDateString("fr-BE", { day: "numeric", month: "short" })}</span>
                      <span>·</span>
                      <span>{article.readTime} min</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-graphite text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-heading text-3xl md:text-5xl mb-4">
            Prêt à rejoindre le cercle ?
          </h2>
          <p className="font-body text-sm text-white/50 max-w-md mx-auto mb-8">
            Un échange d&apos;une heure suffit pour découvrir si Nexari vous correspond.
          </p>
          <a
            href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
            className="inline-block bg-red text-white px-10 py-4 font-body text-[10px] uppercase tracking-widest hover:bg-red/90 transition-colors"
          >
            Devenir copropriétaire
          </a>
        </div>
      </section>
    </main>
  );
}
