"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "56987257444";

const plans = [
  {
    name: "Web Básica",
    result: "Tu negocio presentado con orden",
    price: "$150.000",
    currency: "CLP",
    idealFor: "Negocios que ya tienen sus textos y fotos y necesitan presentar sus servicios",
    time: "2–3 días hábiles desde que recibo tus textos y fotos",
    popular: false,
    color: "emerald",
    border: "border-white/[0.10] hover:border-emerald-400/50",
    gradient: "",
    badge: "Para partir",
    features: [
      "Hasta 3 páginas (por ejemplo, inicio, servicios y contacto)",
      "Tus textos y fotos tal como los entregas",
      "Diseño limpio y cuidado, con tu logo y colores; responsivo",
      "Formulario de contacto y botón de WhatsApp",
      "SEO básico para aparecer en Google",
      "Dominio .cl y hosting por el primer año + publicación en producción",
      "SSL incluido",
      "1 ronda de ajustes durante el desarrollo",
      "1 semana de soporte post-lanzamiento",
    ],
    note: "No incluye galería, blog, agenda ni integraciones (como Instagram). Se pueden sumar como extras abajo.",
    ctaLabel: "Cotizar este plan",
    ctaMessage: "Hola Rachid, me interesa el plan Web Básica",
  },
  {
    name: "Landing Page",
    result: "Una página pensada para conseguir clientes",
    price: "$250.000",
    currency: "CLP",
    idealFor: "Promocionar un servicio o una campaña concreta",
    time: "3–5 días hábiles desde que recibo tus textos y fotos",
    popular: false,
    color: "blue",
    border: "border-white/[0.10] hover:border-blue-400/50",
    gradient: "",
    badge: "",
    features: [
      "Una página con estructura de venta: propuesta de valor, beneficios, preguntas frecuentes y llamado a la acción",
      "Te ayudo a ordenar y redactar el mensaje",
      "Diseño enfocado en una sola acción: que te contacten",
      "Diseño moderno y responsivo",
      "Formulario de contacto + botón de WhatsApp",
      "SEO básico para aparecer en Google",
      "Dominio .cl y hosting por el primer año + SSL + publicación en producción",
      "2 rondas de ajustes durante el desarrollo",
      "2 semanas de soporte y ajustes después de publicar",
    ],
    ctaLabel: "Cotizar este plan",
    ctaMessage: "Hola Rachid, me interesa el plan Landing Page",
  },
  {
    name: "Web Profesional",
    result: "Tu empresa online, con contenido y herramientas para crecer",
    price: "$590.000",
    currency: "CLP",
    idealFor: "Empresas y negocios establecidos",
    time: "1–2 semanas desde que recibo tus textos y fotos",
    popular: true,
    color: "violet",
    border: "border-violet-400/50 hover:border-violet-300/70",
    gradient: "bg-gradient-to-b from-violet-500/[0.10] to-transparent",
    badge: "RECOMENDADO",
    features: [
      "Hasta 6 páginas a medida",
      "Sección de blog lista, con 1 entrada publicada",
      "Formularios avanzados",
      "Integración WhatsApp + Google Maps",
      "SEO optimizado: títulos y descripciones por página, sitemap, Google Search Console y datos estructurados de negocio local",
      "Dominio .cl y hosting por el primer año",
      "SSL incluido y publicación en producción",
      "3 rondas de ajustes durante el desarrollo",
      "1 mes de soporte",
    ],
    note: "Ordeno y corrijo tus textos; la redacción desde cero se cotiza aparte.",
    ctaLabel: "Cotizar este plan",
    ctaMessage: "Hola Rachid, me interesa el plan Web Profesional",
  },
  {
    name: "Automatización a medida",
    result: "Las tareas repetitivas se hacen solas",
    price: "desde $90.000",
    currency: "CLP",
    idealFor: "Pymes que copian datos a mano entre planillas, correos y WhatsApp",
    time: "Según alcance del proyecto",
    popular: false,
    color: "cyan",
    border: "border-cyan-400/30 hover:border-cyan-300/60",
    gradient: "",
    badge: "",
    features: [
      "Flujos entre formularios, correo, planillas y WhatsApp",
      "Conexión con las herramientas que ya usas",
      "Propuesta con alcance y precio claros antes de empezar",
      "Soporte según alcance",
    ],
    ctaLabel: "Cotizar automatización",
    ctaMessage: "Hola Rachid, quiero cotizar una automatización a medida",
  },
  {
    name: "Sistema / SaaS",
    result: "Tu proceso completo en un solo sistema",
    price: "desde $2.500.000",
    currency: "CLP",
    idealFor: "Empresas que necesitan software propio",
    time: "Según alcance del proyecto",
    popular: false,
    color: "cyan",
    border: "border-white/[0.10] hover:border-cyan-400/50",
    gradient: "",
    badge: "",
    features: [
      "Plataforma web a medida para un proceso central de tu negocio (hasta 3 módulos principales)",
      "Autenticación y hasta 2 roles de usuario",
      "Base de datos + API propia",
      "1 integración con un servicio externo",
      "Automatizaciones con IA (opcional)",
      "1 mes de soporte post-lanzamiento; después, mantención mensual opcional",
      "El código es tuyo una vez pagado el proyecto",
    ],
    ctaLabel: "Cotizar proyecto",
    ctaMessage: "Hola Rachid, quiero cotizar un sistema o SaaS",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const accents: Record<string, string> = {
  "Web Básica": "#34d399",
  "Landing Page": "#60a5fa",
  "Web Profesional": "#a78bfa",
  "Automatización a medida": "#22d3ee",
  "Sistema / SaaS": "#f472b6",
};

const groups = [
  { id: "webs", tab: "Webs", title: "Webs con precio fijo", grid: "lg:grid-cols-3", items: plans.slice(0, 3) },
  { id: "auto", tab: "Automatización", title: "Automatización y sistemas", grid: "lg:mx-auto lg:max-w-3xl lg:grid-cols-2", items: plans.slice(3) },
];

const extras = [
  ["Redacción de textos (hasta 3 páginas)", "$50.000"],
  ["Galería de fotos", "$30.000"],
  ["Perfil de Negocio en Google", "$35.000"],
  ["Feed de Instagram", "$40.000"],
  ["Agenda online con herramienta existente", "$60.000"],
  ["Formulario a planilla con aviso", "desde $90.000"],
  ["Reserva con confirmación y recordatorio", "desde $250.000"],
  ["Asistente de WhatsApp para preguntas frecuentes", "desde $450.000"],
  ["Mantención opcional (asistente: $50.000)", "desde $40.000 al mes"],
];

const box = "rounded-2xl border border-white/10 bg-white/[0.03] px-4";
const sum = "flex min-h-12 cursor-pointer items-center text-sm font-semibold text-cyan-200";

export default function PricingSection() {
  const [tab, setTab] = useState("webs");
  const [picked, setPicked] = useState<Record<string, string>>({ webs: "Web Profesional", auto: "Automatización a medida" });

  return (
    <section id="precios" className="relative py-14 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6 text-center sm:mb-12">
          <span className="code-label mb-3 block text-cyan-300">Precios</span>
          <h2 className="text-3xl font-bold text-white sm:text-5xl">
            Inversión clara, <span className="gradient-text">a tu medida</span>
          </h2>
        </header>

        <div className="mb-4 grid grid-cols-2 gap-2 lg:hidden">
          {groups.map((g) => (
            <button key={g.id} type="button" aria-pressed={tab === g.id} onClick={() => setTab(g.id)}
              className={`min-h-11 rounded-full border text-sm font-semibold ${tab === g.id ? "border-blue-400 bg-blue-600 text-white" : "border-white/15 text-white/75"}`}>
              {g.tab}
            </button>
          ))}
        </div>

        {groups.map((g) => (
          <div key={g.id} className={`${tab === g.id ? "" : "hidden lg:block"} lg:mb-10`}>
            <h3 className="mb-4 hidden text-center text-xl font-bold text-white lg:block">{g.title}</h3>
            <div className="mb-4 flex gap-2 lg:hidden">
              {g.items.map((p) => (
                <button key={p.name} type="button" aria-pressed={picked[g.id] === p.name}
                  onClick={() => setPicked({ ...picked, [g.id]: p.name })}
                  style={{ borderColor: picked[g.id] === p.name ? accents[p.name] : undefined }}
                  className="min-h-16 flex-1 rounded-xl border-2 border-white/10 px-1 py-2 text-xs text-white/80">
                  <span className="block font-semibold">{p.name.replace(" a medida", "")}</span>
                  <span style={{ color: accents[p.name] }}>{p.price.replace("desde ", "desde\u00a0")}</span>
                </button>
              ))}
            </div>
            <div className={`grid items-start gap-5 ${g.grid}`}>
              {g.items.map((plan) => (
                <motion.article key={plan.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  style={{ borderTopColor: accents[plan.name] }}
                  className={`${picked[g.id] === plan.name ? "flex" : "hidden lg:flex"} flex-col rounded-2xl border border-t-4 border-white/10 bg-white/[0.03] p-5`}>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xl font-bold text-white">{plan.name}</h4>
                    {plan.badge && (
                      <span className="rounded-full border px-2 py-1 text-[10px] font-bold" style={{ color: accents[plan.name], borderColor: accents[plan.name] }}>{plan.badge}</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-white/70">{plan.result}</p>
                  <p className="my-3 text-3xl font-bold" style={{ color: accents[plan.name] }}>{plan.price}</p>
                  <ul className="space-y-2 text-sm text-white/80">
                    {plan.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accents[plan.name] }} aria-hidden="true" />{f}</li>
                    ))}
                  </ul>
                  {g.id === "webs" && (
                    <p className="mt-3 text-sm font-semibold text-white">Dominio .cl y hosting el primer año incluidos</p>
                  )}
                  <p className="mt-2 text-sm text-white/70">Plazo: {plan.time}</p>
                  {"note" in plan && <p className="mt-2 text-xs leading-relaxed text-white/65">{plan.note}</p>}
                  <details className="my-2">
                    <summary className={sum}>Ver todo lo que incluye</summary>
                    <ul className="space-y-2 text-sm text-white/75">
                      {plan.features.slice(4).map((f) => <li key={f}>• {f}</li>)}
                    </ul>
                    <p className="mt-3 text-sm text-white/65">Ideal para: {plan.idealFor}.</p>
                  </details>
                  <Button asChild variant={plan.popular ? "glow" : "outline"} size="lg" className="w-full">
                    <a href={getWhatsAppUrl(plan.ctaMessage)} target="_blank" rel="noopener noreferrer">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      {plan.ctaLabel}
                    </a>
                  </Button>
                </motion.article>
              ))}
            </div>
          </div>
        ))}

        <div className="mx-auto mt-6 max-w-3xl space-y-2">
          <details className={box}>
            <summary className={sum}>Extras y automatizaciones: precios de referencia</summary>
            <ul className="pb-4 text-sm text-white/80">
              {extras.map(([n, p]) => (
                <li key={n} className="flex justify-between gap-3 border-t border-white/10 py-2"><span>{n}</span><span className="shrink-0 font-semibold">{p}</span></li>
              ))}
              <li className="pt-2 text-white/60">Los costos de WhatsApp, IA y plataformas los paga el cliente.</li>
            </ul>
          </details>
          <details className={box}>
            <summary className={sum}>¿Cuál elijo?</summary>
            <p className="pb-4 text-sm text-white/80">Web Básica si quieres mostrar tu negocio con tus propios textos. Landing si quieres que una página te traiga consultas de un servicio. ¿Dudas? <a href="#contacto" className="underline">Diagnóstico gratis</a>.</p>
          </details>
          <details className={box}>
            <summary className={sum}>¿Tienda online?</summary>
            <p className="pb-4 text-sm text-white/80">Se cotiza según productos, medios de pago y envíos. <a href={getWhatsAppUrl("Hola Rachid, quiero cotizar una tienda online")} target="_blank" rel="noopener noreferrer" className="underline">Cotizar mi tienda</a></p>
          </details>
          <details className={box}>
            <summary className={sum}>Condiciones y notas</summary>
            <p className="pb-4 text-sm leading-relaxed text-white/75">Precios en CLP. Emito boleta de honorarios; los valores no llevan IVA adicional. Automatización y sistemas se cotizan según alcance: el precio depende de cuántas herramientas se conectan, cuántas personas lo usan y cuánto cambia tu forma de trabajar hoy. Antes de empezar recibes una propuesta con alcance y precio claros. Módulos, roles de usuario o integraciones adicionales en sistemas se cotizan aparte. Desde el segundo año, la renovación anual de dominio y hosting de sitios web cuesta $50.000 e incluye renovar el dominio, mantener el sitio publicado y revisar que siga funcionando. El hosting de las tiendas online se cotiza aparte.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
