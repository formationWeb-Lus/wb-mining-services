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
  Wrench,
  PackageCheck,
  Sparkles,
  HardHat,
  Truck,
  Users,
  ShieldAlert,
  Blocks,
  UtensilsCrossed,
  GraduationCap,
  Sprout,
  Handshake,
  Check,
  Eye,
} from "lucide-react";

import "./services.css";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/about" },
  { name: "Nos services", href: "/services" },
  { name: "Nos réalisations", href: "/projects" },
  { name: "Actualités", href: "/news" },
];

interface ServiceDetail {
  num: string;
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  extraNote?: string;
  image: string;
  icon: typeof Wrench;
  activities: string[];
}

const servicesList: ServiceDetail[] = [
  {
    num: "01",
    slug: "maintenance-industrielle",
    title: "MAINTENANCE INDUSTRIELLE",
    shortDesc:
      "Préservation et optimisation des équipements et installations industrielles pour réduire les arrêts techniques.",
    description:
      "WB MINING SERVICES SARL accompagne les entreprises dans la préservation et l'optimisation de leurs équipements et installations industrielles à travers des solutions de maintenance fiables, flexibles et performantes. Nous privilégions la qualité des interventions, la réactivité, la sécurité et le contrôle qualité afin de réduire les arrêts techniques, garantir la continuité des opérations et renforcer l'excellence opérationnelle.",
    image: "/images/constru indi.jpeg",
    icon: Wrench,
    activities: [
      "Maintenance préventive.",
      "Maintenance corrective.",
      "Maintenance prédictive.",
      "Entretien des équipements et installations industrielles.",
      "Réparation et remise en état des équipements.",
      "Diagnostic et inspection technique.",
      "Maintenance électrique et mécanique.",
      "Contrôle du fonctionnement et optimisation des équipements.",
    ],
  },
  {
    num: "02",
    slug: "fourniture-generale-approvisionnement",
    title: "FOURNITURE GÉNÉRALE ET APPROVISIONNEMENT",
    shortDesc:
      "Solutions d'approvisionnement en matériels, EPI, outillages, matériaux et pièces de rechange avec traçabilité.",
    description:
      "WB MINING SERVICES SARL accompagne les entreprises, institutions et organisations dans leurs besoins en fournitures, matériels et équipements divers à travers des solutions d'approvisionnement flexibles, fiables et adaptées à leurs exigences. Nous accordons une attention particulière à la qualité des produits, à leur conformité, à la traçabilité des commandes et au respect des délais de livraison.",
    image: "/images/travail.png",
    icon: PackageCheck,
    activities: [
      "Fourniture de matériels industriels et miniers.",
      "Fourniture d'équipements de protection individuelle (EPI).",
      "Fourniture de matériels et fournitures de bureau.",
      "Fourniture d'équipements et consommables divers.",
      "Fourniture d'outillages professionnels et industriels.",
      "Fourniture de matériaux de construction.",
      "Fourniture de produits d'entretien et de nettoyage.",
      "Fourniture de pièces de rechange.",
      "Fourniture d'équipements techniques divers.",
      "Recherche de fournisseurs et gestion des approvisionnements.",
    ],
  },
  {
    num: "03",
    slug: "nettoyage-et-gestion-des-dechets",
    title:
      "NETTOYAGE INDUSTRIEL, MINIER, COMMERCIAL, RÉSIDENTIEL ET GESTION DES DÉCHETS",
    shortDesc:
      "Nettoyage, assainissement et gestion des déchets dans le respect des exigences santé, sécurité et environnement (HSE).",
    description:
      "WB MINING SERVICES SARL propose des solutions professionnelles de nettoyage, d'assainissement et de gestion des déchets adaptées aux environnements industriels, miniers, commerciaux et résidentiels. Nos prestations privilégient la qualité, l'efficacité, la réactivité et le respect des exigences en matière de santé, de sécurité et d'environnement (HSE).",
    image: "/images/netoyage.jpeg",
    icon: Sparkles,
    activities: [
      "Nettoyage industriel et minier.",
      "Nettoyage des installations, bureaux, magasins et bâtiments.",
      "Nettoyage et entretien des espaces résidentiels.",
      "Nettoyage et entretien des camps et bases-vie.",
      "Assainissement et entretien des sites.",
      "Collecte, tri et valorisation des déchets.",
      "Transport et évacuation des déchets.",
      "Gestion des déchets industriels et ménagers.",
      "Gestion environnementale et accompagnement des bonnes pratiques environnementales.",
    ],
  },
  {
    num: "04",
    slug: "construction-et-genie-civil",
    title: "CONSTRUCTION ET GÉNIE CIVIL",
    shortDesc:
      "Réalisation de bâtiments, infrastructures sociales, routes et pistes minières, bétonnage et terrassement.",
    description:
      "WB MINING SERVICES SARL accompagne les entreprises, investisseurs, institutions et particuliers dans la réalisation de projets de construction et d'infrastructures. Nous mettons l'accent sur la qualité d'exécution, la conformité technique, le contrôle qualité, la sécurité des chantiers et le respect des délais afin de réaliser des ouvrages fiables et durables.",
    image: "/images/construction.jpeg",
    icon: HardHat,
    activities: [
      "Construction de bâtiments industriels, bureaux et logements.",
      "Construction d'écoles, d'hôpitaux et d'infrastructures sociales.",
      "Construction et réhabilitation de routes et pistes minières.",
      "Travaux de bétonnage et ouvrages en béton.",
      "Travaux de terrassement et de nivellement.",
      "Réhabilitation et rénovation d'infrastructures.",
      "Réalisation d'ouvrages hydrauliques.",
      "Travaux d'assainissement et d'aménagement.",
      "Aménagement des espaces et infrastructures diverses.",
    ],
  },
  {
    num: "05",
    slug: "transport-et-logistique",
    title: "TRANSPORT ET LOGISTIQUE",
    shortDesc:
      "Transport du personnel, fret, équipements, approvisionnement des sites et coordination logistique.",
    description:
      "WB MINING SERVICES SARL développe des solutions de transport et de logistique flexibles, sécurisées et adaptées aux besoins des entreprises minières, industrielles et commerciales. Notre organisation privilégie la rapidité, la fiabilité opérationnelle, la traçabilité des mouvements et le respect des délais afin d'optimiser les opérations logistiques et de contribuer à la performance de nos partenaires.",
    image: "/images/logistique.jpeg",
    icon: Truck,
    activities: [
      "Transport du personnel.",
      "Transport des marchandises et produits divers.",
      "Transport des équipements et matériels.",
      "Approvisionnement des sites miniers et industriels.",
      "Gestion et suivi des stocks.",
      "Livraison et distribution des produits.",
      "Organisation et coordination des opérations logistiques.",
      "Solutions logistiques adaptées aux besoins des entreprises.",
    ],
  },
  {
    num: "06",
    slug: "recrutement-et-placement-de-main-doeuvre-specialisee",
    title: "RECRUTEMENT ET PLACEMENT DE MAIN-D'ŒUVRE SPÉCIALISÉE",
    shortDesc:
      "Identification, sélection, évaluation et placement de profils techniques, miniers, HSE, administratifs et spécialisés.",
    description:
      "WB MINING SERVICES SARL accompagne les entreprises et organisations dans l'identification, la sélection et le placement de ressources humaines qualifiées, adaptées à leurs exigences techniques et organisationnelles. Nous privilégions la rigueur de sélection, la fiabilité des profils, la réactivité et la qualité du processus de recrutement afin de contribuer à la performance des équipes et à la croissance durable de nos partenaires.",
    image: "/images/recrutement.jpeg",
    icon: Users,
    activities: [
      "Ingénieurs et techniciens spécialisés.",
      "Opérateurs miniers et industriels.",
      "Agents en hygiène, sécurité et environnement (HSE).",
      "Conducteurs d'engins et opérateurs d'équipements.",
      "Soudeurs et électriciens.",
      "Mécaniciens industriels.",
      "Personnel administratif et de gestion.",
      "Agents de sécurité et de gardiennage.",
      "Ouvriers spécialisés et autres profils qualifiés.",
      "Identification, présélection et évaluation des candidats.",
      "Placement et accompagnement des ressources humaines.",
    ],
  },
  {
    num: "07",
    slug: "securite-electronique-et-solutions-techniques",
    title: "SÉCURITÉ ÉLECTRONIQUE ET SOLUTIONS TECHNIQUES",
    shortDesc:
      "Clôtures électriques, vidéosurveillance (CCTV), contrôle d'accès, alarmes, éclairage public, solaire et barrières.",
    description:
      "WB MINING SERVICES SARL propose des solutions intégrées de sécurité électronique et d'équipements techniques destinées à renforcer la protection des personnes, des biens et des infrastructures. Nous privilégions la qualité des équipements, la conformité technique, la fiabilité des installations et la maintenance afin de garantir des solutions sur mesure, performantes et durables.",
    image: "/images/fince.jpeg",
    icon: ShieldAlert,
    activities: [
      "Installation de clôtures électriques.",
      "Installation de caméras de vidéosurveillance (CCTV).",
      "Installation de systèmes de contrôle d'accès.",
      "Installation de systèmes d'alarme anti-intrusion.",
      "Installation de systèmes d'éclairage public.",
      "Installation de systèmes et équipements solaires.",
      "Fourniture et installation de portes blindées.",
      "Installation de barrières motorisées.",
      "Maintenance et entretien des systèmes de sécurité.",
    ],
  },
  {
    num: "08",
    slug: "faconnage-fourniture-et-vente-de-blocs-ciment",
    title: "FAÇONNAGE, FOURNITURE ET VENTE DE BLOCS CIMENT",
    shortDesc:
      "Fabrication de briques et blocs béton creux/pleins, contrôle de résistance, fabrication sur commande et livraison.",
    description:
      "WB MINING SERVICES SARL développe une activité de production et de fourniture de matériaux de construction destinée aux entreprises minières, industrielles et commerciales, aux entrepreneurs, aux investisseurs immobiliers et aux particuliers. Nous mettons l'accent sur la qualité des matières premières, l'assurance qualité, le contrôle de la résistance, la conformité dimensionnelle et le respect des délais de livraison afin de fournir des matériaux fiables et adaptés aux exigences des différents projets.",
    extraNote:
      "Notre objectif : fournir des matériaux de construction fiables, de qualité contrôlée et adaptés aux besoins des clients ainsi qu'aux exigences de leurs projets.",
    image: "/images/faconage.jpeg",
    icon: Blocks,
    activities: [
      "Production de briques en ciment.",
      "Fabrication de blocs creux et pleins en béton.",
      "Fabrication de blocs destinés aux murs, clôtures et constructions diverses.",
      "Contrôle de la qualité et de la résistance des blocs.",
      "Stockage et gestion des produits finis.",
      "Conditionnement et préparation des commandes.",
      "Livraison sur les sites de construction et les chantiers.",
      "Production sur commande selon les dimensions et spécifications demandées.",
      "Fourniture de matériaux pour les projets résidentiels, commerciaux, industriels et miniers.",
    ],
  },
  {
    num: "09",
    slug: "restauration-et-hebergement-du-personnel",
    title: "RESTAURATION ET HÉBERGEMENT DU PERSONNEL",
    shortDesc:
      "Restauration collective, catering minier, cantines, hébergement, gestion des bases-vie et blanchisserie.",
    description:
      "WB MINING SERVICES SARL propose des solutions de restauration collective, de catering minier et d'hébergement adaptées aux besoins des entreprises minières, industrielles et commerciales. Nous accordons une importance particulière à la qualité des services, à l'hygiène alimentaire, à la sécurité sanitaire, au confort du personnel et à la satisfaction des clients.",
    image: "/images/restauration.jpeg",
    icon: UtensilsCrossed,
    activities: [
      "Services de restauration collective et catering minier.",
      "Gestion et exploitation de cantines.",
      "Préparation et distribution de repas.",
      "Hébergement du personnel.",
      "Gestion et entretien des camps et bases-vie.",
      "Services de buanderie et blanchisserie.",
      "Entretien et nettoyage des logements.",
      "Gestion des services d'hébergement et de restauration.",
    ],
  },
  {
    num: "10",
    slug: "formation-professionnelle",
    title: "FORMATION PROFESSIONNELLE",
    shortDesc:
      "Programmes sur mesure en gestion, finance, HSE, logistique, digitalisation, entrepreneuriat et vente.",
    description:
      "WB MINING SERVICES SARL propose des formations professionnelles pratiques et des solutions de renforcement des compétences destinées aux entreprises minières, industrielles et commerciales, aux institutions, organisations, entrepreneurs et particuliers. Nos programmes sont conçus sur mesure pour améliorer les compétences, la productivité, l'employabilité et l'excellence professionnelle, tout en répondant aux exigences du marché du travail.",
    image: "/images/travail.jpg",
    icon: GraduationCap,
    activities: [
      "Gestion financière, comptabilité et contrôle de gestion.",
      "Gestion administrative et management des organisations.",
      "Gestion de projets et planification opérationnelle.",
      "Entrepreneuriat et création d'entreprise.",
      "Marketing, techniques de vente et développement commercial.",
      "Négociation commerciale et gestion de la relation client.",
      "Ressources humaines, recrutement et gestion des équipes.",
      "Achats, approvisionnement et gestion des stocks.",
      "Logistique, transport et gestion de la chaîne d'approvisionnement.",
      "Hygiène, sécurité et environnement (HSE).",
      "Qualité, amélioration continue et excellence opérationnelle.",
      "Informatique, bureautique et outils numériques professionnels.",
      "Digitalisation des entreprises et transformation numérique.",
      "Management et conduite de projets.",
      "Éducation financière et gestion budgétaire.",
      "Fiscalité des entreprises.",
      "Formation des commerciaux, agents de terrain et équipes de distribution.",
      "Formations spécifiques adaptées aux besoins des entreprises et organisations.",
    ],
  },
  {
    num: "11",
    slug: "agriculture-moderne-et-elevage",
    title: "AGRICULTURE MODERNE ET ÉLEVAGE",
    shortDesc:
      "Cultures vivrières et maraîchères, élevage avicole, bovin et porcin, aliments, biosécurité et commercialisation.",
    description:
      "WB MINING SERVICES SARL développe des activités agricoles et d'élevage axées sur la productivité, la qualité, la sécurité alimentaire et la valorisation durable des ressources locales. Nous privilégions les bonnes pratiques agricoles, la biosécurité, le contrôle qualité et la traçabilité des productions afin de proposer des produits fiables et de développer des partenariats commerciaux mutuellement bénéfiques.",
    image: "/images/agricuture.jpeg",
    icon: Sprout,
    activities: [
      "Production végétale : cultures vivrières et maraîchères.",
      "Élevage avicole : poules pondeuses et poulets de chair.",
      "Élevage bovin : production de viande et de lait.",
      "Élevage porcin.",
      "Production d'aliments pour animaux.",
      "Gestion des fermes agricoles et des exploitations d'élevage.",
      "Mise en place de bâtiments et infrastructures modernes d'élevage.",
      "Vaccination, suivi vétérinaire et biosécurité.",
      "Conseil, formation et accompagnement technique.",
      "Transformation et valorisation des produits agricoles et animaux.",
      "Commercialisation et distribution des produits agricoles et d'élevage.",
    ],
  },
  {
    num: "12",
    slug: "courtage-commission-et-intermediation-commerciale",
    title: "COURTAGE, COMMISSION ET INTERMÉDIATION COMMERCIALE",
    shortDesc:
      "Mise en relation d'acheteurs, vendeurs, bailleurs et partenaires, courtage immobilier, engins et apport d'affaires.",
    description:
      "WB MINING SERVICES SARL intervient comme intermédiaire professionnel entre vendeurs, acheteurs, propriétaires, bailleurs, locataires, investisseurs, prestataires et partenaires commerciaux. Notre démarche repose sur la transparence, la discrétion, la fiabilité des informations et la qualité des relations d'affaires afin de faciliter les transactions, développer des partenariats stratégiques et créer des opportunités commerciales mutuellement bénéfiques.",
    image: "/images/activitecourtage.jpeg",
    icon: Handshake,
    activities: [
      "Mise en relation entre acheteurs et vendeurs.",
      "Négociation des prix, conditions et modalités des transactions.",
      "Mise en relation entre bailleurs et locataires.",
      "Intermédiation dans les transactions commerciales.",
      "Facilitation des opérations de vente, d'achat et de location.",
      "Courtage immobilier : maisons, parcelles, terrains, bâtiments, bureaux, locaux commerciaux et entrepôts.",
      "Intermédiation dans la vente et la location de véhicules et d'engins.",
      "Mise en relation pour l'achat et la vente de matériels, équipements et produits divers.",
      "Recherche de fournisseurs et de partenaires commerciaux.",
      "Intermédiation dans les marchés et prestations de services.",
      "Recherche de clients et d'opportunités commerciales pour les entreprises et entrepreneurs.",
      "Assistance à la négociation et au suivi des transactions.",
      "Représentation commerciale et apport d'affaires.",
      "Recherche d'acquéreurs, d'investisseurs et de partenaires commerciaux.",
      "Recherche de biens, produits, services et opportunités pour le compte des clients.",
      "Accompagnement des partenariats et facilitation des relations d'affaires.",
    ],
  },
];

