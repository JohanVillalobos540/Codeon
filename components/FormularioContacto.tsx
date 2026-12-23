"use client";

import { useState, type FormEvent } from "react";
import { whatsappUrl } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "service" | "message", string>>;

const services = ["Desarrollo Web", "Desarrollo Móvil", "Consultoría / Arquitectura", "Otro"];

export default function FormularioContacto() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const [name, email, service, message] = ["name", "email", "service", "message"].map(get);

    const found: Errors = {};
    if (!name) found.name = "Escribe tu nombre.";
    if (!/^\S+@\S+\.\S+$/.test(email)) found.email = "Escribe un correo válido, como nombre@empresa.com.";
    if (!service) found.service = "Elige un servicio.";
    if (!message) found.message = "Cuéntanos brevemente qué necesitas.";
    setErrors(found);
    setStatus(null);

    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const url = whatsappUrl(`Hola, soy ${name} (${email}).\nMe interesa: ${service}.\n\n${message}`);
    if (!url) {
      setStatus({ ok: false, text: "El envío todavía no está disponible. Tu mensaje no se envió." });
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ ok: true, text: "Abrimos WhatsApp con tu mensaje listo. Solo falta que lo envíes ahí." });
  }

  const props = (key: keyof Errors) => ({
    id: key,
    name: key,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  const error = (key: keyof Errors) =>
    errors[key] && (
      <span id={`${key}-error`} className="text-sm text-danger">
        {errors[key]}
      </span>
    );

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 rounded-3xl border-brand p-6 sm:grid-cols-2 md:p-8">
      <div className="grid content-start gap-2">
        <label htmlFor="name" className="font-semibold">Nombre completo</label>
        <input {...props("name")} autoComplete="name" className="field" />
        {error("name")}
      </div>
      <div className="grid content-start gap-2">
        <label htmlFor="email" className="font-semibold">Correo electrónico</label>
        <input {...props("email")} type="email" autoComplete="email" placeholder="nombre@empresa.com" className="field" />
        {error("email")}
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <label htmlFor="service" className="font-semibold">Servicio de interés</label>
        <select {...props("service")} defaultValue="" className="field">
          <option value="">Selecciona un servicio</option>
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
        {error("service")}
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <label htmlFor="message" className="font-semibold">Cuéntanos sobre tu proyecto</label>
        <textarea {...props("message")} rows={5} placeholder="Necesito desarrollar una plataforma para..." className="field resize-y" />
        {error("message")}
      </div>
      <button type="submit" className="btn bg-brand text-ink sm:col-span-2">
        Enviar Solicitud
      </button>
      <p role="status" className={`sm:col-span-2 empty:hidden ${status?.ok ? "text-whatsapp" : "text-danger"}`}>
        {status?.text}
      </p>
    </form>
  );
}
