"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Compass,
  Briefcase,
  Megaphone,
  Layers,
  Users,
  Lightbulb,
  Handshake,
  FolderKanban,
  Send,
} from "lucide-react";

import "./news.css";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/about" },
  { name: "Nos services", href: "/services" },
  { name: "Nos réalisations", href: "/projects" },
  { name: "Actualités", href: "/news" },
];

export type NewsCategoryKey =
  | "all"
  | "annonces"
  | "services"
  | "evenements"
  | "conseils"
  | "opportunites"
  | "projets";

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategoryKey, "all">;
  categoryLabel: string;
  title: string;
  date: string;
  excerpt: string;
  imageSrc?: string;
  imageAlt?: string;
  contactLabel?: string;
  contactHref?: string;
}

const contentCategories: {
  key: NewsCategoryKey;
  label: string;
  description: string;
  icon: typeof Megaphone;
}[] = [
  {
    key: "all",
    label: "Toutes les rubriques",
    description: "Vue d'ensemble des publications de WB MINING SERVICES SARL.",
    icon: Layers,
  },
  {
    key: "annonces",
    label: "Annonces et communications officielles",
    description: "Informations institutionnelles et communications officielles de l'entreprise.",
    icon: Megaphone,
  },
  {
    key: "services",
    label: "Nouveaux services et capacités",
    description: "Présentation de nouveaux services ou de nouvelles capacités d'intervention.",
    icon: Layers,
  },
  {
    key: "evenements",
    label: "Événements et rencontres sectorielles",
    description: "Participation à des événements, rencontres professionnelles ou activités sectorielles.",
    icon: Users,
  },
  {
    key: "conseils",
    label: "Conseils pratiques",
    description:
      "Maintenance, sécurité, logistique, approvisionnement ou qualité.",
    icon: Lightbulb,
  },
  {
    key: "opportunites",
    label: "Opportunités, candidatures et recrutements",
    description:
      "Opportunités de partenariat, appels à candidatures ou recrutements, lorsqu'ils sont ouverts.",
    icon: Handshake,
  },
  {
    key: "projets",
    label: "Projets et initiatives",
    description: "Actualités concernant les projets et initiatives de l'entreprise.",
    icon: FolderKanban,
  },
];

/**
 * Renseigner uniquement des actualités réelles et vérifiées.
 * N'inclure des recrutements ou appels à candidatures que lorsqu'ils sont ouverts.
 */
const newsItems: NewsItem[] = [
  {
    id: "conseil-maintenance-securite",
    category: "conseils",
    categoryLabel: "Conseils pratiques",
    title:
      "Prévenir les arrêts imprévus : associer inspection préventive, sécurité et contrôle qualité",
    date: "01 Décembre 2026",
    excerpt:
      "Une planification rigoureuse de l'entretien, du contrôle technique et du respect des consignes de sécurité limite les interruptions d'activité et sécurise la continuité des opérations sur site.",
    imageSrc: "/images/constru indi.jpeg",
    imageAlt: "Inspection et maintenance d'installations industrielles",
    contactLabel: "Échanger sur vos besoins de maintenance",
    contactHref: "/contact?type=devis&service=MAINTENANCE%20INDUSTRIELLE",
  },
  {
    id: "conseil-approvisionnement-logistique",
    category: "conseils",
    categoryLabel: "Conseils pratiques",
    title:
      "Fiabiliser l'approvisionnement et la logistique : conformité, traçabilité et coordination",
    date: "01 Décembre 2026",
    excerpt:
      "La vérification des spécifications techniques, la clarté des délais et le suivi coordonné des livraisons réduisent les ruptures de matériels, d'EPI et de consommables opérationnels.",
    imageSrc: "/images/logistique.jpeg",
    imageAlt: "Coordination logistique et approvisionnement",
    contactLabel: "Demander un appui logistique ou approvisionnement",
    contactHref:
      "/contact?type=devis&service=TRANSPORT%20ET%20LOGISTIQUE",
  },
  {
    id: "communication-identite-multiservices",
    category: "annonces",
    categoryLabel: "Annonces et communications officielles",
    title:
      "WB MINING SERVICES SARL : clarification entre secteurs d'activité accompagnés et 12 domaines d'intervention",
    date: "01 Décembre 2026",
    excerpt:
      "Afin d'assurer une lecture claire de notre offre, nos secteurs d'activité désignent les catégories de clients accompagnés et nos 12 domaines d'intervention désignent les prestations concrètes exécutées.",
    contactLabel: "Contacter l'équipe WB MINING SERVICES SARL",
    contactHref: "/contact",
  },
];

