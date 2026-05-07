import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-graphite px-6">
      <h1 className="font-heading text-6xl md:text-8xl">404</h1>
      <p className="font-body text-base text-graphite/60 mt-4 mb-8">
        Cette page n&apos;existe pas.
      </p>
      <Link
        href="/"
        className="inline-block bg-red text-white px-8 py-3 font-body text-xs uppercase tracking-widest hover:bg-red/90 transition-colors"
      >
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
