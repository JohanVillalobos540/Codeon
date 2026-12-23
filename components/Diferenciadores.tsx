import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt, faGlobe, faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import GlassC from "@/components/GlassC";

const secondary = [
  {
    icon: faShieldHalved,
    color: "text-violet",
    title: "Seguridad Robusta",
    text: "Aplicamos las mejores prácticas desde el día uno para proteger tus datos y los de tus clientes.",
  },
  {
    icon: faGlobe,
    color: "text-cyan",
    title: "Escalabilidad Global",
    text: "Arquitecturas en la nube listas para crecer de cientos a millones de usuarios.",
  },
];

export default function Diferenciadores() {
  return (
    <section className="relative panel">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_40%,rgb(169_107_242/0.16),transparent_40%)]" />
      <div className="wrap">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="heading">
            ¿Por qué <span className="text-brand">elegirnos?</span>
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-balance text-muted">
            No solo escribimos código; construimos arquitecturas sólidas diseñadas para el crecimiento y la seguridad de tu empresa.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="relative min-h-[430px] md:max-lg:col-span-2 md:max-lg:min-h-[300px] overflow-hidden rounded-3xl border-brand p-7 md:p-8 lg:row-span-2">
            <FontAwesomeIcon icon={faBolt} className="text-3xl text-cyan" />
            <h3 className="mt-6 text-2xl font-bold tracking-tight md:text-[28px]">Velocidad y Rendimiento</h3>
            <p className="mt-3 max-w-[400px] leading-relaxed text-muted">
              Optimizamos cada línea de código y cada recurso para lograr cargas mínimas y una experiencia fluida.
            </p>
            <GlassC id="why" className="absolute -right-16 -bottom-20 w-[290px] sm:-right-20 sm:-bottom-28 sm:w-[400px] md:w-[440px]" />
          </article>
          {secondary.map((item) => (
            <article key={item.title} className="rounded-3xl border border-line bg-card p-7 md:p-8">
              <FontAwesomeIcon icon={item.icon} className={`text-3xl ${item.color}`} />
              <h3 className="mt-6 text-xl font-bold tracking-tight md:text-2xl">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