const visitorJourneySteps = [
  {
    step: "VI-1",
    title: "Identifier son besoin ou son secteur",
    desc: "Le visiteur découvre l'identité de WB MINING SERVICES SARL, ses 7 catégories de clients accompagnés et ses 12 domaines d'intervention.",
    href: "/about",
    cta: "Voir À propos",
  },
  {
    step: "VI-2",
    title: "Explorer les prestations et capacités",
    desc: "Il consulte le détail des services (maintenance, fourniture, nettoyage/HSE, construction, logistique, recrutement, sécurité, blocs ciment, etc.) et les capacités d'intervention.",
    href: "/services",
    cta: "Voir Nos services",
  },
  {
    step: "VI-3",
    title: "Vérifier les preuves et l'approche",
    desc: "Il examine notre méthode d'intervention en 5 étapes, nos engagements opérationnels et les références publiables autorisées.",
    href: "/projects",
    cta: "Voir Nos réalisations",
  },
  {
    step: "VI-4",
    title: "Demander un devis ou entrer en contact",
    desc: "Il soumet sa demande de devis ou échange directement avec notre équipe pour cadrer son projet.",
    href: "/contact?type=devis",
    cta: "Demander un devis",
  },
];

const candidatePartnerJourneySteps = [
  {
    step: "CA-1",
    title: "Prendre connaissance de la culture et des PILIERS",
    desc: "Le candidat ou partenaire prend connaissance des valeurs PILIERS (Professionnalisme, Intégrité, Leadership, Innovation, Engagement, Respect des délais, Synergie) et de la rigueur attendue.",
    href: "/about#valeurs-piliers",
    cta: "Découvrir les PILIERS",
  },
  {
    step: "CA-2",
    title: "Vérifier les opportunités ouvertes",
    desc: "Il consulte la rubrique Actualités pour vérifier les opportunités de partenariat, appels à candidatures ou recrutements lorsqu'ils sont ouverts.",
    href: "#liste-actualites",
    cta: "Voir les actualités",
  },
  {
    step: "CA-3",
    title: "Identifier le domaine ou le profil concerné",
    desc: "Il identifie les métiers, prestations ou collaborations correspondant à son expertise (technique, minier, HSE, logistique, gestion, fourniture ou partenariat commercial).",
    href: "/services",
    cta: "Explorer les domaines",
  },
  {
    step: "CA-4",
    title: "Transmettre sa candidature ou proposition",
    desc: "Il contacte WB MINING SERVICES SARL via la page Contact en précisant l'objet de sa démarche (candidature, partenariat ou apport d'affaires).",
    href: "/contact",
    cta: "Nous contacter",
  },
];

