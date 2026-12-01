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
  ShieldCheck,
  ClipboardCheck,
  Briefcase,
  Layers,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import "./projects.css";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/about" },
  { name: "Nos services", href: "/services" },
  { name: "Nos réalisations", href: "/projects" },
  { name: "Actualités", href: "/news" },
];

export interface ProjectReference {
  id: string;
  title: string;
  clientOrSector: string;
  locationAndPeriod: string;
  initialNeed: string;
  wbRoleAndServices: string;
  resultsAndBenefits: string;
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Renseigner uniquement des réalisations réellement exécutées et autorisées à la publication.
 * Tant que ce tableau est vide, la page présente « Nos capacités d'intervention »
 * et « Nos engagements opérationnels » sans inventer de clients, contrats ou chiffres.
 */
const publishedProjects: ProjectReference[] = [];

const interventionCapacities = [
  {
    title: "Coordination multiservices sur site",
    description:
      "Prise en charge de prestations complémentaires auprès d'un interlocuteur unique, adaptée aux contraintes opérationnelles et aux exigences de sécurité.",
    image: "/images/industrie.jpg",
  },
  {
    title: "Mobilisation d'équipements et fournitures",
    description:
      "Identification, approvisionnement et mise à disposition de matériels, EPI, pièces de rechange et matériaux conformes aux spécifications demandées.",
    image: "/images/travail.png",
  },
  {
    title: "Exécution technique et suivi rigoureux",
    description:
      "Planification des interventions, contrôle de conformité, respect des échéances convenues et communication transparente avec le client.",
    image: "/images/engin.png",
  },
];

const operationalCommitments = [
  "Présenter uniquement des projets réellement exécutés et autorisés à la diffusion.",
  "Respecter la confidentialité des clients et la règle d'autorisation préalable avant toute publication.",
  "Intégrer les exigences de qualité, de sécurité, d'hygiène et d'environnement (HSE) à chaque intervention.",
  "Maintenir une traçabilité claire des prestations, des livrables et des échanges avec nos partenaires.",
];

export default function ProjectsPage() {
  const [menuOpen, setMenuOpen] = useState(false);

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
  const hasPublishedProjects = publishedProjects.length > 0;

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
              const isActive = item.href === "/projects";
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
              const isActive = item.href === "/projects";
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
          CONTENU PRINCIPAL
      ========================================================== */}
      <main className="prj-page">
        {/* Hero */}
        <section className="prj-hero">
          <div className="prj-hero-bg">
            <Image
              src="/images/industrie.jpg"
              alt="Opérations et interventions WB MINING SERVICES SARL"
              fill
              priority
              sizes="100vw"
              className="prj-hero-img"
            />
          </div>
          <div className="prj-hero-overlay" />

          <div className="prj-container prj-hero-inner">
            <span className="prj-kicker">
              <span className="prj-line-gold" />
              WB MINING SERVICES SARL
            </span>
            <h1>
              {hasPublishedProjects
                ? "NOS RÉALISATIONS"
                : "NOS CAPACITÉS D'INTERVENTION"}
              <strong>
                {hasPublishedProjects
                  ? "Preuves concrètes de sérieux et de capacité d'exécution."
                  : "Nos engagements opérationnels au service de vos projets."}
              </strong>
            </h1>
            <p className="prj-hero-lead">
              {hasPublishedProjects
                ? "Projets exécutés, prestations réalisées et références autorisées à la communication par WB MINING SERVICES SARL."
                : "En l'absence de références clients autorisées à la publication sur cette page, WB MINING SERVICES SARL présente ici ses capacités d'intervention et ses engagements opérationnels vérifiables."}
            </p>
            <div className="prj-hero-btns">
              <Link href="/services" className="prj-btn prj-btn-gold">
                Découvrir nos 12 services <ArrowRight size={18} />
              </Link>
              <Link href="/contact?type=devis" className="prj-btn prj-btn-ghost">
                Demander un devis
              </Link>
            </div>
          </div>
        </section>

