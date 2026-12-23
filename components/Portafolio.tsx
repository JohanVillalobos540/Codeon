import { Dashboard, RoutePhone } from "@/components/Mockups";

const cases = [
  {
    name: "FinScale",
    kind: "Plataforma de inversiones",
    tags: ["Fintech", "Web App"],
    steps: [
      ["El problema", "Un sistema heredado, lento y con caídas durante las horas pico del mercado."],
      ["La solución", "Una arquitectura serverless con Next.js y AWS, y WebSockets para mostrar datos financieros en tiempo real."],
      ["El objetivo", "Tiempos de carga cortos y un servicio estable cuando se conectan muchos usuarios a la vez."],
    ],
  },
  {
    name: "RouteTrack",
    kind: "App de entregas",
    tags: ["Logística", "App Móvil"],
    steps: [
      ["El problema", "Repartidores sin conexión en zonas remotas, que no podían actualizar el estado de sus pedidos."],
      ["La solución", "Una app en React Native que guarda todo en el teléfono y se sincroniza sola al recuperar la red."],
      ["El objetivo", "Que ninguna entrega se pierda y que el cliente siempre sepa dónde está su pedido."],
    ],
  },
];

export default function Portafolio() {
  return (
    <section id="portafolio" className="border-y border-line bg-[#0a0a12]">
      {cases.map((item, i) => (
        <div key={item.name} className={`panel ${i > 0 ? "max-lg:pt-0" : ""}`}>
          <div className="wrap">
            {i === 0 && (
              <div className="mb-8">
                <h2 className="heading">Casos de Éxito</h2>
                <p className="mt-3 text-lg leading-relaxed text-pretty text-muted">
                  Dos proyectos conceptuales que muestran cómo pasamos de un problema de negocio a un producto que lo resuelve.
                </p>
              </div>
            )}
            <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={i === 0 ? "lg:col-span-7" : "lg:order-2 lg:col-span-5"}>
                {i === 0 ? (
                  <Dashboard />
                ) : (
                  <div className="flex justify-center rounded-3xl bg-[linear-gradient(200deg,#3d2a86,#0c4753)] py-8">
                    <RoutePhone className="w-[210px]" />
                  </div>
                )}
              </div>
              <div className={i === 0 ? "lg:col-span-5" : "lg:col-span-7"}>
                <ul className="flex flex-wrap gap-2 text-sm font-semibold">
                  <li className="rounded-full bg-white px-3.5 py-1.5 text-ink">Proyecto conceptual</li>
                  {item.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-white/25 px-3.5 py-1.5">
                      {tag}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight">{item.name}</h3>
                <p className="mt-1 text-lg text-muted">{item.kind}</p>
                <dl className="mt-5 grid gap-3.5">
                  {item.steps.map(([title, text]) => (
                    <div key={title}>
                      <dt className="font-bold text-cyan">{title}</dt>
                      <dd className="mt-0.5 max-w-[560px] leading-normal text-muted">{text}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#contacto" className="btn mt-6 min-h-12 border-brand py-2">
                  Quiero un resultado similar
                </a>
              </div>
            </article>
          </div>
        </div>
      ))}
    </section>
  );
}
