"use client";

import { motion } from "framer-motion";
import { Check, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileCollapse } from "@/components/ui/mobile-collapse";

const WHATSAPP_NUMBER = "56987257444";
const WHATSAPP_BASE =
  "https://wa.me/56987257444?text=Hola%20Rachid%2C%20quiero%20cotizar%20un%20proyecto";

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
      "No incluye redacción ni estrategia de venta",
      "Formulario de contacto y botón de WhatsApp",
      "SEO básico para aparecer en Google",
      "Dominio .cl y hosting por el primer año + publicación en producción",
      "SSL incluido",
      "1 ronda de ajustes durante el desarrollo",
      "1 semana de soporte post-lanzamiento",
    ],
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
    ctaLabel: "Cotizar este plan",
    ctaMessage: "Hola Rachid, me interesa el plan Web Profesional",
  },
  {
    name: "Automatización a medida",
    result: "Las tareas repetitivas se hacen solas",
    price: "Cotiza según alcance",
    currency: "",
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

export default function PricingSection() {
  return (
    <section id="precios" className="relative overflow-hidden py-14 sm:py-28">
      <div className="absolute inset-0 dot-pattern opacity-20" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/[0.04] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center sm:mb-16"
        >
          <span className="code-label mb-4 block text-blue-300">Precios</span>
          <h2 className="mb-5 text-3xl font-bold text-white sm:text-5xl">
            Inversión clara,
            <br />
            <span className="gradient-text">solución a tu medida</span>
          </h2>
          <p className="mx-auto max-w-lg text-base text-white/75 sm:text-lg">
            Precios en pesos chilenos, con lo que incluye cada plan detallado abajo.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {plans.map((plan, index) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`relative flex flex-col rounded-2xl border p-4 transition-colors duration-300 sm:p-6 ${plan.border} ${plan.gradient} ${plan.popular ? "shadow-lg shadow-violet-950/30" : "glass"}`}
            >
              {plan.badge && (
                <span
                  className={`mb-4 inline-flex min-h-7 w-fit items-center rounded-full px-3 py-1 text-xs font-bold tracking-wide text-white ${
                    plan.popular
                      ? "bg-violet-600"
                      : "bg-emerald-700"
                  }`}
                >
                  {plan.badge}
                </span>
              )}
              {plan.result ? (
                <p className="mb-2 text-sm font-semibold leading-snug text-cyan-200 md:min-h-10">
                  {plan.result}
                </p>
              ) : (
                <div className="hidden md:block md:min-h-10" aria-hidden="true" />
              )}
              <h3 className="mb-2 text-xl font-bold text-white">{plan.name}</h3>
              {plan.idealFor ? (
                <p className="mb-4 text-sm text-white/75 md:mb-5 md:min-h-10">
                  Ideal para: {plan.idealFor}
                </p>
              ) : (
                <div className="hidden md:mb-5 md:block md:min-h-10" aria-hidden="true" />
              )}
              <div className="mb-4 border-b border-white/10 pb-4 md:mb-5 md:min-h-[4.5rem]">
                <p className="text-2xl font-bold leading-tight text-white">
                  {plan.price}
                </p>
                {plan.currency && (
                  <p className="mt-1 text-sm text-white/70">{plan.currency}</p>
                )}
              </div>

              <MobileCollapse label="Ver qué incluye" className="flex-1">
              <ul className="mb-4 space-y-3 md:mb-6">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-snug text-white/80"
                  >
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.color === "violet"
                          ? "text-violet-300"
                          : plan.color === "emerald"
                            ? "text-emerald-300"
                            : "text-cyan-300"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              </MobileCollapse>

              <p className="mb-4 text-sm text-white/75 md:mb-5">
                <span className="mr-1" aria-hidden="true">⏱</span>
                <span className="sr-only">Plazo estimado: </span>
                {plan.time}
              </p>
              <Button
                asChild
                variant={plan.popular ? "glow" : "outline"}
                size="lg"
                className="w-full"
              >
                <a
                  href={getWhatsAppUrl(plan.ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  {plan.ctaLabel}
                </a>
              </Button>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 space-y-3 text-center sm:mt-10">
          <p className="text-sm leading-relaxed text-white/80">
            ¿Básica o Landing? Si quieres mostrar tu negocio completo con tus propios textos, la Web Básica. Si quieres que una sola página te traiga consultas de un servicio, la Landing: yo te ayudo con el mensaje.
          </p>
          <p className="text-sm leading-relaxed text-white/80">
            ¿No sabes cuál elegir?{" "}
            <a
              href="#contacto"
              className="touch-target-44 font-semibold text-cyan-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Cuéntame tu caso
            </a>{" "}
            y te recomiendo el más conveniente. El diagnóstico inicial no tiene costo.
          </p>
          <p className="text-sm leading-relaxed text-white/80">
            ¿Necesitas algo diferente?{" "}
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target-44 font-semibold text-cyan-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Escríbeme
            </a>{" "}
            y armo una propuesta a medida sin costo.
          </p>
          <p className="text-sm leading-relaxed text-white/80">
            ¿Necesitas una tienda online? Se cotiza según alcance: productos, medios de pago y envíos.{" "}
            <a
              href={getWhatsAppUrl("Hola Rachid, quiero cotizar una tienda online")}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target-44 font-semibold text-cyan-200 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Cotizar mi tienda
            </a>
          </p>
          <p className="text-sm leading-relaxed text-white/70">
            Precios en CLP. Emito boleta de honorarios; los valores no llevan IVA adicional. Automatización y sistemas se cotizan según alcance: el precio depende de cuántas herramientas se conectan, cuántas personas lo usan y cuánto cambia tu forma de trabajar hoy. Antes de empezar recibes una propuesta con alcance y precio claros. Módulos, roles de usuario o integraciones adicionales en sistemas se cotizan aparte. Desde el segundo año, la renovación anual de dominio y hosting de sitios web cuesta $50.000 e incluye renovar el dominio, mantener el sitio publicado y revisar que siga funcionando. El hosting de las tiendas online se cotiza aparte.
          </p>
        </div>
      </div>
    </section>
  );
}