export default function ServicesPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(
    null
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const buildDevisHref = (serviceTitle: string) =>
    `/contact?type=devis&service=${encodeURIComponent(serviceTitle)}`;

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
              const isActive = item.href === "/services";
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
              const isActive = item.href === "/services";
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
          CONTENU PRINCIPAL — NOS SERVICES (12 DOMAINES)
      ========================================================== */}
      <main className="srv-page">
        {/* Hero */}
        <section className="srv-hero">
          <div className="srv-hero-bg">
            <Image
              src="/images/engin.png"
              alt="Domaines d'intervention WB MINING SERVICES SARL"
              fill
              priority
              sizes="100vw"
              className="srv-hero-img"
            />
          </div>
          <div className="srv-hero-overlay" />

          <div className="srv-container srv-hero-inner">
            <span className="srv-kicker">
              <span className="srv-line-gold" />
              NOS SERVICES • 12 DOMAINES D'INTERVENTION
            </span>
            <h1>
              Des prestations multiservices structurées
              <strong>pour chacun de vos besoins.</strong>
            </h1>
            <p className="srv-hero-lead">
              Découvrez nos 12 domaines d'intervention : parcourez les cartes de
              présentation, ouvrez la fenêtre détaillée de chaque service ou
              consultez les fiches complètes ci-dessous pour demander un devis.
            </p>
            <div className="srv-hero-btns">
              <a href="#catalogue-cartes" className="srv-btn srv-btn-gold">
                Voir les 12 cartes <ArrowRight size={18} />
              </a>
              <Link href="/contact?type=devis" className="srv-btn srv-btn-ghost">
                Demander un devis
              </Link>
            </div>
          </div>
        </section>

        {/* 1. GRILLE DES 12 CARTES DE PRÉSENTATION */}
        <section id="catalogue-cartes" className="srv-section">
          <div className="srv-container">
            <div className="srv-head">
              <span className="srv-kicker dark">
                <span className="srv-line-dark" />
                VUE D'ENSEMBLE
              </span>
              <h2>Les 12 domaines d'intervention</h2>
              <p>
                Cliquez sur <strong>Fiche détaillée</strong> pour ouvrir la
                fenêtre dédiée au service, ou accédez directement à sa section
                complète.
              </p>
            </div>

            <div className="srv-cards-grid">
              {servicesList.map((srv) => {
                const IconComp = srv.icon;
                return (
                  <article className="srv-card" key={srv.num}>
                    <div className="srv-card-media">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="srv-card-img"
                      />
                      <span className="srv-card-num">{srv.num}</span>
                      <span className="srv-card-icon" aria-hidden="true">
                        <IconComp size={18} />
                      </span>
                    </div>

                    <div className="srv-card-body">
                      <h3>{srv.title}</h3>
                      <p>{srv.shortDesc}</p>

                      <div className="srv-card-actions">
                        <button
                          type="button"
                          className="srv-detail-btn"
                          onClick={() => setSelectedService(srv)}
                        >
                          <Eye size={15} />
                          Fiche détaillée
                        </button>
                        <a href={`#${srv.slug}`} className="srv-anchor-link">
                          Détails <ArrowRight size={14} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. DÉTAIL COMPLET DES 12 DOMAINES D'INTERVENTION */}
        <section id="details-services" className="srv-section srv-muted">
          <div className="srv-container">
            <div className="srv-head">
              <span className="srv-kicker dark">
                <span className="srv-line-dark" />
                PRESTATIONS & PRINCIPALES ACTIVITÉS
              </span>
              <h2>Description détaillée de nos 12 domaines d'intervention</h2>
            </div>

            <div className="srv-blocks">
              {servicesList.map((srv, idx) => {
                const IconComp = srv.icon;
                const isReversed = idx % 2 === 1;
                return (
                  <article
                    id={srv.slug}
                    key={srv.slug}
                    className={
                      isReversed
                        ? "srv-detail-block is-reversed"
                        : "srv-detail-block"
                    }
                  >
                    <div className="srv-detail-media">
                      <div className="srv-detail-photo">
                        <img
                          src={srv.image}
                          alt={srv.title}
                          className="srv-detail-img"
                        />
                        <span className="srv-detail-badge">
                          DOMAINE {srv.num}
                        </span>
                      </div>

                      <div className="srv-detail-meta">
                        <span className="srv-detail-meta-icon">
                          <IconComp size={20} />
                        </span>
                        <div>
                          <strong>{srv.activities.length} prestations clés</strong>
                          <span>WB MINING SERVICES SARL</span>
                        </div>
                      </div>
                    </div>

                    <div className="srv-detail-content">
                      <span className="srv-detail-kicker">
                        DOMAINE D'INTERVENTION {srv.num}
                      </span>
                      <h3>{srv.title}</h3>
                      <p className="srv-detail-desc">{srv.description}</p>

                      <h4 className="srv-activities-title">
                        Nos principales activités :
                      </h4>
                      <ul className="srv-activities-list">
                        {srv.activities.map((act) => (
                          <li key={act}>
                            <Check size={16} />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>

                      {srv.extraNote && (
                        <p className="srv-extra-note">{srv.extraNote}</p>
                      )}

                      <div className="srv-detail-cta-row">
                        <Link
                          href={buildDevisHref(srv.title)}
                          className="srv-btn srv-btn-gold"
                        >
                          Demander un devis <ArrowRight size={17} />
                        </Link>
                        <button
                          type="button"
                          className="srv-btn srv-btn-outline-navy"
                          onClick={() => setSelectedService(srv)}
                        >
                          Ouvrir en fenêtre
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FENÊTRE DÉTAILLÉE (MODAL) PAR SERVICE
      ========================================================== */}
      {selectedService && (
        <div
          className="srv-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="srv-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="srv-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="srv-modal-header">
              <div>
                <span className="srv-modal-code">
                  DOMAINE {selectedService.num}
                </span>
                <h3 id="srv-modal-title">{selectedService.title}</h3>
              </div>
              <button
                type="button"
                className="srv-modal-close"
                aria-label="Fermer la fenêtre détaillée"
                onClick={() => setSelectedService(null)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="srv-modal-body">
              <div className="srv-modal-image">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="srv-modal-img"
                />
              </div>

              <p className="srv-modal-desc">{selectedService.description}</p>

              <h4 className="srv-activities-title">
                Nos principales activités :
              </h4>
              <ul className="srv-activities-list">
                {selectedService.activities.map((act) => (
                  <li key={act}>
                    <Check size={16} />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>

              {selectedService.extraNote && (
                <p className="srv-extra-note">{selectedService.extraNote}</p>
              )}
            </div>

            <div className="srv-modal-footer">
              <button
                type="button"
                className="srv-btn srv-btn-outline-navy"
                onClick={() => setSelectedService(null)}
              >
                Fermer
              </button>
              <Link
                href={buildDevisHref(selectedService.title)}
                className="srv-btn srv-btn-gold"
                onClick={() => setSelectedService(null)}
              >
                Demander un devis <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          FOOTER PROFESSIONNEL
      ========================================================== */}
      <footer className="wb-footer">
        <div className="srv-container wb-footer-grid">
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
            <h3>Domaines clés</h3>
            <ul>
              <li>
                <a href="#maintenance-industrielle">01. Maintenance industrielle</a>
              </li>
              <li>
                <a href="#fourniture-generale-approvisionnement">
                  02. Fourniture & approvisionnement
                </a>
              </li>
              <li>
                <a href="#construction-et-genie-civil">
                  04. Construction et génie civil
                </a>
              </li>
              <li>
                <a href="#transport-et-logistique">
                  05. Transport et logistique
                </a>
              </li>
              <li>
                <a href="#faconnage-fourniture-et-vente-de-blocs-ciment">
                  08. Blocs ciment
                </a>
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
          <div className="srv-container wb-footer-bottom-inner">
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