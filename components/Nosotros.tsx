import { Code2, Compass, Layers, Rocket, type LucideIcon } from "lucide-react";

type Step = {
  title: string;
  text: string;
  icon: LucideIcon;
  color: string;
  /** Desfase vertical en escritorio. */
  offset: string;
  /** Curva que llega desde la tarjeta anterior: alturas relativas a esta tarjeta. */
  link?: { from: number; to: number; fromColor: string };
};

const steps: Step[] = [
  {
    title: "Descubrimiento",
    text: "Entendemos tu negocio y a tus usuarios, y definimos objetivos claros antes de escribir código.",
    icon: Compass,
    color: "#00F2FE",
    offset: "lg:mt-16",
  },
  {
    title: "Diseño y Prototipado",
    text: "Creamos prototipos navegables para validar la idea rápidamente.",
    icon: Layers,
    color: "#38BDF8",
    offset: "lg:mt-0",
    link: { from: 158, to: 104, fromColor: "#00F2FE" },
  },
  {
    title: "Desarrollo Ágil",
    text: "Trabajamos en sprints cortos para que veas el progreso real de tu producto.",
    icon: Code2,
    color: "#818CF8",
    offset: "lg:mt-6",
    link: { from: 42, to: 100, fromColor: "#38BDF8" },
  },
  {
    title: "Despliegue y QA",
    text: "Hacemos pruebas rigurosas, optimizamos y lanzamos en infraestructura segura.",
    icon: Rocket,
    color: "#9B51E0",
    offset: "lg:mt-0",
    link: { from: 118, to: 76, fromColor: "#818CF8" },
  },
];

/** Banda hexagonal abierta a la derecha, como la "C" del logo. */
function band(outer: number, inner: number) {
  const side = (r: number) =>
    [[0.8, -0.538], [0, -1], [-0.866, -0.5], [-0.866, 0.5], [0, 1], [0.8, 0.538]].map(([x, y]) => `${(x * r).toFixed(1)} ${(y * r).toFixed(1)}`);
  return `M${[...side(outer), ...side(inner).reverse()].join("L")}Z`;
}

function LayeredC({ className }: { className: string }) {
  return (
    <svg viewBox="-125 -140 250 280" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="team-c-stroke" x1="-110" y1="-130" x2="110" y2="130" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8DF6FF" />
          <stop offset="1" stopColor="#B57BF0" />
        </linearGradient>
        <linearGradient id="team-c-fill" x1="-110" y1="-130" x2="80" y2="130" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00F2FE" stopOpacity=".2" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#9B51E0" stopOpacity=".28" />
        </linearGradient>
      </defs>
      <g fill="url(#team-c-fill)" stroke="url(#team-c-stroke)" strokeLinejoin="round">
        <path d={band(130, 102)} strokeWidth="1.5" strokeOpacity=".6" />
        <path d={band(125, 107)} strokeWidth=".7" strokeOpacity=".3" />
        <path d={band(96, 84)} strokeWidth="1.2" strokeOpacity=".5" />
        <path d={band(78, 56)} strokeWidth="1.4" strokeOpacity=".6" />
      </g>
    </svg>
  );
}

function Connector({ from, to, fromColor, color, id }: { from: number; to: number; fromColor: string; color: string; id: string }) {
  const top = Math.min(from, to) - 12;
  const [y1, y2] = [from - top, to - top];
  return (
    <svg
      aria-hidden="true"
      width="84"
      height={Math.abs(from - to) + 24}
      fill="none"
      className="pointer-events-none absolute -left-[72px] z-10 hidden lg:block"
      style={{ top }}
    >
      <defs>
        <linearGradient id={id} x1="4" y1="0" x2="72" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor={fromColor} stopOpacity="0" />
          <stop offset=".45" stopColor={fromColor} />
          <stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      <path d={`M4 ${y1}C44 ${y1} 36 ${y2} 72 ${y2}`} stroke={`url(#${id})`} strokeWidth="2" />
      <circle cx="72" cy={y2} r="11" fill={color} fillOpacity=".25" />
      <circle cx="72" cy={y2} r="5.5" fill={color} />
    </svg>
  );
}

