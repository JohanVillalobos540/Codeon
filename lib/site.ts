/**
 * Datos de contacto del sitio. Lo que esté vacío se muestra como pendiente
 * y sus enlaces quedan desactivados.
 */
export const site = {
  /** Correo de contacto. */
  email: "",
  /** Teléfono tal como se mostrará en pantalla. */
  phone: "",
  /** WhatsApp con código de país y solo dígitos, ej. "5215512345678". */
  whatsapp: "",
  address: "Ciudad de México",
  social: { x: "", linkedin: "", github: "", instagram: "" },
};

export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export function whatsappUrl(text?: string) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
