import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faInstagram, faLinkedinIn, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import Logo from "@/components/Logo";
import { navLinks, site } from "@/lib/site";

const social = [
  { label: "X", icon: faXTwitter, href: site.social.x },
  { label: "LinkedIn", icon: faLinkedinIn, href: site.social.linkedin },
  { label: "GitHub", icon: faGithub, href: site.social.github },
  { label: "Instagram", icon: faInstagram, href: site.social.instagram },
].filter((item) => item.href);

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
        <div>
          <a href="#inicio" aria-label="Codeon, ir al inicio" className="inline-block py-1.5">
            <Logo />
          </a>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            Agencia de desarrollo de software especializada en soluciones digitales de alto impacto.
          </p>
        </div>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-7">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="py-3 text-muted transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        {social.length > 0 && (
          <div className="flex gap-3">
            {social.map((item) => (
              <a key={item.label} href={item.href} aria-label={item.label} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full border border-line hover:border-cyan">
                <FontAwesomeIcon icon={item.icon} />
              </a>
            ))}
          </div>
        )}
      </div>
      <p className="wrap mt-10 text-sm text-muted">© {new Date().getFullYear()} Codeon. Todos los derechos reservados.</p>
    </footer>
  );
}
