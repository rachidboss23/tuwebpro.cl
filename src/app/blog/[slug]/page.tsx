import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { getPost, posts, type Block } from "@/lib/blog";

const SITE_URL = "https://www.tuwebpro.cl";
const OG_IMAGE = `${SITE_URL}/opengraph-image`;
const LOGO_IMAGE = `${SITE_URL}/images/logo_tuwebpro_trim.png`;

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${slug}`;
  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "es_CL",
      url,
      title: post.metaTitle,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.dateModified,
      authors: ["Rachid Boss Ibarra"],
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "TuWebPro" }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
      images: [OG_IMAGE],
    },
  };
}

function slugifyHeading(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const inlineLinkClasses =
  "text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded-sm";

function InlineText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));

    if (match[2]) {
      nodes.push(<strong key={match.index}>{match[2]}</strong>);
    } else {
      const label = match[3];
      const href = match[4];
      if (href.startsWith("/")) {
        nodes.push(
          <Link key={match.index} href={href} className={inlineLinkClasses}>
            {label}
          </Link>,
        );
      } else {
        nodes.push(
          <a
            key={match.index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLinkClasses}
          >
            {label}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>,
        );
      }
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return <>{nodes}</>;
}

function ArticleBlock({ block, index }: { block: Block; index: number }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={slugifyHeading(block.text)}
          className="mt-12 mb-4 scroll-mt-24 text-2xl font-bold text-white sm:text-3xl"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-6 mb-2 text-lg font-semibold text-white">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p className="mb-5">
          <InlineText text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="mb-6 list-disc space-y-2 pl-6">
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-6 list-decimal space-y-2 pl-6">
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="my-8 rounded-2xl border border-cyan-300/30 bg-white/[0.04] p-5">
          <p className="mb-3 font-bold text-white">{block.title}</p>
          <ul className="space-y-2">
            {block.items.map((item) => (
              <li key={item}>
                <InlineText text={item} />
              </li>
            ))}
          </ul>
        </aside>
      );
    case "table":
      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-white/15">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-white/[0.06]">
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col" className="p-3 font-semibold text-white">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th
                        key={`${rowIndex}-${cellIndex}`}
                        scope="row"
                        className="border-t border-white/10 p-3 font-semibold text-white"
                      >
                        <InlineText text={cell} />
                      </th>
                    ) : (
                      <td
                        key={`${rowIndex}-${cellIndex}`}
                        className="border-t border-white/10 p-3"
                      >
                        <InlineText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      return (
        <div className="glass-strong my-10 rounded-2xl border border-white/15 p-6 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">{block.title}</h2>
          <p className="mb-5 text-white/90">{block.text}</p>
          <Button variant="glow" size="lg" asChild>
            <Link href={block.href}>{block.label}</Link>
          </Button>
        </div>
      );
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const canonical = `${SITE_URL}/blog/${slug}`;
  const h2Blocks = post.content.filter((block) => block.type === "h2");
  const related = post.related
    .map((relatedSlug) => getPost(relatedSlug))
    .filter((relatedPost): relatedPost is NonNullable<typeof relatedPost> => Boolean(relatedPost));

  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.dateModified,
    inLanguage: "es-CL",
    mainEntityOfPage: canonical,
    author: {
      "@type": "Person",
      name: "Rachid Boss Ibarra",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "TuWebPro",
      logo: { "@type": "ImageObject", url: LOGO_IMAGE },
    },
    image: LOGO_IMAGE,
  };

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  const blogPostingJson = JSON.stringify(blogPosting).replace(/</g, "\\u003c");
  const breadcrumbJson = JSON.stringify(breadcrumbList).replace(/</g, "\\u003c");
  const publishedDate = new Date(`${post.date}T00:00:00Z`).toLocaleDateString("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <Navbar homePath="/" />
      <main
        id="contenido"
        className="min-h-screen bg-[#090909] px-4 pb-20 pt-24 text-white sm:px-6 sm:pt-28 lg:px-8"
      >
        <article className="mx-auto max-w-3xl text-base leading-[1.7] text-white/90 sm:text-lg">
          <nav aria-label="Migas de pan" className="mb-8 flex min-h-11 flex-wrap items-center gap-1 text-sm">
            <Link
              href="/"
              className="touch-target-44 inline-flex min-h-11 items-center rounded-sm text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              Inicio
            </Link>
            <span aria-hidden="true" className="px-1 text-white/75">›</span>
            <Link
              href="/blog"
              className="touch-target-44 inline-flex min-h-11 items-center rounded-sm text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              Blog
            </Link>
            <span aria-hidden="true" className="px-1 text-white/75">›</span>
            <span className="text-white/75">{post.title}</span>
          </nav>

          <header className="mb-8">
            <h1 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/75">
              <Image
                src="/Rachid.png"
                alt="Rachid Boss Ibarra"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <span>Por Rachid Boss Ibarra · TuWebPro</span>
              <time dateTime={post.date}>{publishedDate}</time>
              <span>· {post.readingMinutes} min de lectura</span>
            </div>
          </header>

          <nav
            aria-label="Contenido del artículo"
            className="mb-10 rounded-2xl border border-white/15 bg-white/[0.04] p-5"
          >
            <h2 className="mb-3 text-base font-semibold text-white">En este artículo</h2>
            <ol className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {h2Blocks.map((block) => (
                <li key={block.text}>
                  <a
                    href={`#${slugifyHeading(block.text)}`}
                    className="touch-target-44 inline-flex min-h-11 items-center text-sm text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                  >
                    {block.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {post.content.map((block, index) => (
            <ArticleBlock key={`${block.type}-${index}`} block={block} index={index} />
          ))}

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-guides">
              <h2 id="related-guides" className="mb-5 text-2xl font-bold text-white">
                Sigue leyendo
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {related.map((relatedPost) => (
                  <article
                    key={relatedPost.slug}
                    className="glass rounded-2xl border border-white/15 p-5"
                  >
                    <h3 className="mb-3 text-lg font-bold text-white">
                      {relatedPost.title}
                    </h3>
                    <p className="mb-4 text-sm text-white/90">{relatedPost.description}</p>
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="touch-target-44 inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-blue-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                    >
                      Leer guía
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: blogPostingJson }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJson }}
      />
      <Footer homePath="/" />
    </>
  );
}
