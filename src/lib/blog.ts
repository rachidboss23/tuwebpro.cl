/**
 * Contenido del blog de tuwebpro.cl.
 * Copiar este archivo a: src/lib/blog.ts
 *
 * Sintaxis inline permitida en cualquier texto: **negrita** y [texto](url).
 * Enlaces que empiezan con "/" son internos (next/link); el resto son externos.
 * Si cambias precios en la sección de Precios, actualiza también estos artículos.
 */

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; items: string[] }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "cta"; title: string; text: string; label: string; href: string };

export type BlogPost = {
  slug: string;
  /** H1 visible del artículo */
  title: string;
  /** <title> sin sufijo (el layout agrega "| TuWebPro") */
  metaTitle: string;
  /** meta description, máximo 155 caracteres */
  description: string;
  /** ISO yyyy-mm-dd */
  date: string;
  dateModified: string;
  readingMinutes: number;
  /** slugs de artículos relacionados */
  related: string[];
  content: Block[];
};

const priceGuide: BlogPost = {
  slug: "cuanto-cuesta-una-pagina-web-en-chile",
  title: "Cuánto cuesta una página web en Chile en 2026: precios reales y qué incluye cada tipo",
  metaTitle: "Cuánto cuesta una página web en Chile (2026)",
  description:
    "Precios de páginas web en Chile en 2026: rangos de mercado, qué incluye cada tipo, costos anuales y cómo comparar cotizaciones sin sorpresas.",
  date: "2026-11-27",
  dateModified: "2026-11-27",
  readingMinutes: 6,
  related: ["pagina-web-o-landing-page-cual-elegir"],
  content: [
    {
      type: "p",
      text: "Una página web en Chile puede costar desde $150.000 hasta varios millones de pesos. Esa diferencia casi nunca se explica por el diseño: depende de cuánto trabajo hay detrás (textos, cantidad de páginas, funciones) y de lo que pasa después de publicarla. Aquí te explico los rangos de mercado, qué incluye cada tipo de proyecto y cómo comparar cotizaciones sin llevarte sorpresas.",
    },
    {
      type: "callout",
      title: "En resumen",
      items: [
        "**Web simple o landing page:** entre $150.000 y $500.000 es un rango habitual en Chile.",
        "**Web más elaborada para un negocio establecido:** entre $500.000 y $2.000.000.",
        "**Tienda online:** suele partir cerca de $500.000 y sube según productos, medios de pago y envíos.",
        "**Cada año:** además del diseño, cuentan el dominio .cl y el hosting.",
      ],
    },
    { type: "h2", text: "Rangos de precio en Chile según el tipo de sitio" },
    {
      type: "p",
      text: "Según una [guía de GoDaddy sobre costos en Chile](https://www.godaddy.com/resources/latam/clientes/cuanto-cuesta-pagina-web-chile), las webs básicas y las landing pages de pequeñas empresas se mueven entre $150.000 y $500.000; un sitio más elaborado, entre $500.000 y $2.000.000; y uno avanzado o muy personalizado, entre $2.000.000 y $5.000.000. Por su parte, [2x3](https://www.2x3.cl/p/precios-disenador-web) muestra promedios de diseñadores web de alrededor de $300.000, $600.000 y $1.000.000. Son referencias y no tarifas fijas: cada proyecto se cotiza según su alcance.",
    },
    {
      type: "table",
      caption:
        "Rangos de mercado según guías publicadas en Chile, y los precios de mis planes. Valores en pesos chilenos.",
      headers: ["Tipo de sitio", "Para qué sirve", "Rango de mercado", "Mis precios"],
      rows: [
        [
          "Web básica (1 a 3 páginas)",
          "Presentar tu negocio con tus propios textos",
          "$150.000 – $500.000",
          "$150.000",
        ],
        [
          "Landing page",
          "Conseguir contactos para un servicio o campaña",
          "$150.000 – $500.000",
          "$250.000",
        ],
        [
          "Web profesional (hasta 6 páginas)",
          "Empresas con varios servicios y blog",
          "$500.000 – $2.000.000",
          "$590.000",
        ],
        [
          "Tienda online",
          "Vender productos con carrito y pagos",
          "Desde cerca de $500.000",
          "Se cotiza según alcance",
        ],
        [
          "Sitio avanzado o sistema a medida",
          "Funciones propias, usuarios y base de datos",
          "$2.000.000 – $5.000.000 (sitios avanzados)",
          "Sistemas desde $2.500.000",
        ],
      ],
    },
    { type: "h2", text: "¿Por qué una landing page puede costar más que una web de 3 páginas?" },
    {
      type: "p",
      text: "Parece contradictorio, pero no lo es. Una web básica presenta tu negocio con los textos que tú entregas. Una landing page es una sola página, pero con el mensaje y la estructura trabajados para que alguien te contacte: propuesta de valor, beneficios, preguntas frecuentes y un llamado a la acción claro. Lo que se paga es el trabajo de ordenar y redactar ese mensaje, no el número de páginas. Si quieres verlo con calma, te dejé una [guía sobre web o landing page](/blog/pagina-web-o-landing-page-cual-elegir).",
    },
    { type: "h2", text: "Qué hace subir o bajar el precio" },
    {
      type: "ul",
      items: [
        "**Textos y fotos:** si ya los tienes, el trabajo baja. Si hay que ordenarlos o redactarlos, sube.",
        "**Cantidad de páginas:** cada página extra suma diseño, contenido y pruebas.",
        "**Funciones:** formularios avanzados, mapas, blog, pagos o reservas agregan horas de desarrollo.",
        "**Diseño a medida o plantilla:** mientras más personalizado, más horas de trabajo.",
        "**SEO:** títulos, descripciones, velocidad y estructura bien hechos toman tiempo. Y posicionar en Google es un proceso de meses, sin garantías.",
        "**Ajustes y soporte:** cuántas rondas de cambios y cuánto soporte después de publicar incluye el precio.",
      ],
    },
    { type: "h2", text: "Los costos que se repiten cada año" },
    {
      type: "p",
      text: "Publicar la página no es el final del gasto. Cada año hay que renovar el dominio y mantener el hosting. Como referencia, GoDaddy ofrece un dominio .cl desde $9.999 y hosting desde $1.299 al mes, y [2x3](https://www.2x3.cl/p/precios-hosting-web) reporta promedios de hosting entre $20.000 y $500.000 según el tipo de servicio. En mis planes, el primer año de dominio .cl y hosting va incluido; desde el segundo año, la renovación cuesta $50.000 al año e incluye mantener el sitio publicado y revisar que siga funcionando.",
    },
    { type: "h2", text: "¿Y una tienda online?" },
    {
      type: "p",
      text: "Una tienda es más que una web con fotos: lleva carrito, medios de pago (por ejemplo Webpay, Flow o Mercado Pago), cálculo de envíos y carga de productos. GoDaddy ubica el punto de partida cerca de $500.000, con alzas hacia los $800.000 o más según las personalizaciones. También puedes armarla tú en una plataforma como [Tiendanube](https://www.tiendanube.com/cl/planes-y-precios?c=CL), cuyos planes parten en $7.999 al mes más IVA: es más barato al inicio, pero te encargas tú del diseño, la configuración y la carga de productos. Yo cotizo las tiendas según alcance (productos, medios de pago y envíos), porque ahí es donde más varía el precio.",
    },
    { type: "h2", text: "Cómo comparar cotizaciones sin sorpresas" },
    {
      type: "ol",
      items: [
        "**Pregunta si el precio lleva IVA.** Muchas cotizaciones se entregan «más IVA». Yo emito boleta de honorarios y mis valores no llevan IVA adicional.",
        "**Revisa qué incluye:** cantidad de páginas, rondas de ajustes, SEO básico, SSL, publicación y soporte posterior.",
        "**Pregunta por el segundo año:** cuánto cuesta renovar el dominio y el hosting.",
        "**Confirma de quién es el código y el dominio.** En mis proyectos, el código es tuyo una vez pagado el trabajo.",
        "**Pide los plazos por escrito y desde cuándo corren.** En mis planes cuentan desde que recibo tus textos y fotos.",
        "**Mira proyectos reales** y, si puedes, conversa con alguien que ya haya trabajado con esa persona o agencia.",
      ],
    },
    { type: "h2", text: "¿Cuál me conviene?" },
    {
      type: "ul",
      items: [
        "Si ya tienes tus textos y solo necesitas estar en internet con orden: una **web básica**.",
        "Si quieres que una sola página te traiga consultas de un servicio: una **landing page**.",
        "Si tienes varios servicios y necesitas verte como una empresa establecida: una **web profesional**.",
        "Si vendes productos: una **tienda online**, cotizada según alcance.",
      ],
    },
    {
      type: "p",
      text: "¿No sabes cuál elegir? [Pide tu diagnóstico gratis](/#contacto) y te recomiendo la opción más conveniente para tu caso. También puedes revisar [los planes y precios](/#precios).",
    },
    { type: "h2", text: "Preguntas frecuentes" },
    { type: "h3", text: "¿Cuánto cuesta una página web para una pyme en Chile?" },
    {
      type: "p",
      text: "Para una pyme que parte, lo habitual es entre $150.000 y $500.000 si necesita una web simple o una landing page, y entre $500.000 y $2.000.000 si necesita algo más completo. El monto final depende del alcance.",
    },
    { type: "h3", text: "¿Es mejor una landing page o una página web?" },
    {
      type: "p",
      text: "Depende del objetivo. Una landing page busca que te contacten por un servicio concreto; una web presenta tu negocio completo. Lo explico en detalle en [esta guía](/blog/pagina-web-o-landing-page-cual-elegir).",
    },
    { type: "h3", text: "¿El dominio y el hosting están incluidos?" },
    {
      type: "p",
      text: "Depende de quién cotice. En mis planes web, el primer año de dominio .cl y hosting está incluido; desde el segundo año, la renovación cuesta $50.000 al año.",
    },
    { type: "h3", text: "¿Cuánto se demora en estar lista?" },
    {
      type: "p",
      text: "En mis planes, una web básica toma de 2 a 3 días hábiles y una landing de 3 a 5 días hábiles, contados desde que recibo tus textos y fotos. Una web profesional toma entre 1 y 2 semanas.",
    },
    { type: "h3", text: "¿Una página web me asegura aparecer en Google?" },
    {
      type: "p",
      text: "No. Una web bien construida (rápida, ordenada y con SEO básico) ayuda, pero posicionarse en Google es un proceso de meses que depende de la competencia y del contenido. Nadie serio puede garantizártelo.",
    },
    { type: "h2", text: "Fuentes" },
    {
      type: "ul",
      items: [
        "[GoDaddy: Cuánto cuesta hacer una página web en Chile](https://www.godaddy.com/resources/latam/clientes/cuanto-cuesta-pagina-web-chile)",
        "[2x3: Precios de diseñadores web en Chile](https://www.2x3.cl/p/precios-disenador-web)",
        "[2x3: Precios de hosting web](https://www.2x3.cl/p/precios-hosting-web)",
        "[Tiendanube: planes y precios en Chile](https://www.tiendanube.com/cl/planes-y-precios?c=CL)",
      ],
    },
    {
      type: "p",
      text: "Precios y rangos revisados en noviembre de 2026. Son referenciales y pueden cambiar.",
    },
    {
      type: "cta",
      title: "¿Quieres un precio para tu caso?",
      text: "Cuéntame qué necesitas y te respondo en menos de 24 horas, con una propuesta clara y sin costo.",
      label: "Pide tu diagnóstico gratis",
      href: "/#contacto",
    },
  ],
};

