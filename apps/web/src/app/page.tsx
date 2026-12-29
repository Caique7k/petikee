import Image from "next/image";
import { BrandLogo } from "@/components/brand-logo";
import { PetikeeIcon, type PetikeeIconName } from "@/components/petikee-icon";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppLink } from "@/components/whatsapp-link";
import {
  getMapsEmbedUrl,
  getMapsSearchUrl,
  petikeeConfig,
} from "@/lib/petikee-config";

const benefits = [
  { label: "Petikee em Guaíra · SP", icon: "map-pin" },
  { label: "Desde dezembro de 2023", icon: "calendar" },
  { label: "Cuidado e atendimento próximo", icon: "heart" },
] as const;

const categoryIcons: PetikeeIconName[] = [
  "bowl-food",
  "cookie",
  "drop",
  "tag",
  "soccer-ball",
];

export default function Home() {
  const mapsUrl = getMapsSearchUrl();
  const mapsEmbedUrl = getMapsEmbedUrl();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero__inner page-shell">
            <div className="hero__copy">
              <p className="eyebrow">
                <span className="eyebrow__dot" /> {petikeeConfig.slogan}
              </p>
              <h1>
                Quem ama, cuida <em>com carinho.</em>
              </h1>
              <p className="hero__description">
                Conheça as categorias da Petikee e encontre um jeitinho especial
                de cuidar de quem faz parte da família.
              </p>
              <div className="hero__actions">
                <WhatsAppLink className="button" kind="products">
                  <span>Consultar pelo WhatsApp</span>{" "}
                  <PetikeeIcon
                    aria-hidden="true"
                    name="arrow-up-right"
                    size={20}
                    weight="bold"
                  />
                </WhatsAppLink>
                <a className="text-link" href="#produtos">
                  Explorar categorias{" "}
                  <PetikeeIcon
                    aria-hidden="true"
                    name="arrow-down"
                    size={18}
                    weight="bold"
                  />
                </a>
              </div>
              <p className="hero__location">
                <PetikeeIcon
                  aria-hidden="true"
                  name="map-pin"
                  size={20}
                  weight="fill"
                />{" "}
                Guaíra, São Paulo
              </p>
            </div>
            <div className="hero__visual">
              <div className="hero__image-frame">
                <Image
                  alt="Ilustração gerada de um cão e um gato lado a lado, com os rostos centralizados no quadro"
                  className="hero__image"
                  fill
                  priority
                  sizes="(max-width: 760px) 86vw, 440px"
                  src="/images/petikee/generated/hero-pets.webp"
                />
              </div>
            </div>
          </div>
          <div className="hero__demo page-shell">
            Prévia demonstrativa desenvolvida pela <strong>CA TECH</strong>
          </div>
        </section>

        <section
          aria-label="Como a Petikee pode ajudar"
          className="value-strip"
        >
          <div className="value-strip__inner page-shell">
            {benefits.map((benefit, index) => (
              <div className="value-item" key={benefit.label}>
                <span aria-hidden="true" className="value-item__index">
                  0{index + 1}
                </span>
                <PetikeeIcon
                  aria-hidden="true"
                  className="value-item__icon"
                  name={benefit.icon}
                  size={27}
                  weight="duotone"
                />
                <span>{benefit.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="categories section-wrap" id="produtos">
          <div className="page-shell">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__dot" /> Um cuidado de cada vez
                </p>
                <h2>
                  Pequenos cuidados.
                  <br />
                  <em>Grandes momentos.</em>
                </h2>
              </div>
              <p className="section-heading__aside">
                Alimentação, petiscos e mais para fazer parte dos dias felizes
                com seu pet. Toque em uma categoria e fale com a loja.
              </p>
            </div>
            <div className="category-grid">
              {petikeeConfig.categories.map((category, index) => {
                const icon = categoryIcons[index];

                return (
                  <WhatsAppLink
                    className="category-card"
                    kind="products"
                    key={category.name}
                  >
                    <span
                      className={`category-card__icon category-card__icon--${index + 1}`}
                    >
                      <PetikeeIcon
                        aria-hidden="true"
                        name={icon}
                        size={37}
                        weight="duotone"
                      />
                    </span>
                    <span className="category-card__copy">
                      <span className="category-card__title">
                        {category.name}
                      </span>
                      <span className="category-card__detail">
                        {category.note}
                      </span>
                    </span>
                    <PetikeeIcon
                      aria-hidden="true"
                      className="category-card__arrow"
                      name="arrow-up-right"
                      size={21}
                      weight="regular"
                    />
                  </WhatsAppLink>
                );
              })}
            </div>
          </div>
        </section>

        <section className="care-section section-wrap" id="sobre">
          <div className="care-section__inner page-shell">
            <div className="care-section__visual">
              <Image
                alt="Ilustração gerada de uma pessoa fazendo carinho em um cão"
                className="care-section__image"
                fill
                sizes="(max-width: 760px) 92vw, (max-width: 1100px) 45vw, 520px"
                src="/images/petikee/generated/pet-care-closeup.webp"
              />
            </div>
            <div className="care-section__copy">
              <p className="eyebrow">
                <span className="eyebrow__dot" /> Sobre a Petikee
              </p>
              <h2>
                Um sonho que virou <em>história.</em>
              </h2>
              <p>
                A Petikee abriu as portas em 9 de dezembro de 2023, com o desejo
                de oferecer qualidade e um atendimento diferente para o público
                de Guaíra.
              </p>
              <p className="care-section__source">
                <PetikeeIcon aria-hidden="true" name="calendar" size={17} />{" "}
                Relato publicado pela Petikee em 15 de outubro de 2024.
              </p>
              <WhatsAppLink className="text-link text-link--purple">
                Fale com a equipe <span aria-hidden="true">↗</span>
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="consult-title"
          className="consult section-wrap"
        >
          <div className="consult__inner page-shell">
            <div className="consult__visual">
              <Image
                alt="Ilustração gerada de acessórios e itens genéricos para animais, sem marcas identificáveis"
                className="consult__image"
                fill
                sizes="(max-width: 760px) 92vw, 450px"
                src="/images/petikee/generated/pet-products-still-life.webp"
              />
            </div>
            <div className="consult__copy">
              <p className="eyebrow">
                <span className="eyebrow__dot" /> Atendimento e informações
              </p>
              <h2 id="consult-title">
                Uma dúvida? <em>Fale com a loja.</em>
              </h2>
              <p>
                Conte à equipe o que está procurando e confirme diretamente com
                a Petikee as informações sobre cada categoria.
              </p>
              <ol className="consult-steps">
                <li>
                  <span>01</span> Escolha o que quer encontrar
                </li>
                <li>
                  <span>02</span> Chame a Petikee no WhatsApp
                </li>
                <li>
                  <span>03</span> Converse com a equipe
                </li>
              </ol>
              <WhatsAppLink className="button" kind="products">
                Consultar opções{" "}
                <PetikeeIcon
                  aria-hidden="true"
                  name="arrow-up-right"
                  size={20}
                  weight="bold"
                />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contato">
          <div className="contact__inner page-shell">
            <div className="contact__intro">
              <p className="eyebrow">
                <span className="eyebrow__dot" /> Contato
              </p>
              <h2>
                Vamos conversar
                <br />
                <em>sobre o seu pet?</em>
              </h2>
              <p>
                Fale com a equipe, acompanhe a loja e encontre a Petikee em
                Guaíra.
              </p>
              <WhatsAppLink className="button">
                <span>Chamar no WhatsApp</span>{" "}
                <PetikeeIcon
                  aria-hidden="true"
                  name="arrow-up-right"
                  size={20}
                  weight="bold"
                />
              </WhatsAppLink>
            </div>
            <div className="contact-card">
              <div className="contact-card__item">
                <span className="contact-card__label">WhatsApp</span>
                {petikeeConfig.whatsapp.confirmed ? (
                  <WhatsAppLink className="contact-card__value">
                    <span className="contact-card__brand-icon contact-card__brand-icon--whatsapp">
                      <PetikeeIcon
                        aria-hidden="true"
                        name="whatsapp"
                        size={22}
                        weight="fill"
                      />
                    </span>
                    {petikeeConfig.whatsapp.display}{" "}
                    <PetikeeIcon
                      aria-hidden="true"
                      name="arrow-up-right"
                      size={16}
                    />
                  </WhatsAppLink>
                ) : null}
              </div>
              <div className="contact-card__item">
                <span className="contact-card__label">Instagram</span>
                {petikeeConfig.instagram.confirmed ? (
                  <a
                    className="contact-card__value"
                    href={petikeeConfig.instagram.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span className="contact-card__brand-icon contact-card__brand-icon--instagram">
                      <PetikeeIcon
                        aria-hidden="true"
                        name="instagram"
                        size={22}
                        weight="fill"
                      />
                    </span>
                    {petikeeConfig.instagram.handle}{" "}
                    <PetikeeIcon
                      aria-hidden="true"
                      name="arrow-up-right"
                      size={16}
                    />
                  </a>
                ) : null}
              </div>
              <div className="contact-card__item">
                <span className="contact-card__label">Localização</span>
                {petikeeConfig.address.confirmed ? (
                  <>
                    <p className="contact-card__address">
                      {petikeeConfig.address.full}
                    </p>
                    {mapsUrl && (
                      <a
                        className="contact-card__map"
                        href={mapsUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <PetikeeIcon
                          aria-hidden="true"
                          name="map-pin"
                          size={17}
                          weight="fill"
                        />{" "}
                        Como chegar{" "}
                        <PetikeeIcon
                          aria-hidden="true"
                          name="arrow-up-right"
                          size={15}
                        />
                      </a>
                    )}
                  </>
                ) : null}
              </div>
              {mapsEmbedUrl && (
                <div className="contact-map">
                  <iframe
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={mapsEmbedUrl}
                    title="Mapa da localização da Petikee Pet Shop em Guaíra"
                  />
                  {mapsUrl && (
                    <a
                      className="contact-card__map"
                      href={mapsUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <PetikeeIcon
                        aria-hidden="true"
                        name="map-pin"
                        size={17}
                        weight="fill"
                      />{" "}
                      Abrir no Google Maps{" "}
                      <PetikeeIcon
                        aria-hidden="true"
                        name="arrow-up-right"
                        size={15}
                      />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="site-footer__inner page-shell">
          <BrandLogo className="brand-logo--footer" />
          <nav aria-label="Navegação do rodapé" className="site-footer__nav">
            <a href="#inicio">Início</a>
            <a href="#produtos">Categorias</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="site-footer__socials">
            <WhatsAppLink className="site-footer__social-link">
              <PetikeeIcon
                aria-hidden="true"
                name="whatsapp"
                size={20}
                weight="fill"
              />{" "}
              WhatsApp
            </WhatsAppLink>
            <a
              href={petikeeConfig.instagram.url}
              rel="noreferrer"
              target="_blank"
            >
              <PetikeeIcon
                aria-hidden="true"
                name="instagram"
                size={20}
                weight="duotone"
              />{" "}
              Instagram
            </a>
          </div>
          <div className="site-footer__bottom">
            <span>{petikeeConfig.name}</span>
            <span>
              Prévia demonstrativa desenvolvida pela <strong>CA TECH</strong>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
