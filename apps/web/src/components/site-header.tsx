import { PetikeeIcon } from "@/components/petikee-icon";
import { BrandLogo } from "./brand-logo";
import { WhatsAppLink } from "./whatsapp-link";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Produtos", href: "#produtos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

function NavigationLinks() {
  return links.map((link) => (
    <a key={link.href} href={link.href}>
      {link.label}
    </a>
  ));
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner page-shell">
        <BrandLogo priority />
        <nav aria-label="Navegação principal" className="site-nav site-nav--desktop">
          <NavigationLinks />
        </nav>
        <WhatsAppLink className="button button--small site-header__cta">
          <PetikeeIcon aria-hidden="true" name="whatsapp" size={20} weight="fill" />
          Falar no WhatsApp
          <PetikeeIcon aria-hidden="true" name="arrow-up-right" size={16} weight="bold" />
        </WhatsAppLink>
        <details className="mobile-menu">
          <summary aria-controls="mobile-navigation" aria-label="Menu de navegação" className="menu-toggle">
            <span />
            <span />
          </summary>
          <nav aria-label="Navegação móvel" className="site-nav site-nav--mobile" id="mobile-navigation">
            <NavigationLinks />
            <WhatsAppLink className="button button--small site-nav__mobile-cta">
              <PetikeeIcon aria-hidden="true" name="whatsapp" size={20} weight="fill" />
              Falar no WhatsApp
              <PetikeeIcon aria-hidden="true" name="arrow-up-right" size={16} weight="bold" />
            </WhatsAppLink>
          </nav>
        </details>
      </div>
    </header>
  );
}