const webVsLanding: BlogPost = {
  slug: "pagina-web-o-landing-page-cual-elegir",
  title: "Página web o landing page: cuál necesita tu negocio",
  metaTitle: "Página web o landing page: cuál elegir",
  description:
    "Diferencias reales entre una página web y una landing page, cuándo conviene cada una, qué preparar y cómo evitar pagar de más. Guía simple para pymes.",
  date: "2026-11-27",
  dateModified: "2026-11-27",
  readingMinutes: 4,
  related: ["cuanto-cuesta-una-pagina-web-en-chile"],
  content: [
    {
      type: "p",
      text: "Si estás por contratar una web, seguro te preguntaste si necesitas una página web completa o una landing page. Suenan parecido, pero sirven para cosas distintas, y elegir mal significa pagar por algo que no te trae clientes.",
    },
    {
      type: "callout",
      title: "En resumen",
      items: [
        "**Página web:** presenta tu negocio completo, con varias secciones y tus propios textos.",
        "**Landing page:** una sola página pensada para una acción, por ejemplo que te contacten por un servicio concreto.",
        "**La diferencia no es el número de páginas:** es el objetivo.",
      ],
    },
    { type: "h2", text: "Qué es una página web y para quién sirve" },
    {
      type: "p",
      text: "Es un sitio con varias páginas (por ejemplo inicio, servicios y contacto) que presenta lo que haces. Sirve cuando la gente ya te busca o te recomiendan, y necesita ver quién eres, qué ofreces y cómo contactarte. Es la tarjeta de presentación de tu negocio. En mi plan Web Básica, tú entregas los textos y las fotos, y yo los presento con orden, en hasta 3 páginas.",
    },
    { type: "h2", text: "Qué es una landing page y cuándo conviene" },
    {
      type: "p",
      text: "Es una sola página con una estructura pensada para convencer: propuesta de valor, beneficios, preguntas frecuentes y un llamado a la acción claro. No tiene un menú con diez opciones que distraigan: todo lleva al mismo botón. Conviene cuando quieres promocionar un servicio concreto o una campaña (por ejemplo, anuncios en Instagram o Google) y necesitas que quien llegue te escriba o te llame.",
    },
    { type: "h2", text: "Comparación rápida" },
    {
      type: "table",
      caption: "Diferencias entre una página web y una landing page, con los precios de mis planes.",
      headers: ["Aspecto", "Página web", "Landing page"],
      rows: [
        ["Objetivo", "Presentar el negocio completo", "Conseguir un contacto por un servicio"],
        ["Páginas", "Varias (en mi plan básico, hasta 3)", "Una sola"],
        ["Textos", "Los entregas tú", "Te ayudo a ordenar y redactar el mensaje"],
        [
          "Ideal para",
          "Negocios que ya reciben clientes por recomendación",
          "Campañas y servicios específicos",
        ],
        ["Precio en mis planes", "$150.000 (Web Básica)", "$250.000"],
      ],
    },
    { type: "h2", text: "¿Por qué una landing puede costar más si es una sola página?" },
    {
      type: "p",
      text: "Porque el trabajo no está en la cantidad de páginas, sino en el mensaje. Armar una landing implica decidir qué decir, en qué orden, qué dudas responder y qué hacer para que la persona dé el siguiente paso. Ese trabajo de ordenar y redactar es lo que se paga. Si ya tienes tus textos listos, una web básica puede ser suficiente y más económica. Si quieres ver los rangos de mercado, revisa [cuánto cuesta una página web en Chile](/blog/cuanto-cuesta-una-pagina-web-en-chile).",
    },
    { type: "h2", text: "Cómo elegir en 3 preguntas" },
    {
      type: "ol",
      items: [
        "**¿Cómo llegan tus clientes hoy?** Si es por recomendación y redes, una web básica que te respalde suele alcanzar. Si piensas pagar publicidad, conviene una landing.",
        "**¿Tienes un servicio principal que quieres vender?** Una landing lo destaca. Si ofreces varios servicios distintos, una web los ordena mejor.",
        "**¿Ya tienes tus textos y fotos?** Si los tienes, la web básica los aprovecha. Si no, la landing incluye ayuda para ordenar el mensaje.",
      ],
    },
    { type: "h2", text: "Qué conviene preparar antes de empezar" },
    {
      type: "ul",
      items: [
        "Los textos básicos: qué haces, para quién y cómo contactarte.",
        "Tu logo y tus colores, si ya los tienes.",
        "Fotos reales de tu trabajo (funcionan mejor que las genéricas).",
        "El WhatsApp o correo donde quieres recibir las consultas.",
        "Ejemplos de páginas que te gusten, para entender tu estilo.",
      ],
    },
    { type: "h2", text: "Errores comunes" },
    {
      type: "ul",
      items: [
        "**Contratar una landing y no llevarle visitas:** sola no genera tráfico. Necesita que alguien llegue desde anuncios, redes o Google.",
        "**Pedir una web de 8 páginas sin tener los textos:** se atrasa y se encarece.",
        "**No decidir la acción principal:** ¿quieres que llamen, que escriban por WhatsApp o que pidan una cotización?",
        "**Olvidar el celular:** muchas personas te van a ver desde el teléfono, así que el diseño debe verse y funcionar bien ahí.",
      ],
    },
    { type: "h2", text: "Preguntas frecuentes" },
    { type: "h3", text: "¿Puedo partir con una landing y después ampliar a una web completa?" },
    {
      type: "p",
      text: "Sí. Es una ruta común: primero una página que te traiga consultas y después sumas secciones cuando tengas más contenido y más clientes.",
    },
    { type: "h3", text: "¿Cuánto cuesta cada una?" },
    {
      type: "p",
      text: "En mis planes, la Web Básica cuesta $150.000 y la Landing Page $250.000, con dominio .cl y hosting el primer año incluidos. Puedes ver el detalle en [la sección de precios](/#precios).",
    },
    { type: "h3", text: "¿Cuánto se demora?" },
    {
      type: "p",
      text: "Una web básica toma de 2 a 3 días hábiles y una landing de 3 a 5 días hábiles, contados desde que recibo tus textos y fotos.",
    },
    {
      type: "cta",
      title: "¿No sabes cuál elegir?",
      text: "Cuéntame tu caso y te recomiendo la opción más conveniente. El diagnóstico inicial no tiene costo.",
      label: "Pide tu diagnóstico gratis",
      href: "/#contacto",
    },
  ],
};

export const posts: BlogPost[] = [priceGuide, webVsLanding];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}