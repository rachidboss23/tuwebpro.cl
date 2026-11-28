import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export default function GuidesSection() {
  const posts = getAllPosts();

  return (
    <section id="guias" aria-labelledby="guias-title" className="relative overflow-hidden py-12 sm:py-24">
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6 text-center sm:mb-10">
          <span className="code-label mb-3 block text-cyan-300">Guías</span>
          <h2 id="guias-title" className="text-3xl font-bold text-white sm:text-4xl">
            Antes de decidir, infórmate
          </h2>
          <p className="mt-4 text-base text-white/90">
            Precios reales y diferencias claras, sin letra chica.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="glass flex flex-col rounded-2xl border border-white/15 p-6"
            >
              <h3 className="mb-3 text-xl font-bold text-white">{post.title}</h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-white/90">
                {post.description}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="touch-target-44 inline-flex min-h-11 items-center self-start rounded-md text-sm font-semibold text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Leer guía
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/blog"
            className="touch-target-44 inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-cyan-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            Ver todas las guías
          </Link>
        </div>
      </div>
    </section>
  );
}
