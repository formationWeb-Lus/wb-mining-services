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
  Compass,
  Eye,
  Rocket,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Info,
  Layers,
} from "lucide-react";

import "./about.css";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/about" },
  { name: "Nos services", href: "/services" },
  { name: "Nos réalisations", href: "/projects" },
  { name: "Actualités", href: "/news" },
];

const piliers = [
  {
    letter: "P",
    label: "Professionnalisme",
    text: "Agir avec compétence, rigueur et sens des responsabilités.",
  },
  {
    letter: "I",
    label: "Intégrité",
    text: "Construire des relations fondées sur l'honnêteté, la transparence et l'éthique.",
  },
  {
    letter: "L",
    label: "Leadership",
    text: "Prendre des initiatives et rechercher des solutions utiles et efficaces.",
  },
  {
    letter: "I",
    label: "Innovation",
    text: "Encourager l'amélioration continue et l'adaptation aux besoins.",
  },
  {
    letter: "E",
    label: "Engagement",
    text: "Respecter nos engagements et viser la satisfaction du client.",
  },
  {
    letter: "R",
    label: "Respect des délais",
    text: "Planifier et agir avec discipline pour honorer les échéances convenues.",
  },
  {
    letter: "S",
    label: "Synergie",
    text: "Favoriser la collaboration et la complémentarité des compétences.",
  },
];

const interventionSteps = [
  {
    step: "01",
    title: "Écouter et comprendre",
    desc: "Recueillir les besoins, contraintes et objectifs du client.",
  },
  {
    step: "02",
    title: "Analyser et proposer",
    desc: "Évaluer la demande et définir une solution adaptée, réaliste et conforme aux exigences convenues.",
  },
  {
    step: "03",
    title: "Mobiliser les ressources",
    desc: "Identifier les compétences, équipements, fournisseurs et moyens nécessaires.",
  },
  {
    step: "04",
    title: "Exécuter avec rigueur",
    desc: "Organiser l'intervention en intégrant qualité, sécurité, coordination et respect des délais.",
  },
  {
    step: "05",
    title: "Contrôler et assurer le suivi",
    desc: "Vérifier la conformité des prestations et maintenir une communication claire avec le client.",
  },
];

const whyChooseItems = [
  {
    title: "Une offre multiservices",
    desc: "Plusieurs besoins peuvent être coordonnés auprès d'un interlocuteur unique.",
  },
  {
    title: "Des solutions adaptées",
    desc: "Une approche construite selon les réalités et priorités de chaque client.",
  },
  {
    title: "La réactivité",
    desc: "Une attention portée à la rapidité de réponse et à la coordination.",
  },
  {
    title: "La qualité et la sécurité",
    desc: "Des exigences intégrées à la préparation et au suivi des prestations.",
  },
  {
    title: "La transparence",
    desc: "Une communication claire sur les besoins, les modalités et le suivi des interventions.",
  },
  {
    title: "Le respect des engagements",
    desc: "Une organisation orientée vers la fiabilité et les délais convenus.",
  },
  {
    title: "La création de valeur",
    desc: "Une volonté de développer des relations durables et mutuellement bénéfiques.",
  },
];

const clientSectors = [
  "Entreprises minières",
  "Entreprises industrielles",
  "Entreprises commerciales et distributeurs",
  "Institutions publiques et privées",
  "Organisations et associations",
  "Entrepreneurs et investisseurs",
  "Particuliers",
];

