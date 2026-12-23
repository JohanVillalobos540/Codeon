import GlassC from "@/components/GlassC";
import { AppPhone, CodeWindow } from "@/components/Mockups";

const chips = [
  { label: "UI/UX", pos: "top-[4%] right-[30%]" },
  { label: "API", pos: "top-[15%] right-[9%] max-[350px]:hidden" },
  { label: "Cloud", pos: "bottom-[2%] right-[36%] max-[350px]:hidden lg:max-xl:right-[40%]" },
  { label: "Escalable", pos: "bottom-[27%] left-0" },
  { label: "DevOps", pos: "bottom-[8%] left-[12%]" },
];

const technologies = ["React", "Next.js", "Node.js", "Desarrollo Web", "Apps Móviles"];

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-x-clip">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_40%,rgb(109_80_230/0.24),transparent_42%)]" />
      <div className="wrap grid items-center gap-10 pt-14 pb-16 lg:min-h-[clamp(540px,100svh-215px,760px)] lg:grid-cols-2 lg:gap-6 lg:py-6">
        <div>
          <h1 className="text-[clamp(2.5rem,1.2rem+4.6vw,4.5rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
            Desarrollo de Software <span className="whitespace-nowrap">Sin <span className="text-brand">Límites</span></span>
          </h1>
          <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-pretty text-muted">
            Transformamos ideas audaces en plataformas digitales escalables y aplicaciones móviles de alto rendimiento.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#contacto" className="btn bg-brand text-ink shadow-[0_0_32px_rgb(34_228_245/0.25)]">
              Iniciar mi Proyecto
            </a>
            <a href="#portafolio" className="btn border-brand">
              Ver Casos de Éxito
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto aspect-[1.08] w-full max-w-[570px]">
          <CodeWindow className="absolute top-0 left-0 w-[290px] origin-top-left -rotate-8 max-sm:scale-[.62] max-[350px]:scale-[.5] sm:top-[4%]" />
          <GlassC id="hero" orbits className="absolute inset-0 size-full -translate-x-[5%] animate-float" />
          <AppPhone className="absolute right-[9%] bottom-0 xl:right-[4%] origin-bottom-right rotate-12 max-sm:scale-[.5] max-[350px]:scale-[.4] sm:scale-[.78] lg:max-xl:scale-[.68]" />
          {chips.map((chip) => (
            <span
              key={chip.label}
              className={`absolute rounded-full border border-white/20 bg-[#1a1c29]/90 px-3 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 sm:text-sm ${chip.pos}`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      <div className="relative py-10">
        <div className="group -mx-8 -rotate-3 overflow-hidden bg-brand py-4 text-ink md:py-5">
          <p className="sr-only">Tecnologías y servicios: {technologies.join(", ")}.</p>
          <div aria-hidden="true" className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {Array.from({ length: 8 }, (_, i) =>
              technologies.map((tech) => (
                <span key={`${i}-${tech}`} className="flex items-center text-lg font-bold whitespace-nowrap md:text-xl">
                  {tech}
                  <i className="mx-6 size-1.5 rounded-full bg-ink" />
                </span>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
