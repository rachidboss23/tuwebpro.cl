import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Guías sobre páginas web para pymes en Chile",
  description:
    "Guías simples para pymes en Chile: cuánto cuesta una página web, qué elegir entre web y landing page y cómo preparar tu proyecto.",
  alternates: {
    canonical: "https://www.tuwebpro.cl/blog",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar homePath="/" />
      <main
        id="contenido"
        className="min-h-screen bg-[#090909] px-4 pb-20 pt-24 text-white sm:px-6 sm:pt-28 lg:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="mb-8 inline-flex min-h-11 items-center rounded-md text-sm font-medium text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
          >
            Volver al inicio
          </Link>
          <header className="mb-10">
            <h1 className="mb-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Guías para decidir mejor tu web
            </h1>
            <p className="text-base text-white/90 sm:text-lg">
              Respuestas claras, con precios y ejemplos, para que contrates con información.
            </p>
          </header>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="glass flex flex-col rounded-2xl border border-white/15 p-6"
              >
                <time
                  dateTime={post.date}
                  className="mb-3 text-sm text-white/75"
                >
                  {new Date(`${post.date}T00:00:00Z`).toLocaleDateString("es-CL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
                <h2 className="mb-3 text-xl font-bold text-white">{post.title}</h2>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-white/90">
                  {post.description}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="touch-target-44 inline-flex min-h-11 items-center self-start rounded-md text-sm font-semibold text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                >
                  Leer guía
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer homePath="/" />
    </>
  );
}
