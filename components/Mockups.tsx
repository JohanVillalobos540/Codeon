/** Interfaces ilustrativas dibujadas en código. Todas son decorativas. */

const c = {
  key: "text-[#c792ff]",
  tag: "text-[#5fe3f5]",
  str: "text-[#9be8a8]",
  dim: "text-[#8b95ab]",
};

export function CodeWindow({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden rounded-xl border border-white/15 bg-[#11131d] shadow-2xl shadow-black/60 ${className}`}>
      <div className="flex gap-1.5 border-b border-white/10 px-4 py-3">
        <i className="size-2.5 rounded-full bg-[#ff6b6b]" />
        <i className="size-2.5 rounded-full bg-[#ffd166]" />
        <i className="size-2.5 rounded-full bg-[#4ade80]" />
      </div>
      <pre className="p-4 font-mono text-[12px] leading-[1.75] text-white/90">
        <span className={c.key}>export default function</span> <span className={c.tag}>Proyecto</span>() {"{\n"}
        {"  "}<span className={c.key}>return</span> ({"\n"}
        {"    "}&lt;<span className={c.tag}>Plataforma</span>{"\n"}
        {"      "}idea=<span className={c.str}>&quot;la tuya&quot;</span>{"\n"}
        {"      "}escala=<span className={c.str}>&quot;sin límites&quot;</span>{"\n"}
        {"    "}/&gt;{"\n"}
        {"  "}){"\n}"}
      </pre>
    </div>
  );
}

function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`aspect-[9/19] w-[190px] rounded-[30px] border border-white/35 bg-black p-[6px] shadow-2xl shadow-black/70 ${className}`}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-[24px]">
        <i className="absolute top-2 left-1/2 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

export function AppPhone({ className }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="flex h-full flex-col gap-3 bg-[#f4f5fb] px-3 pt-8 pb-3 text-[#171a2b]">
        <div className="flex items-center justify-between text-[11px] font-bold">
          Hola de nuevo
          <i className="size-5 rounded-full bg-brand" />
        </div>
        <div className="rounded-xl bg-[#5b35c9] p-3 text-[11px] leading-snug font-bold text-white">
          Tu negocio,
          <br />
          en su bolsillo
          <i className="mt-2 block h-1.5 w-12 rounded-full bg-[#22e4f5]" />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {["#dff9fd", "#ebe0ff", "#dcf7e6", "#ffe9d6"].map((color) => (
            <i key={color} className="aspect-square rounded-lg" style={{ background: color }} />
          ))}
        </div>
        <div className="text-[10px] font-bold">Pedidos recientes</div>
        {["En camino", "Entregado"].map((label) => (
          <div key={label} className="flex items-center gap-2 rounded-lg bg-white p-2 text-[9px] font-semibold shadow-sm">
            <i className="size-6 rounded-md bg-[#e6e8f5]" />
            <span className="flex-1">
              {label}
              <i className="mt-1 block h-1 w-14 rounded-full bg-[#dfe2ee]" />
            </span>
          </div>
        ))}
        <div className="mt-auto flex justify-around rounded-full bg-white py-2 shadow-sm">
          <i className="size-3 rounded-full bg-[#5b35c9]" />
          <i className="size-3 rounded-full bg-[#d5d9e8]" />
          <i className="size-3 rounded-full bg-[#d5d9e8]" />
        </div>
      </div>
    </PhoneFrame>
  );
}

export function RoutePhone({ className }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="relative h-full bg-[#10131f]">
        <svg viewBox="0 0 180 380" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" fill="none">
          <g stroke="#252b40" strokeWidth="7">
            <path d="M-10 70 200 120M-10 170l210 40M-10 270l210-30M40-10 20 400M95-10l10 410M160-10l-20 410" />
          </g>
          <path d="M32 232 99 226 102 98 148 109" stroke="#22e4f5" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="32" cy="232" r="7" fill="#07070c" stroke="#22e4f5" strokeWidth="4" />
          <circle cx="100" cy="165" r="9" fill="#fff" />
          <circle cx="100" cy="165" r="5" fill="#5b35c9" />
          <circle cx="148" cy="109" r="7" fill="#a96bf2" stroke="#fff" strokeWidth="3" />
        </svg>
        <div className="absolute inset-x-2.5 top-8 rounded-lg bg-[#ffd166] px-2.5 py-2 text-[9px] leading-snug font-bold text-[#2a1e00]">
          Sin conexión. Tus cambios están guardados.
        </div>
        <div className="absolute inset-x-2.5 bottom-3 rounded-2xl bg-[#1b2032] p-3 text-[10px] text-white">
          <b className="text-[11px]">Siguiente entrega</b>
          <i className="mt-2 block h-1 w-24 rounded-full bg-white/25" />
          <i className="mt-1.5 block h-1 w-16 rounded-full bg-white/25" />
          <div className="mt-3 rounded-full bg-brand py-2 text-center font-bold text-ink">Marcar entregado</div>
        </div>
      </div>
    </PhoneFrame>
  );
}

export function Dashboard({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-[#11131d] text-[11px] shadow-2xl shadow-black/60 ${className}`}>
      <div className="hidden w-[22%] flex-col gap-3 border-r border-white/10 p-4 text-[#a3aec2] sm:flex">
        <b className="mb-2 text-[13px] text-white">FinScale</b>
        <span className="font-bold text-[#22e4f5]">Resumen</span>
        <span>Mercados</span>
        <span>Portafolio</span>
        <span>Reportes</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <b className="text-[13px]">Rendimiento</b>
          <span className="flex items-center gap-1.5 text-[#a3aec2]">
            <i className="size-2 rounded-full bg-[#4ade80]" /> En vivo
          </span>
        </div>
        <svg viewBox="0 0 400 150" preserveAspectRatio="none" className="min-h-0 w-full flex-1" fill="none">
          <defs>
            <linearGradient id="dash-f" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#22e4f5" stopOpacity=".35" />
              <stop offset="1" stopColor="#22e4f5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 30h400M0 70h400M0 110h400" stroke="#fff" strokeOpacity=".07" />
          <path d="M0 122 40 108 80 114 120 84 160 92 200 64 240 74 280 46 320 54 360 26 400 18V150H0Z" fill="url(#dash-f)" />
          <path d="M0 122 40 108 80 114 120 84 160 92 200 64 240 74 280 46 320 54 360 26 400 18" stroke="#22e4f5" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          <path d="M0 132 50 126 100 128 150 112 200 108 250 98 300 100 350 82 400 76" stroke="#a96bf2" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="grid grid-cols-3 gap-2">
          {["Acciones", "Fondos", "Bonos"].map((label, i) => (
            <div key={label} className="rounded-lg bg-white/5 p-2.5">
              {label}
              <i className="mt-2 block h-1.5 rounded-full bg-white/10">
                <i className="block h-full rounded-full bg-brand" style={{ width: `${[72, 54, 38][i]}%` }} />
              </i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
