"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, MessageSquare } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import { projects } from "@/lib/projects";
import { MobileCollapse } from "@/components/ui/mobile-collapse";

const stack = [
  "React.js", "Node.js", "JavaScript", "TypeScript",
  "PostgreSQL", "Express", "Git", "Supabase",
];

const specialties = [
  "Frontend & UI",
  "Backend & APIs",
  "Bases de datos",
  "Automatización IA",
  "Deploy & DevOps",
  "SaaS & Productos",
];

const stats = ["Santiago, Chile"];

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="h-20 w-20 flex-shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-blue-500/20 sm:h-24 sm:w-24">
        R
      </div>
    );
  }

  return (
    <Image
      src="/Rachid.png"
      alt="Rachid Boss Ibarra, fundador de TuWebPro"
      width={96}
      height={96}
      sizes="(max-width: 639px) 80px, 96px"
      onError={() => setFailed(true)}
      className="h-20 w-20 flex-shrink-0 rounded-full border border-white/10 object-cover object-top shadow-lg shadow-blue-500/20 sm:h-24 sm:w-24"
    />
  );
}

const links = [
  {
    label: "LinkedIn",
    href: siteConfig.socialLinks.linkedin,
    icon: Linkedin,
    variant: "blue",
  },
  {
    label: "Instagram",
    href: siteConfig.socialLinks.instagram,
    icon: Instagram,
    variant: "default",
  },
  {
    label: "GitHub",
    href: siteConfig.socialLinks.github,
    icon: Github,
    variant: "default",
  },
  {
    label: "WhatsApp",
    href: siteConfig.socialLinks.whatsapp,
    icon: MessageSquare,
    variant: "green",
  },
  {
    label: "Email",
    href: siteConfig.email,
    icon: Mail,
    variant: "default",
  },
];

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-14 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-violet-500/[0.04] rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-16"
        >
          <span className="code-label text-violet-300 block mb-4">
            Quién está detrás
          </span>
          <h2
            className="text-3xl sm:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hablas directo con
            <br />
            <span className="gradient-text">quien programa tu proyecto</span>
          </h2>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl border border-white/[0.07] p-5 sm:p-12 gradient-border"
        >
          {/* Top row */}
          <div className="flex items-center gap-5 mb-8">
            <ProfilePhoto />
            <div>
              <h3
                className="text-xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Rachid Boss Ibarra
              </h3>
              <p className="text-sm text-white/75 mt-0.5">
                Fundador & Full Stack Developer — TuWebPro
              </p>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-white/80 leading-relaxed mb-6 sm:mb-10 max-w-2xl">
            Desarrollador Full Stack especializado en JavaScript, React y Node.js.
            Construyo los sistemas que ofrezco en TuWebPro: desde la arquitectura
            hasta el deploy. Sin intermediarios: hablas conmigo desde la primera
            conversación hasta el soporte posterior al lanzamiento. He construido{" "}
            {projects.length} proyectos reales que hoy están en producción. También
            manejo WordPress y WooCommerce si un proyecto lo requiere.
          </p>

          {/* Stats */}
          <div className="mb-6 grid grid-cols-1 gap-3 border-b border-white/[0.06] pb-6 sm:mb-10 sm:grid-cols-2 sm:gap-8 sm:pb-10">
            {stats.map((stat) => (
              <div
                key={stat}
                className="text-xl font-bold text-white sm:text-2xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat}
              </div>
            ))}
          </div>

          {/* Two columns */}
          <MobileCollapse label="Ver stack y especialidades" className="mb-4 sm:mb-10">
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-10">
            {/* Stack */}
            <div>
              <p className="code-label text-white/75 mb-4">Stack principal</p>
              <div className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono text-white/80 bg-white/[0.04] border border-white/[0.07] rounded-lg px-3 py-1.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Specialties */}
            <div>
              <p className="code-label text-white/75 mb-4">Especialidades</p>
              <div className="flex flex-wrap gap-2">
                {specialties.map((s) => (
                  <span
                    key={s}
                    className="text-xs font-medium text-white/80 bg-white/[0.04] border border-white/[0.07] rounded-full px-3 py-1.5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          </MobileCollapse>

          {/* Links */}
          <div className="flex gap-2 sm:flex-wrap sm:gap-3 mb-6">
            {links.map(({ label, href, icon: Icon, variant }) => (
              <a
                key={label}
                aria-label={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className={`inline-flex min-h-11 items-center justify-center gap-2 flex-1 sm:flex-none sm:px-4 py-2.5 rounded-xl border text-xs font-medium transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${
                  variant === "blue"
                    ? "border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500/15"
                    : variant === "green"
                    ? "border-emerald-500/25 bg-emerald-500/08 text-emerald-400 hover:bg-emerald-500/12"
                    : "border-white/10 bg-white/[0.04] text-white/75 hover:text-white/80 hover:bg-white/[0.07]"
                }`}
              >
                <Icon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
          </div>

          {/* Available */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/75">
              Disponible para nuevos proyectos
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
