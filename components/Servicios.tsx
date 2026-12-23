import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faDesktop, faWindowMaximize } from "@fortawesome/free-solid-svg-icons";
import { AppPhone, CodeWindow } from "@/components/Mockups";

const web = [
  { icon: faCartShopping, title: "E-commerce y plataformas B2B", text: "Sistemas transaccionales seguros y escalables." },
  { icon: faDesktop, title: "SaaS y dashboards", text: "Paneles de administración con analíticas en tiempo real." },
  { icon: faWindowMaximize, title: "Landing pages corporativas", text: "Diseño enfocado en la conversión y la estética." },
];

const mobile = [
  { title: "Apps nativas y multiplataforma", text: "React Native y Flutter." },
  { title: "Integración de hardware", text: "GPS, cámara, biometría y notificaciones push." },
  { title: "Publicación en tiendas", text: "App Store y Google Play." },
];

export default function Servicios() {
  return (
    <section id="servicios" className="panel">
      <div className="wrap">
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <h2 className="heading">Nuestros Servicios</h2>
          <p className="mt-3 text-lg leading-relaxed text-balance text-muted">
            Soluciones digitales de principio a fin: productos robustos, escalables y visualmente impresionantes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-3xl border-brand md:max-lg:flex-row-reverse xl:flex-row-reverse">
            <div className="flex h-[190px] shrink-0 justify-center overflow-hidden bg-[radial-gradient(circle_at_70%_40%,rgb(34_228_245/0.22),transparent_70%)] px-6 pt-6 md:max-lg:h-auto md:max-lg:w-[280px] md:max-lg:items-center md:max-lg:justify-start md:max-lg:bg-none md:max-lg:p-0 xl:h-auto xl:w-[210px] xl:items-center xl:justify-start xl:bg-none xl:p-0">
              <CodeWindow className="h-max w-full max-w-[440px] md:max-lg:w-[300px] md:max-lg:shrink-0 xl:w-[300px] xl:shrink-0" />
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <h3 className="text-2xl font-bold tracking-tight">Desarrollo Web a Medida</h3>
              <p className="mt-2 leading-normal text-muted">
                Desde landing pages ultrarrápidas hasta aplicaciones web complejas, con React y Next.js.
              </p>
              <ul className="mt-4 mb-5 grid gap-3">
                {web.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/7 text-cyan">
                      <FontAwesomeIcon icon={item.icon} />
                    </span>
                    <span className="leading-normal text-muted">
                      <strong className="block text-white">{item.title}</strong>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <a href="#contacto" className="btn mt-auto min-h-12 self-start border-brand py-2">
                Cotizar Proyecto Web
              </a>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#0d6775,#3d2a86_55%,#24164f)] md:max-lg:flex-row-reverse xl:flex-row-reverse">
            <div className="flex h-[190px] shrink-0 justify-center overflow-hidden pt-6 md:max-lg:h-auto md:max-lg:w-[280px] md:max-lg:items-center md:max-lg:pt-0 xl:h-auto xl:w-[236px] xl:items-center xl:pt-0">
              <AppPhone className="h-max shrink-0 rotate-8 md:max-lg:scale-90 xl:scale-90" />
            </div>
            <div className="relative flex flex-1 flex-col p-6 max-md:bg-[#1c1240] lg:max-xl:bg-[#1c1240] md:p-8 xl:pr-2">
              <h3 className="text-2xl font-bold tracking-tight">Desarrollo de Apps Móviles</h3>
              <p className="mt-2 leading-normal text-[#dfe2f3]">Tu negocio en el bolsillo de tus clientes, en iOS y Android.</p>
              <ul className="mt-4 mb-5 grid gap-3">
                {mobile.map((item) => (
                  <li key={item.title} className="leading-normal text-[#dfe2f3]">
                    <strong className="block text-white">{item.title}</strong>
                    {item.text}
                  </li>
                ))}
              </ul>
              <a href="#contacto" className="btn mt-auto min-h-12 self-start bg-white py-2 text-ink">
                Cotizar Proyecto Móvil
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
