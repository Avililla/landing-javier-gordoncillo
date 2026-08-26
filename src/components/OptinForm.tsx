"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "ok" | "error";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "cms_rf"] as const;

/**
 * Formulario de captación. Conserva los UTM de la URL (TikTok → bio → Perú…)
 * y los envía junto al alta a /api/subscribe.
 */
export function OptinForm({ id, cta = "Quiero el radar" }: { id: string; cta?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const data: Record<string, FormDataEntryValue> = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    // UTM de la URL (TikTok → bio → Perú…), igual que los campos ocultos de GHL
    const params = new URLSearchParams(window.location.search);
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) data[k] = v;
    }
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-yellow/40 bg-yellow/10 p-6 text-center"
      >
        <p className="display text-2xl text-yellow">Dentro.</p>
        <p className="mt-2 text-sm text-cream/80">
          Revisa tu correo: El Radar llega en unos minutos. Si no lo ves, mira en promociones o spam.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate={false}>
      <label className="block">
        <span className="sr-only">Nombre</span>
        <input
          id={`${id}-name`}
          name="first_name"
          type="text"
          required
          autoComplete="given-name"
          placeholder="Tu nombre"
          className="field w-full rounded-xl px-4 py-3.5 text-base"
        />
      </label>
      <label className="block">
        <span className="sr-only">Tu mejor email</span>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="Tu mejor email"
          className="field w-full rounded-xl px-4 py-3.5 text-base"
        />
      </label>

      <label className="flex items-start gap-3 text-xs leading-relaxed text-cream/70">
        <input
          name="terms_and_conditions"
          type="checkbox"
          required
          className="mt-0.5 size-4 shrink-0 accent-yellow"
        />
        <span>
          Acepto recibir emails semanales de Javier Gordoncillo y estoy de acuerdo con la{" "}
          <a href="/privacidad" className="underline decoration-yellow/60 underline-offset-2 hover:text-cream">
            política de privacidad
          </a>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-yellow w-full rounded-xl px-6 py-4 text-base disabled:opacity-70"
      >
        {status === "sending" ? "Enviando…" : cta}
      </button>

      {status === "error" && (
        <p role="alert" className="text-xs text-yellow">
          No se pudo enviar. Revisa el email e inténtalo de nuevo.
        </p>
      )}

      <p className="text-center text-[11px] text-cream/50">
        Gratis. Te puedes borrar cuando quieras.
      </p>
    </form>
  );
}
