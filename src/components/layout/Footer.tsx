"use client";

import Image from "next/image";
import { Github, Instagram, Linkedin, Mail, MessageSquare, Star } from "lucide-react";
import { GOOGLE_REVIEW_URL, trackReviewClick } from "@/lib/reviews";
import { siteConfig } from "@/lib/siteConfig";

const socials = [
  { icon: Github, label: "GitHub", href: siteConfig.socialLinks.github },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.socialLinks.linkedin },
  { icon: Instagram, label: "Instagram", href: siteConfig.socialLinks.instagram },
  { icon: MessageSquare, label: "WhatsApp", href: siteConfig.socialLinks.whatsapp },
  { icon: Mail, label: "Email", href: siteConfig.email },
];

const navLinks = [
  { label: "Soluciones", href: "#soluciones" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Precios", href: "#precios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sobre mí", href: "#nosotros" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer({ homePath = "" }: { homePath?: "" | "/" }) {
  return (
    <footer className="border-t border-white/[0.08] bg-black/40">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 md:pb-14 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <div className="mb-4">
              <Image
                src="/images/logo_tuwebpro_trim.png"
                alt="TuWebPro"
                width={640}
                height={156}
                sizes="180px"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/75">
              Software y automatización para pymes en Chile: más orden, menos
              tareas manuales.
            </p>
          </div>

          <nav aria-label="Navegación del pie de página">
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/75">
              Navegación
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={`${homePath}${link.href}`}
                    className="inline-flex min-h-11 items-center rounded-md text-sm text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/75">
              Contacto
            </h2>
            <div className="flex flex-col gap-1">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="group flex min-h-11 items-center gap-3 rounded-lg text-sm text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] transition-colors group-hover:border-white/30">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {label}
                </a>
              ))}
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackReviewClick}
                className="group flex min-h-11 items-center gap-3 rounded-lg text-sm text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] transition-colors group-hover:border-white/30">
                  <Star className="h-4 w-4" aria-hidden="true" />
                </span>
                Reseña en Google
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/70">
            © {new Date().getFullYear()} TuWebPro · Rachid Boss Ibarra
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
            <a
              href="/blog"
              className="min-h-11 inline-flex items-center text-xs text-white/75 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              Blog
            </a>
            <a
              href="/politica-de-privacidad"
              className="min-h-11 inline-flex items-center text-xs text-white/75 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              Política de privacidad
            </a>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
              <span className="text-xs text-white/75">
                Disponible para nuevos proyectos
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
