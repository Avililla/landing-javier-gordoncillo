import { NextResponse } from "next/server";

/**
 * Recibe el alta del formulario y la reenvía al CRM.
 *
 * La landing original vive en GoHighLevel (leadconnectorhq). Para conectar esta
 * landing con la misma lista, define SUBSCRIBE_WEBHOOK_URL en .env.local con la
 * URL del webhook de entrada (GHL → Automation → Inbound Webhook) o el endpoint
 * que uses (n8n, Make…). Si no está definida, se registra en consola y se
 * responde OK para poder probar la UI.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const name = typeof body.first_name === "string" ? body.first_name.trim() : "";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Nombre o email no válidos" }, { status: 422 });
  }

  const payload = {
    first_name: name,
    email,
    terms_and_conditions: body.terms_and_conditions === "on",
    utm_source: body.utm_source ?? null,
    utm_medium: body.utm_medium ?? null,
    utm_campaign: body.utm_campaign ?? null,
    utm_content: body.utm_content ?? null,
    utm_term: body.utm_term ?? null,
    cms_rf: body.cms_rf ?? null,
    source: "landing-nextjs",
  };

  const webhook = process.env.SUBSCRIBE_WEBHOOK_URL;
  if (!webhook) {
    console.log("[subscribe] SUBSCRIBE_WEBHOOK_URL no definida. Lead:", payload);
    return NextResponse.json({ ok: true, forwarded: false });
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.error("[subscribe] webhook respondió", res.status);
    return NextResponse.json({ error: "No se pudo registrar" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, forwarded: true });
}