function StepContent({ step, number }: { step: Step; number: number }) {
  const { icon: Icon, color } = step;
  return (
    <>
      <div className="mb-6 flex items-center justify-between lg:mb-5">
        <span
          className="rounded-full border px-3.5 py-1 text-[13px] font-bold"
          style={{ borderColor: `${color}99`, background: `${color}26`, boxShadow: `0 0 14px ${color}40` }}
        >
          {String(number).padStart(2, "0")}
        </span>
        <Icon aria-hidden="true" className="size-6" style={{ color }} />
      </div>
      <h4 className="text-lg font-bold tracking-tight">{step.title}</h4>
      <p className="mt-2 text-[15px] leading-normal text-slate-300">{step.text}</p>
    </>
  );
}

export default function Nosotros() {
  return (
    <section id="nosotros" className="panel relative isolate overflow-clip">
      <div className="pointer-events-none absolute top-[8%] -left-40 -z-10 size-[420px] rounded-full bg-[#00F2FE]/15 blur-3xl" />
      <div className="pointer-events-none absolute top-[5%] -right-40 -z-10 size-[420px] rounded-full bg-[#9B51E0]/15 blur-3xl" />

      <div className="wrap">
        <div className="relative grid grid-cols-1 items-center gap-8 lg:min-h-[236px] lg:grid-cols-12">
          <LayeredC className="pointer-events-none absolute -top-7 -right-9 w-[130px] opacity-50 select-none md:-top-10 md:right-6 md:w-[200px] md:opacity-80 lg:top-1/2 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:opacity-100 xl:w-[244px]" />
          <h2 className="relative text-[clamp(2.125rem,1.4rem+3.2vw,2.5rem)] leading-[1.1] font-extrabold tracking-tight md:text-[52px] lg:col-span-5 lg:text-[44px] xl:text-[52px]">
            Más que código,{" "}
            <span className="block w-fit bg-gradient-to-r from-[#00F2FE] to-[#9B51E0] bg-clip-text pb-1 text-transparent">somos tu equipo</span>
          </h2>
          <div className="relative z-10 rounded-[20px] border border-white/[0.08] bg-[#0E0F17]/75 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-8 lg:col-span-6 lg:col-start-7">
            <p className="leading-[1.6] text-pretty text-slate-300">
              En Codeon, creemos que la tecnología no es el fin, sino el medio para transformar industrias. Somos un grupo de
              ingenieros, diseñadores y estrategas obsesionados con la excelencia técnica y el impacto de negocio.
            </p>
          </div>
        </div>

        <h3 className="mt-16 text-[28px] font-bold tracking-tight md:text-[32px] lg:mt-8">Nuestra Metodología</h3>
        <div className="mt-3 h-0.5 w-24 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#9B51E0]" />

        <div className="relative mt-10 lg:mt-7">
          <div className="absolute inset-y-6 left-10 w-0.5 bg-gradient-to-b from-[#00F2FE] to-[#9B51E0] md:hidden" />
          <ol className="relative grid grid-cols-1 items-start gap-5 md:grid-cols-2 md:items-stretch md:gap-6 lg:grid-cols-4 lg:items-start">
            {steps.map((step, i) => {
              const featured = i === steps.length - 1;
              return (
                <li key={step.title} className={`relative ${step.offset}`}>
                  {featured ? (
                    <div className="relative h-full rounded-[20px] bg-gradient-to-br from-[#00F2FE] to-[#9B51E0] p-px shadow-[0_0_30px_rgba(155,81,224,0.25),0_0_20px_rgba(0,242,254,0.18)] transition-transform duration-300 hover:-translate-y-1">
                      <div className="h-full rounded-[19px] bg-[#0E0F17]/95 p-6">
                        <StepContent step={step} number={i + 1} />
                      </div>
                      <div className="pointer-events-none absolute -top-px left-1/2 h-0.5 w-28 -translate-x-1/2 bg-gradient-to-r from-transparent via-white to-transparent" />
                      <div className="pointer-events-none absolute -top-1.5 left-1/2 h-3 w-28 -translate-x-1/2 rounded-full bg-[#7CC8FF]/50 blur-md" />
                    </div>
                  ) : (
                    <div className="h-full rounded-[20px] border border-white/[0.08] bg-[#0E0F17]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00F2FE]/40 max-md:bg-[#0E0F17]">
                      <StepContent step={step} number={i + 1} />
                    </div>
                  )}
                  {step.link && <Connector {...step.link} color={step.color} id={`step-link-${i}`} />}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