export default function AboutPage() {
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
              const isActive = item.href === "/about";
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
              const isActive = item.href === "/about";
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
          CONTENU PRINCIPAL — À PROPOS DE NOUS
      ========================================================== */}
      <main className="wb-about-page">
        {/* Hero */}
        <section className="about-hero">
          <div className="about-hero-bg">
            <Image
              src="/images/industrie.jpg"
              alt="Activités industrielles et minières de WB MINING SERVICES SARL"
              fill
              priority
              sizes="100vw"
              className="about-hero-img"
            />
          </div>
          <div className="about-hero-overlay" />

          <div className="about-container about-hero-inner">
            <span className="about-kicker">
              <span className="about-line-gold" />
              À PROPOS DE NOUS • WB MINING SERVICES SARL
            </span>
            <h1>
              Une entreprise congolaise multiservices
              <strong>au service de solutions durables.</strong>
            </h1>
            <p className="about-hero-lead">
              Installer la confiance en présentant l'identité de l'entreprise, sa
              raison d'être, ses principes de travail et les avantages de son
              approche.
            </p>
            <div className="about-hero-btns">
              <Link href="/services" className="about-btn about-btn-gold">
                Découvrir nos services <ArrowRight size={18} />
              </Link>
              <Link href="/contact?type=devis" className="about-btn about-btn-ghost">
                Demander un devis
              </Link>
            </div>
          </div>
        </section>

        {/* Qui sommes-nous ? */}
        <section id="qui-sommes-nous" className="about-section">
          <div className="about-container about-split">
            <div className="about-media-card">
              <div className="about-media-box">
                <Image
                  src="/images/travail.png"
                  alt="Équipe WB MINING SERVICES SARL sur le terrain"
                  fill
                  sizes="(max-width: 900px) 100vw, 46vw"
                  className="about-cover"
                />
              </div>
              <div className="about-media-badge">
                <ShieldCheck size={22} />
                <div>
                  <strong>Qualité • Sécurité • Fiabilité</strong>
                  <span>Excellence opérationnelle & respect des délais</span>
                </div>
              </div>
            </div>

            <div className="about-copy">
              <span className="about-kicker dark">
                <span className="about-line-dark" />
                IDENTITÉ & MODÈLE D'ACTION
              </span>
              <h2>Qui sommes-nous ?</h2>
              <p>
                WB MINING SERVICES SARL est une entreprise congolaise
                multiservices qui accompagne les entreprises minières,
                industrielles et commerciales, les institutions, les
                organisations, les entrepreneurs et les particuliers dans leurs
                projets et leurs besoins opérationnels. Notre modèle repose sur la
                flexibilité, la réactivité, la compétence et le
                professionnalisme afin d'apporter des solutions adaptées,
                performantes et exécutées selon des exigences élevées de
                qualité, de sécurité et d'excellence opérationnelle. Nous
                plaçons le respect des engagements et des délais au cœur de notre
                fonctionnement, avec l'ambition de construire des relations de
                confiance et de contribuer à une création de valeur durable.
              </p>
            </div>
          </div>
        </section>

        {/* Notre mission / Notre vision / Notre ambition */}
        <section id="mission-vision-ambition" className="about-section about-muted">
          <div className="about-container">
            <div className="about-center-head">
              <span className="about-kicker dark">
                <span className="about-line-dark" />
                RAISON D'ÊTRE & PERSPECTIVES
              </span>
              <h2>Notre mission, notre vision et notre ambition</h2>
            </div>

            <div className="about-mva-grid">
              <article className="about-mva-card is-primary">
                <div className="about-mva-top">
                  <span className="about-mva-icon">
                    <Compass size={22} />
                  </span>
                  <span className="about-mva-num">01</span>
                </div>
                <h3>Notre mission</h3>
                <p>
                  Accompagner les entreprises minières, industrielles et
                  commerciales, les institutions, les organisations et les
                  particuliers à travers des solutions multiservices intégrées,
                  innovantes et performantes. Nous plaçons la sécurité, la
                  qualité, la fiabilité et l'excellence opérationnelle au cœur de
                  nos engagements. Nous mobilisons nos ressources et notre
                  savoir-faire pour répondre efficacement aux besoins de nos
                  clients, optimiser leurs performances, transformer leurs défis en
                  opportunités et contribuer durablement à leur développement.
                  Notre engagement est de bâtir des partenariats solides,
                  durables et mutuellement bénéfiques, créateurs de valeur.
                </p>
              </article>

              <div className="about-mva-col">
                <article className="about-mva-card">
                  <div className="about-mva-top">
                    <span className="about-mva-icon">
                      <Eye size={22} />
                    </span>
                    <span className="about-mva-num">02</span>
                  </div>
                  <h3>Notre vision</h3>
                  <p>
                    Devenir un partenaire stratégique de référence en République
                    Démocratique du Congo et à l'international, reconnu pour
                    l'excellence, la fiabilité et l'innovation de ses solutions
                    multiservices.
                  </p>
                </article>

                <article className="about-mva-card">
                  <div className="about-mva-top">
                    <span className="about-mva-icon">
                      <Rocket size={22} />
                    </span>
                    <span className="about-mva-num">03</span>
                  </div>
                  <h3>Notre ambition</h3>
                  <p>
                    Bâtir aujourd'hui un avenir plus grand en transformant les
                    besoins de nos clients et partenaires en solutions concrètes,
                    durables, performantes et créatrices de valeur.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Nos valeurs - les PILIERS */}
        <section id="valeurs-piliers" className="about-section about-navy">
          <div className="about-container">
            <div className="about-center-head light">
              <span className="about-kicker">
                <span className="about-line-gold" />
                FONDEMENTS & GOUVERNANCE
              </span>
              <h2>Nos valeurs - les PILIERS</h2>
            </div>

            <div className="piliers-grid">
              {piliers.map((pilier, index) => (
                <article className="pilier-card" key={`${pilier.letter}-${index}`}>
                  <div className="pilier-badge" aria-hidden="true">
                    {pilier.letter}
                  </div>
                  <h3>{pilier.label}</h3>
                  <p>{pilier.text}</p>
                </article>
              ))}
            </div>

            <div className="piliers-banner">
              <Sparkles size={22} className="piliers-banner-icon" />
              <p>
                Chez WB MINING SERVICES SARL, nos PILIERS ne sont pas de simples
                mots : ils constituent le référentiel qui guide notre
                gouvernance, nos opérations et nos relations avec les clients et
                partenaires. Ils fondent la confiance, la performance et la
                construction de partenariats durables.
              </p>
            </div>
          </div>
        </section>

        {/* Notre histoire */}
        <section id="notre-histoire" className="about-section">
          <div className="about-container about-history-grid">
            <aside className="about-history-aside">
              <span className="about-kicker dark">
                <span className="about-line-dark" />
                TRAJECTOIRE & CONVICTIONS
              </span>
              <h2>Notre histoire</h2>
              <p className="about-history-tagline">
                Une ambition congolaise au service de solutions durables.
              </p>

              <div className="about-history-photo">
                <Image
                  src="/images/engin.png"
                  alt="Équipements et opérations WB MINING SERVICES SARL"
                  fill
                  sizes="(max-width: 900px) 100vw, 38vw"
                  className="about-cover"
                />
              </div>

              <div className="about-history-quote">
                <BookOpen size={20} />
                <p>
                  Notre histoire commence avec une vision. Notre avenir se
                  construit par l'excellence.
                </p>
              </div>
            </aside>

            <div className="about-history-story">
              <p>
                WB MINING SERVICES SARL est née d'une ambition claire : bâtir une
                entreprise multiservices capable de transformer les besoins de ses
                clients en solutions concrètes, performantes et créatrices de
                valeur. Dans un environnement économique en constante évolution,
                marqué par des exigences croissantes de qualité, de réactivité, de
                fiabilité et de responsabilité, nous avons choisi de développer
                une organisation structurée, flexible et résolument orientée vers
                la performance.
              </p>
              <p>
                Notre démarche part d'une conviction : la réussite durable des
                organisations dépend aussi de la qualité des partenaires qui les
                accompagnent. Comprendre les réalités du terrain, analyser les
                besoins, mobiliser les ressources appropriées et proposer des
                réponses pertinentes constituent les fondements de notre approche.
                Chaque intervention doit être conduite avec rigueur, attention à la
                sécurité, exigence de qualité et orientation vers des résultats
                concrets.
              </p>
              <p>
                Dès ses fondations, WB MINING SERVICES SARL entend développer une
                culture d'entreprise fondée sur l'intégrité, le
                professionnalisme, l'excellence opérationnelle, la sécurité,
                l'innovation, la responsabilité et la fiabilité. Notre histoire
                est celle d'une construction progressive, nourrie par
                l'apprentissage, l'engagement, les collaborations et la
                recherche constante d'amélioration. Elle s'écrira au fil des
                projets accompagnés et de la valeur créée avec nos clients et
                partenaires.
              </p>
              <p className="about-history-closing">
                Notre histoire commence avec une vision. Notre avenir se construit
                par l'excellence.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            NOTRE APPROCHE ET NOTRE POSITIONNEMENT
        ========================================================== */}
        <section id="approche-positionnement" className="about-section about-muted">
          <div className="about-container">
            <div className="about-center-head">
              <span className="about-kicker dark">
                <span className="about-line-dark" />
                PRINCIPES DE TRAVAIL & AVANTAGES
              </span>
              <h2>NOTRE APPROCHE ET NOTRE POSITIONNEMENT</h2>
            </div>

            {/* Notre méthode d'intervention */}
            <div className="approach-block">
              <h3 className="approach-subheading">Notre méthode d'intervention</h3>
              <div className="method-grid">
                {interventionSteps.map((item) => (
                  <article className="method-card" key={item.step}>
                    <span className="method-step">{item.step}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Pourquoi choisir WB MINING SERVICES SARL ? */}
            <div className="approach-block">
              <h3 className="approach-subheading">
                Pourquoi choisir WB MINING SERVICES SARL ?
              </h3>
              <div className="why-grid">
                {whyChooseItems.map((item) => (
                  <div className="why-card" key={item.title}>
                    <CheckCircle2 size={20} className="why-icon" />
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notre positionnement + Secteurs d'activité accompagnés */}
            <div className="positioning-sectors-grid">
              <article className="positioning-box">
                <div className="positioning-head">
                  <Layers size={22} />
                  <h3>Notre positionnement</h3>
                </div>
                <p>
                  WB MINING SERVICES SARL se positionne comme un partenaire
                  multiservices de proximité, flexible et orienté vers la
                  performance, capable de coordonner des prestations
                  complémentaires pour répondre aux besoins opérationnels de
                  différents secteurs. L'entreprise ambitionne de bâtir sa
                  crédibilité par la qualité de ses interventions, la
                  transparence de ses pratiques, la mobilisation de compétences
                  adaptées et le respect constant de ses engagements.
                </p>
              </article>

              <article className="sectors-box">
                <div className="positioning-head">
                  <h3>Secteurs d'activité accompagnés</h3>
                </div>
                <ul className="sectors-client-list">
                  {clientSectors.map((sector) => (
                    <li key={sector}>{sector}</li>
                  ))}
                </ul>
              </article>
            </div>

            {/* Distinction visible obligatoire */}
            <div className="distinction-note" role="note">
              <Info size={22} className="distinction-icon" />
              <p>
                Les secteurs d'activité désignent les catégories de clients que WB
                accompagne. Les domaines d'intervention désignent les prestations
                concrètes proposées à ces clients. Cette distinction doit être
                visible sur le site afin d'éviter toute confusion.
              </p>
            </div>

            <div className="about-history-actions">
              <Link href="/services" className="about-btn about-btn-gold">
                Découvrir nos domaines d'intervention <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="about-btn about-btn-navy">
                Parler à notre équipe
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FOOTER PROFESSIONNEL
      ========================================================== */}
      <footer className="wb-footer">
        <div className="about-container wb-footer-grid">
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
            <h3>Sur cette page</h3>
            <ul>
              <li>
                <a href="#qui-sommes-nous">Qui sommes-nous ?</a>
              </li>
              <li>
                <a href="#mission-vision-ambition">Mission, Vision & Ambition</a>
              </li>
              <li>
                <a href="#valeurs-piliers">Nos valeurs - les PILIERS</a>
              </li>
              <li>
                <a href="#notre-histoire">Notre histoire</a>
              </li>
              <li>
                <a href="#approche-positionnement">Approche & Positionnement</a>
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
          <div className="about-container wb-footer-bottom-inner">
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