import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import FormularioContacto from "@/components/FormularioContacto";
import { site, whatsappUrl } from "@/lib/site";

const details = [
  { icon: faEnvelope, label: "Correo", value: site.email, href: `mailto:${site.email}` },
  { icon: faPhone, label: "Teléfono", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
  { icon: faLocationDot, label: "Ubicación", value: site.address },
];

export default function Contacto() {
  const whatsapp = whatsappUrl();
  return (
    <section id="contacto" className="relative panel">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_60%,rgb(34_228_245/0.13),transparent_42%)]" />
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="heading">
            Empecemos tu próximo <span className="text-brand">proyecto</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            ¿Tienes un reto tecnológico? Cuéntanos tu idea y nuestro equipo se pondrá en contacto contigo en menos de 24 horas.
          </p>
          <dl className="mt-10 grid gap-6">
            {details.map((item) => (
              <div key={item.label} className="grid grid-cols-[44px_1fr] gap-x-4">
                <dt className="contents">
                  <span className="row-span-2 grid size-11 place-items-center rounded-xl bg-white/7 text-cyan">
                    <FontAwesomeIcon icon={item.icon} />
                  </span>
                  <span className="text-sm text-muted">{item.label}</span>
                </dt>
                <dd className="font-semibold">
                  {!item.value ? "[pendiente]" : item.href ? <a href={item.href} className="hover:text-cyan">{item.value}</a> : item.value}
                </dd>
              </div>
            ))}
          </dl>
          {whatsapp ? (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn mt-10 bg-whatsapp text-ink">
              <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
              Escríbenos por WhatsApp
            </a>
          ) : (
            <button type="button" disabled className="btn mt-10 bg-whatsapp text-ink opacity-50">
              <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
              WhatsApp [pendiente]
            </button>
          )}
        </div>
        <div className="lg:col-span-7">
          <FormularioContacto />
        </div>
      </div>
    </section>
  );
}
