"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "¿Cuánto cuesta una página web?",
    a: "La Web Básica (1 a 3 páginas) cuesta $150.000 CLP. La Landing Page cuesta $250.000 y la Web Profesional $590.000. Los sistemas a medida parten desde $2.500.000 y las automatizaciones parten desde $90.000. Las tiendas online se cotizan según alcance.",
  },
  {
    q: "¿Los precios llevan IVA?",
    a: "No. Emito boleta de honorarios y los valores publicados no llevan IVA adicional.",
  },
  {
    q: "¿Cómo se paga?",
    a: "En dos partes: un anticipo para comenzar y el saldo al entregar. Los montos y fechas quedan por escrito en la propuesta, antes de empezar. Emito boleta de honorarios.",
  },
  {
    q: "¿Cuánto se demora?",
    a: "Web Básica: 2–3 días hábiles. Landing Page: 3–5 días hábiles. Web Profesional: 1–2 semanas. Todos los plazos cuentan desde que recibo tus textos y fotos. Los sistemas y las automatizaciones dependen del alcance del proyecto.",
  },
  {
    q: "¿Cuál es la diferencia entre Web Básica y Landing Page?",
    a: "La diferencia no es el número de páginas, sino el objetivo: la Web Básica presenta tu negocio con tus textos y la Landing es una sola página con el mensaje y la estructura trabajados para generar contactos.",
  },
  {
    q: "¿Qué necesito entregarte?",
    a: "Tus textos, tu logo y tus fotos. Si todavía no los tienes, te oriento sobre qué preparar y en qué formato.",
  },
  {
    q: "¿Qué soporte incluyen los planes?",
    a: "Web Básica: 1 semana. Landing Page: 2 semanas. Web Profesional: 1 mes. Sistema / SaaS: 1 mes de soporte; luego, mantención mensual opcional.",
  },
  {
    q: "¿Qué son las rondas de ajustes?",
    a: "Son revisiones de cambios sobre el trabajo entregado (textos, colores, orden). Cada plan incluye un número definido: Web Básica 1, Landing Page 2 y Web Profesional 3.",
  },
  {
    q: "¿Y si necesito cambios después de la etapa de cambios gratis?",
    a: "Se ve de acuerdo con el tipo de cambio que necesites, porque varía mucho: no es lo mismo cambiar un texto que agregar una página nueva. Escríbeme y te cotizo.",
  },
  {
    q: "¿Cuánto cuesta una tienda online?",
    a: "Depende del alcance: cantidad de productos, medios de pago y envíos. El hosting de una tienda se cotiza aparte. Cuéntame tu caso y te hago una propuesta.",
  },
  {
    q: "¿Qué pasa con el dominio, el hosting y la mantención?",
    a: "El primer año de dominio .cl y hosting está incluido en los planes web. Desde el segundo año, la renovación de dominio y hosting cuesta $50.000 al año e incluye mantener el sitio publicado y revisar que siga funcionando. El hosting de las tiendas online se cotiza aparte.",
  },
  {
    q: "¿El código del proyecto es mío?",
    a: "Sí. El código es tuyo una vez pagado el proyecto.",
  },
  {
    q: "¿Cómo empiezo?",
    a: "Cuéntame qué necesitas por el formulario o por WhatsApp. Respondo en menos de 24 horas con una propuesta clara y sin costo.",
  },
  {
    q: "¿Puedo sumar extras a mi plan?",
    a: "Sí. Los extras tienen precio de referencia en la sección de precios y el alcance se confirma por escrito antes del anticipo.",
  },
];

export default function FaqSection() {
  const [openItems, setOpenItems] = useState<Set<string>>(() => new Set());
  const [all, setAll] = useState(false);

  return (
    <section id="preguntas" className="relative overflow-hidden py-12 sm:py-24">
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6 text-center sm:mb-10">
          <span className="code-label mb-3 block text-cyan-300">Preguntas</span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Preguntas frecuentes</h2>
        </header>

        <div className="space-y-3">
          {faqs.slice(0, all ? faqs.length : 6).map((item) => (
            <details
              key={item.q}
              open={openItems.has(item.q)}
              onToggle={(event) => {
                const isOpen = event.currentTarget.open;
                setOpenItems((current) => {
                  const next = new Set(current);
                  if (isOpen) next.add(item.q);
                  else next.delete(item.q);
                  return next;
                });
              }}
              className="group glass rounded-2xl border border-white/10 open:border-cyan-300/30"
            >
              <summary
                aria-expanded={openItems.has(item.q)}
                className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:px-5 [&::-webkit-details-marker]:hidden"
              >
                {item.q}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-cyan-200 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-white/80 sm:px-5 sm:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button type="button" onClick={() => setAll(!all)} className="min-h-11 text-sm font-semibold text-cyan-200 underline underline-offset-4">
            {all ? "Ver menos" : "Ver todas las preguntas"}
          </button>
        </div>
      </div>
    </section>
  );
}
