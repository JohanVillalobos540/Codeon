"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import Logo from "@/components/Logo";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="wrap flex h-[72px] items-center justify-between">
          <a href="#inicio" aria-label="Codeon, ir al inicio" className="py-1.5">
            <Logo />
          </a>
          <nav aria-label="Principal" className="hidden gap-2 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="px-3 py-3 text-[15px] font-medium text-muted transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contacto" className="btn hidden min-h-11 bg-brand px-6 py-2 text-[15px] text-ink lg:inline-flex">
            Iniciar Proyecto
          </a>
          <button
            type="button"
            aria-label="Abrir menú"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="-mr-2 grid size-11 place-items-center text-xl lg:hidden"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menú"
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-canvas bg-[radial-gradient(circle_at_100%_100%,rgb(169_107_242/0.28),transparent_60%)] text-white"
      >
        <div className="flex min-h-full flex-col px-5 pb-8">
          <div className="flex h-[72px] shrink-0 items-center justify-between">
            <Logo />
            <button type="button" aria-label="Cerrar menú" onClick={close} className="-mr-2 grid size-11 place-items-center text-2xl">
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
          <nav aria-label="Menú móvil" className="flex flex-1 flex-col justify-center gap-2 py-6 short:grid short:grid-cols-2 short:content-center short:gap-x-8 short:py-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={close} className="py-2.5 text-3xl font-extrabold tracking-tight short:text-2xl">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contacto" onClick={close} className="btn bg-brand text-ink">
            Iniciar Proyecto
          </a>
        </div>
      </dialog>
    </>
  );
}