export default function NewsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<NewsCategoryKey>("all");
  const [activeJourney, setActiveJourney] = useState<"VI" | "CA">("VI");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const filteredNews =
    activeCategory === "all"
      ? newsItems
      : newsItems.filter((item) => item.category === activeCategory);

  return (
    <div className="wb-page-shell">
      {/* =========================================================
          HEADER AVEC BOUTON MENU MOBILE
      ========================================================== */}
      <header className="wb-header">
        <div className="wb-header-inner">
          <Link
            href="/"
            className="wb-brand"
            aria-label="WB Mining Services SARL - Accueil"
            onClick={closeMenu}
          >
            <Image
              src="/logo/wb-mining-services.jpeg"
              alt="WB Mining Services SARL"
              width={185}
              height={62}
              priority
              className="wb-logo"
            />
          </Link>

          <nav className="wb-nav-desktop" aria-label="Navigation principale">
            {navLinks.map((item) => {
              const isActive = item.href === "/news";
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={isActive ? "wb-nav-link is-active" : "wb-nav-link"}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="wb-header-actions">
            <Link href="/contact?type=devis" className="wb-header-cta">
              Demander un devis
            </Link>

            <button
              type="button"
              className="wb-burger-btn"
              aria-label={
                menuOpen
                  ? "Fermer le menu de navigation"
                  : "Ouvrir le menu de navigation"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div
          id="mobile-nav-drawer"
          className={menuOpen ? "wb-mobile-drawer is-open" : "wb-mobile-drawer"}
        >
          <nav className="wb-mobile-nav" aria-label="Navigation mobile">
            {navLinks.map((item) => {
              const isActive = item.href === "/news";
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={isActive ? "wb-mobile-link is-active" : "wb-mobile-link"}
                  onClick={closeMenu}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="wb-mobile-cta-wrap">
              <Link
                href="/contact?type=devis"
                className="wb-mobile-cta"
                onClick={closeMenu}
              >
                Demander un devis
              </Link>
              <Link
                href="/contact"
                className="wb-mobile-secondary"
                onClick={closeMenu}
              >
                Parler à notre équipe
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* =========================================================
          CONTENU PRINCIPAL — ACTUALITÉS, PARCOURS VI & CA
      ========================================================== */}
      <main className="news-page">
        {/* Hero */}
        <section className="news-hero">
          <div className="news-hero-bg">
            <Image
              src="/images/industrie.jpg"
              alt="Actualités et dynamisme de WB MINING SERVICES SARL"
              fill
              priority
              sizes="100vw"
              className="news-hero-img"
            />
          </div>
          <div className="news-hero-overlay" />

          <div className="news-container news-hero-inner">
            <span className="news-kicker">
              <span className="news-line-gold" />
              ACTUALITÉS • WB MINING SERVICES SARL
            </span>
            <h1>
              Informations utiles, communications
              <strong>et dynamisme opérationnel.</strong>
            </h1>
            <p className="news-hero-lead">
              Faire vivre le site, démontrer le dynamisme de l'entreprise et
              partager des informations utiles à ses clients, partenaires et
              prospects, tout en guidant le parcours du visiteur (VI) et du
              candidat / partenaire (CA).
            </p>
            <div className="news-hero-btns">
              <a href="#liste-actualites" className="news-btn news-btn-gold">
                Consulter les publications <ArrowRight size={18} />
              </a>
              <a href="#parcours-vi-ca" className="news-btn news-btn-ghost">
                Parcours VI & CA
              </a>
            </div>
          </div>
        </section>

        {/* Contenus à publier (6 thématiques) */}
        <section id="contenus-a-publier" className="news-section">
          <div className="news-container">
            <div className="news-head">
              <span className="news-kicker dark">
                <span className="news-line-dark" />
                LIGNE ÉDITORIALE
              </span>
              <h2>Contenus publiés dans la rubrique Actualités</h2>
              <p>
                Sélectionnez une catégorie pour filtrer les publications
                disponibles. Les recrutements ou appels à candidatures ne sont
                affichés que lorsqu'ils sont ouverts.
              </p>
            </div>

            <div className="news-filter-bar" role="tablist" aria-label="Filtrer les actualités">
              {contentCategories.map((cat) => {
                const IconComp = cat.icon;
                const isSelected = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={
                      isSelected ? "news-filter-btn is-active" : "news-filter-btn"
                    }
                    onClick={() => setActiveCategory(cat.key)}
                  >
                    <IconComp size={15} />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="news-topics-grid">
              {contentCategories
                .filter((c) => c.key !== "all")
                .map((topic) => {
                  const IconComp = topic.icon;
                  return (
                    <div className="news-topic-card" key={topic.key}>
                      <span className="news-topic-icon">
                        <IconComp size={18} />
                      </span>
                      <h3>{topic.label}</h3>
                      <p>{topic.description}</p>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Liste des publications */}
        <section id="liste-actualites" className="news-section news-muted">
          <div className="news-container">
            <div className="news-head">
              <span className="news-kicker dark">
                <span className="news-line-dark" />
                PUBLICATIONS
              </span>
              <h2>Dernières actualités et notes utiles</h2>
            </div>

            {filteredNews.length === 0 ? (
              <div className="news-empty-box">
                <p>
                  Aucune publication ouverte n'est affichée dans cette catégorie
                  pour le moment.
                </p>
                <button
                  type="button"
                  className="news-btn news-btn-navy"
                  onClick={() => setActiveCategory("all")}
                >
                  Afficher toutes les publications
                </button>
              </div>
            ) : (
              <div className="news-articles-grid">
                {filteredNews.map((item) => (
                  <article className="news-card" key={item.id}>
                    {item.imageSrc && (
                      <div className="news-card-media">
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt || item.title}
                          className="news-card-img"
                        />
                      </div>
                    )}

                    <div className="news-card-body">
                      <div className="news-card-meta">
                        <span className="news-badge">{item.categoryLabel}</span>
                        <span className="news-date">
                          <Calendar size={14} />
                          {item.date}
                        </span>
                      </div>

                      <h3>{item.title}</h3>
                      <p className="news-excerpt">{item.excerpt}</p>

                      {item.contactHref && item.contactLabel && (
                        <div className="news-card-footer">
                          <Link href={item.contactHref} className="news-contact-link">
                            <Send size={14} />
                            <span>{item.contactLabel}</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* =========================================================
            PARCOURS DU VI ET PARCOURS DU CA
        ========================================================== */}
        <section id="parcours-vi-ca" className="news-section news-navy">
          <div className="news-container">
            <div className="news-head light">
              <span className="news-kicker">
                <span className="news-line-gold" />
                ORIENTATION & EXPÉRIENCE UTILISATEUR
              </span>
              <h2>Parcours du VI et parcours du CA</h2>
              <p>
                Deux parcours clairs pour accompagner le{" "}
                <strong>Visiteur (VI)</strong> à la recherche de solutions ou de
                devis, et le <strong>Candidat / Partenaire (CA)</strong> à la
                recherche d'opportunités, d'un recrutement ouvert ou d'une
                collaboration.
              </p>
            </div>

            <div className="journey-switcher" role="group" aria-label="Choisir un parcours">
              <button
                type="button"
                className={
                  activeJourney === "VI" ? "journey-tab is-active" : "journey-tab"
                }
                onClick={() => setActiveJourney("VI")}
              >
                <Compass size={17} />
                <span>Parcours du VI (Visiteur / Client / Prospect)</span>
              </button>
              <button
                type="button"
                className={
                  activeJourney === "CA" ? "journey-tab is-active" : "journey-tab"
                }
                onClick={() => setActiveJourney("CA")}
              >
                <Briefcase size={17} />
                <span>Parcours du CA (Candidat / Partenaire)</span>
              </button>
            </div>

            <div className="journey-panels-grid">
              {/* Colonne Parcours du VI */}
              <div
                className={
                  activeJourney === "VI"
                    ? "journey-column is-highlighted"
                    : "journey-column"
                }
              >
                <div className="journey-col-head">
                  <Compass size={20} />
                  <h3>Parcours du VI (Visiteur)</h3>
                </div>

                <div className="journey-steps">
                  {visitorJourneySteps.map((s) => (
                    <div className="journey-step-card" key={s.step}>
                      <span className="journey-step-code">{s.step}</span>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                      <Link href={s.href} className="journey-step-link">
                        {s.cta} <ArrowRight size={14} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Colonne Parcours du CA */}
              <div
                className={
                  activeJourney === "CA"
                    ? "journey-column is-highlighted"
                    : "journey-column"
                }
              >
                <div className="journey-col-head">
                  <Briefcase size={20} />
                  <h3>Parcours du CA (Candidat & Partenaire)</h3>
                </div>

                <div className="journey-steps">
                  {candidatePartnerJourneySteps.map((s) => (
                    <div className="journey-step-card" key={s.step}>
                      <span className="journey-step-code">{s.step}</span>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                      <Link href={s.href} className="journey-step-link">
                        {s.cta} <ArrowRight size={14} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FOOTER PROFESSIONNEL
      ========================================================== */}
      <footer className="wb-footer">
        <div className="news-container wb-footer-grid">
          <div className="wb-footer-brand">
            <Image
              src="/logo/wb-mining-services.jpeg"
              alt="WB Mining Services SARL"
              width={175}
              height={58}
              className="wb-footer-logo"
            />
            <p>
              Entreprise congolaise multiservices — WB MINING SERVICES SARL
              accompagne les entreprises minières, industrielles et
              commerciales, les institutions, les organisations, les
              entrepreneurs et les particuliers.
            </p>
          </div>

          <div className="wb-footer-col">
            <h3>Navigation</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="wb-footer-col">
            <h3>Parcours & rubriques</h3>
            <ul>
              <li>
                <a href="#contenus-a-publier">Contenus à publier</a>
              </li>
              <li>
                <a href="#liste-actualites">Publications récentes</a>
              </li>
              <li>
                <a href="#parcours-vi-ca">Parcours du VI et du CA</a>
              </li>
              <li>
                <Link href="/services">Nos 12 services</Link>
              </li>
            </ul>
          </div>

          <div className="wb-footer-col">
            <h3>Contact</h3>
            <ul className="wb-footer-contact">
              <li>
                <MapPin size={16} />
                <span>République Démocratique du Congo</span>
              </li>
              <li>
                <Phone size={16} />
                <span>Ligne directe & support terrain</span>
              </li>
              <li>
                <Mail size={16} />
                <span>contact@wbminingservices.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="wb-footer-bottom">
          <div className="news-container wb-footer-bottom-inner">
            <span>
              © {new Date().getFullYear()} WB MINING SERVICES SARL. Tous droits
              réservés.
            </span>
            <span>Qualité • Sécurité • Fiabilité • Excellence Opérationnelle</span>
          </div>
        </div>
      </footer>
    </div>
  );
}