        {hasPublishedProjects ? (
          /* =========================================================
              MODE RÉALISATIONS PUBLIABLES AUTORISÉES
          ========================================================== */
          <section id="liste-realisations" className="prj-section">
            <div className="prj-container">
              <div className="prj-head">
                <span className="prj-kicker dark">
                  <span className="prj-line-dark" />
                  RÉFÉRENCES AUTORISÉES
                </span>
                <h2>Projets et prestations exécutés</h2>
                <p>
                  Chaque fiche détaille le cadre de l'intervention, le besoin
                  initial, le rôle de WB MINING SERVICES SARL et les bénéfices
                  constatés.
                </p>
              </div>

              <div className="prj-list">
                {publishedProjects.map((project) => (
                  <article className="prj-card" key={project.id}>
                    {project.imageSrc && (
                      <div className="prj-card-media">
                        <img
                          src={project.imageSrc}
                          alt={project.imageAlt || project.title}
                          className="prj-card-img"
                        />
                      </div>
                    )}

                    <div className="prj-card-content">
                      <h3>{project.title}</h3>

                      <dl className="prj-meta-list">
                        <div>
                          <dt>Client ou secteur concerné</dt>
                          <dd>{project.clientOrSector}</dd>
                        </div>
                        <div>
                          <dt>Lieu et période de réalisation</dt>
                          <dd>{project.locationAndPeriod}</dd>
                        </div>
                        <div>
                          <dt>Besoin initial ou objectif du client</dt>
                          <dd>{project.initialNeed}</dd>
                        </div>
                        <div>
                          <dt>
                            Prestations réalisées et rôle précis de WB MINING
                            SERVICES SARL
                          </dt>
                          <dd>{project.wbRoleAndServices}</dd>
                        </div>
                        <div>
                          <dt>
                            Résultats obtenus, éléments mesurables ou bénéfices
                            constatés
                          </dt>
                          <dd>{project.resultsAndBenefits}</dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : (
          /* =========================================================
              MODE CAPACITÉS D'INTERVENTION & ENGAGEMENTS OPÉRATIONNELS
          ========================================================== */
          <>
            <section id="capacites-intervention" className="prj-section">
              <div className="prj-container">
                <div className="prj-transparency-banner" role="status">
                  <AlertCircle size={22} className="prj-banner-icon" />
                  <div>
                    <strong>Politique de transparence et de confidentialité</strong>
                    <p>
                      Aucune référence client, contrat ou donnée chiffrée n'est
                      affiché tant qu'une réalisation n'a pas été exécutée et
                      expressément autorisée à la diffusion. Cette rubrique
                      présente donc <strong>Nos capacités d'intervention</strong>{" "}
                      et <strong>Nos engagements opérationnels</strong>.
                    </p>
                  </div>
                </div>

                <div className="prj-head">
                  <span className="prj-kicker dark">
                    <span className="prj-line-dark" />
                    MOYENS & ORGANISATION
                  </span>
                  <h2>Nos capacités d'intervention</h2>
                  <p>
                    Une organisation structurée pour accompagner les entreprises
                    minières, industrielles et commerciales, les institutions,
                    les organisations, les entrepreneurs et les particuliers.
                  </p>
                </div>

                <div className="prj-cap-grid">
                  {interventionCapacities.map((item, idx) => (
                    <article className="prj-cap-card" key={item.title}>
                      <div className="prj-cap-media">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="prj-cap-img"
                        />
                        <span className="prj-cap-num">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="prj-cap-body">
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section
              id="engagements-operationnels"
              className="prj-section prj-muted"
            >
              <div className="prj-container prj-commit-grid">
                <div>
                  <span className="prj-kicker dark">
                    <span className="prj-line-dark" />
                    EXIGENCE & RIGUEUR
                  </span>
                  <h2>Nos engagements opérationnels</h2>
                  <p className="prj-commit-lead">
                    Chaque demande fait l'objet d'une analyse rigoureuse des
                    besoins, d'une mobilisation adaptée des ressources et d'un
                    suivi attentif jusqu'à la livraison ou l'exécution de la
                    prestation.
                  </p>

                  <div className="prj-commit-actions">
                    <Link href="/about" className="prj-btn prj-btn-navy">
                      Découvrir notre approche
                    </Link>
                    <Link
                      href="/contact?type=devis"
                      className="prj-btn prj-btn-gold"
                    >
                      Soumettre un besoin <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>

                <div className="prj-commit-box">
                  <div className="prj-commit-header">
                    <ShieldCheck size={22} />
                    <h3>Principes appliqués sur le terrain</h3>
                  </div>

                  <ul className="prj-commit-list">
                    {operationalCommitments.map((commitment) => (
                      <li key={commitment}>
                        <CheckCircle2 size={18} />
                        <span>{commitment}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="prj-format-note">
                    <ClipboardCheck size={18} />
                    <span>
                      Chaque future référence publiable intégrera : intitulé,
                      client/secteur autorisé, lieu et période, besoin initial,
                      rôle précis de WB MINING SERVICES SARL, bénéfices
                      constatés et visuel autorisé.
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* =========================================================
          FOOTER PROFESSIONNEL
      ========================================================== */}
      <footer className="wb-footer">
        <div className="prj-container wb-footer-grid">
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
            <h3>Rubriques liées</h3>
            <ul>
              <li>
                <Link href="/about">À propos de nous</Link>
              </li>
              <li>
                <Link href="/services">Nos 12 domaines d'intervention</Link>
              </li>
              <li>
                <Link href="/contact?type=devis">Demander un devis</Link>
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
          <div className="prj-container wb-footer-bottom-inner">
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