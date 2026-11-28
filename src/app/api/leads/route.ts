import { NextResponse } from "next/server";
import { LEAD_INTERESTS, LEAD_SOURCES } from "@/lib/leadOptions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function optionalString(
  body: Record<string, unknown>,
  field: string,
  maxLength: number,
): string | null {
  const value = body[field];
  if (value === undefined || value === null) {
    return "";
  }
  if (typeof value !== "string") {
    return null;
  }

  const trimmedValue = value.trim();
  return trimmedValue.length <= maxLength ? trimmedValue : null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  if (body.botcheck) {
    return NextResponse.json({ success: true });
  }

  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const interes = typeof body.interes === "string" ? body.interes.trim() : "";

  if (
    !nombre ||
    nombre.length > 120 ||
    !EMAIL_PATTERN.test(email) ||
    email.length > 254 ||
    !LEAD_INTERESTS.includes(interes as (typeof LEAD_INTERESTS)[number])
  ) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const whatsapp = optionalString(body, "whatsapp", 40);
  const mensaje = optionalString(body, "mensaje", 5000);
  const fuente = optionalString(body, "fuente", 40);
  const utmSource = optionalString(body, "utm_source", 255);
  const utmMedium = optionalString(body, "utm_medium", 255);

  if (
    whatsapp === null ||
    mensaje === null ||
    fuente === null ||
    utmSource === null ||
    utmMedium === null ||
    (fuente !== "" &&
      !LEAD_SOURCES.includes(fuente as (typeof LEAD_SOURCES)[number]))
  ) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("leads").insert({
      nombre,
      email,
      whatsapp: whatsapp || null,
      interes,
      mensaje: mensaje || null,
      fuente: fuente || null,
      utm_source: utmSource || null,
      utm_medium: utmMedium || null,
    });

    if (error) {
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("No se pudo guardar el lead en Supabase:", error);
    return NextResponse.json(
      { error: "No se pudo guardar el lead." },
      { status: 500 },
    );
  }
}
