import Image from "next/image";
import Link from "next/link";
import MobileNavbar from "./components/mobilenavbar";
import {
  Blocks,
  HardHat,
  Sparkles,
  Zap,
  Users,
  Sprout,
  UtensilsCrossed,
  Wrench,
  Handshake,
  Truck,
  PackageCheck,
  Pickaxe,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/about" },
  { name: "Nos services", href: "/services" },
  { name: "Nos réalisations", href: "/projects" },
  { name: "Actualités", href: "/news" },
];

const domainCards = [
  {
    num: "01",
    slug: "faconnage-briques-bloc-ciments",
    icon: Blocks,
    title: "Façonnage de briques à bloc ciments",
    desc: "Fabrication de blocs de béton et briques calibrées pour chantiers, clôtures, bases-vie et bâtiments.",
    href: "/services#faconnage-briques-bloc-ciments",
    image: "/images/faconage.jpeg",
  },
  {
    num: "02",
    slug: "construction-genie-civil",
    icon: HardHat,
    title: "Construction et génie civil",
    desc: "Réalisation d'ouvrages, terrassement, aménagement de sites et réhabilitation d'infrastructures.",
    href: "/services#construction-genie-civil",
    image: "/images/construction.jpeg",
  },
  {
    num: "03",
    slug: "nettoyage-industriel-commercial-domestique",
    icon: Sparkles,
    title: "Nettoyage industriel, commercial et domestique",
    desc: "Entretien, assainissement et propreté des sites industriels, bureaux, commerces et résidences.",
    href: "/services#nettoyage-industriel-commercial-domestique",
    image: "/images/netoyage.jpeg",
  },
  {
    num: "04",
    slug: "securite-electrique-solutions-techniques",
    icon: Zap,
    title: "Sécurité électrique et solutions techniques",
    desc: "Installations électriques sécurisées, contrôle des équipements et solutions techniques adaptées aux sites.",
    href: "/services#securite-electrique-solutions-techniques",
    image: "/images/fince.jpeg",
  },
  {
    num: "05",
    slug: "recrutement-placement-main-doeuvre",
    icon: Users,
    title: "Recrutement et placement des mains-d'oeuvres spécialisées",
    desc: "Sélection, mise à disposition et encadrement de profils qualifiés selon vos besoins opérationnels.",
    href: "/services#recrutement-placement-main-doeuvre",
    image: "/images/recrutement.jpeg",
  },
  {
    num: "06",
    slug: "agriculture-elevage",
    icon: Sprout,
    title: "Agriculture et élevage",
    desc: "Production agricole et élevage structurés pour l'approvisionnement local et la sécurité alimentaire.",
    href: "/services#agriculture-elevage",
    image: "/images/agricuture.jpeg",
  },
  {
    num: "07",
    slug: "restauration-hebergement-personnel",
    icon: UtensilsCrossed,
    title: "Restauration et hébergement du personnel",
    desc: "Préparation de repas et gestion de l'hébergement pour équipes en mission, bases-vie et entreprises.",
    href: "/services#restauration-hebergement-personnel",
    image: "/images/restauration.jpeg",
  },
  {
    num: "08",
    slug: "maintenance-industrielle",
    icon: Wrench,
    title: "Maintenance industrielle",
    desc: "Maintenance préventive et corrective des machines, lignes et installations industrielles.",
    href: "/services#maintenance-industrielle",
    image: "/images/constru indi.jpeg",
  },
  {
    num: "09",
    slug: "courtage-commission-intermediation-commerciale",
    icon: Handshake,
    title: "Activité de courtage, de commission et d'intermédiation commerciale",
    desc: "Mise en relation d'affaires, négociation commerciale et représentation pour transactions fiables.",
    href: "/services#courtage-commission-intermediation-commerciale",
    image: "/images/activitecourtage.jpeg",
  },
  {
    num: "10",
    slug: "transport-logistique",
    icon: Truck,
    title: "Transport et logistique",
    desc: "Acheminement organisé de marchandises, matériels et fret avec suivi des délais sur site.",
    href: "/services#transport-logistique",
    image: "/images/logistique.jpeg",
  },
  {
    num: "11",
    slug: "fourniture-materiaux-equipements",
    icon: PackageCheck,
    title: "Fourniture de matériaux, équipements et consommables",
    desc: "Approvisionnement en EPI, matériaux de construction, outillage et fournitures opérationnelles.",
    href: "/services#fourniture-materiaux-equipements",
    image: "/images/travail.png",
  },
  {
    num: "12",
    slug: "support-sous-traitance-miniere",
    icon: Pickaxe,
    title: "Support et sous-traitance minière",
    desc: "Appui de terrain, coordination logistique et prestations associées aux opérations minières.",
    href: "/services#support-sous-traitance-miniere",
    image: "/images/travail.jpg",
  },
];

const sectors = [
  { name: "Mines", detail: "Sites d'extraction & sous-traitants" },
  { name: "Industrie", detail: "Usines, ateliers & production" },
  { name: "Commerce", detail: "Distribution & négoce" },
  { name: "Institutions", detail: "Organismes publics & parapublics" },
  { name: "Organisations", detail: "ONG & agences partenaires" },
  { name: "Entrepreneuriat", detail: "PME & porteurs de projets" },
  { name: "Particuliers", detail: "Prestations résidentielles & privées" },
];

const engagements = [
  {
    title: "Qualité",
    desc: "Exécution conforme aux standards techniques et aux exigences de chaque client.",
  },
  {
    title: "Sécurité",
    desc: "Port des EPI, maîtrise des risques et respect strict des règles sur site.",
  },
  {
    title: "Fiabilité",
    desc: "Réactivité terrain, continuité de service et clarté des engagements.",
  },
  {
    title: "Respect des délais",
    desc: "Planification rigoureuse et livraison dans les temps convenus.",
  },
  {
    title: "Création de valeur durable",
    desc: "Compétences locales, partenariats responsables et performance dans la durée.",
  },
];

const realisations = [
  {
    title: "Fourniture de blocs ciment et travaux d'aménagement",
    zone: "Kolwezi, Lualaba",
    detail: "Production de briques calibrées et exécution d'ouvrages de génie civil sur site.",
    image: "/images/faconage.jpeg",
  },
  {
    title: "Appui logistique et acheminement de matériel industriel",
    zone: "Axe minier du Katanga",
    detail: "Transport planifié d'équipements et coordination des approvisionnements.",
    image: "/images/logistique.jpeg",
  },
  {
    title: "Maintenance technique et nettoyage de sites opérationnels",
    zone: "RDC",
    detail: "Entretien préventif d'installations et assainissement continu des espaces de travail.",
    image: "/images/construction.jpeg",
  },
];

const actualites = [
  {
    date: "Décembre 2026",
    tag: "Opérations",
    title: "Extension des capacités d'intervention multiservices",
    summary:
      "Renforcement des équipes techniques et logistiques pour accompagner les entreprises, institutions et particuliers.",
    href: "/news",
  },
  {
    date: "Novembre 2026",
    tag: "Sécurité & EPI",
    title: "Rappel des standards EPI et sécurité sur chantier",
    summary:
      "Contrôle systématique des équipements de protection individuelle avant chaque déploiement sur site.",
    href: "/news",
  },
  {
    date: "Octobre 2026",
    tag: "Partenariats",
    title: "Accompagnement des PME, organisations et particuliers",
    summary:
      "Ouverture de formules de devis adaptées aux besoins ponctuels comme aux contrats récurrents.",
    href: "/news",
  },
];

export default function HomePage() {
  return (
    <main className="wb-page">
      {/* NAVBAR */}
      <MobileNavbar />

      {/* HERO */}
      <section className="hero" id="accueil">
        <div className="hero-overlay" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> WB MINING SERVICES SARL
            </div>
            <h1>Des solutions multiservices intégrées pour accompagner vos ambitions.</h1>
            <p>
              Entreprise congolaise multiservices, WB MINING SERVICES SARL accompagne les
              entreprises minières, industrielles et commerciales, les institutions, les
              organisations, les entrepreneurs et les particuliers avec des prestations
              adaptées à leurs besoins opérationnels. Notre engagement : associer qualité,
              réactivité, fiabilité et excellence opérationnelle pour contribuer à une
              performance durable.
            </p>
            <div className="hero-actions">
              <Link href="/services" className="primary-btn">
                Découvrir nos services
              </Link>
              <Link href="/contact?type=devis" className="outline-btn">
                Demander un devis
              </Link>
              <Link href="/contact" className="text-btn">
                Parler à notre équipe
              </Link>
            </div>
          </div>

          <div className="hero-metrics" aria-label="Indicateurs clés">
            <div className="metric-box">
              <strong>12</strong>
              <span>Domaines d'intervention</span>
            </div>
            <div className="metric-sep" />
            <div className="metric-box">
              <strong>7</strong>
              <span>Secteurs accompagnés</span>
            </div>
            <div className="metric-sep" />
            <div className="metric-box">
              <strong>100%</strong>
              <span>Engagement qualité & sécurité</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUI SOMMES-NOUS */}
      <section className="content-section" id="qui-sommes-nous">
        <div className="container about-layout">
          <div className="about-photo-wrap">
            <div className="about-photo-box">
              <img
                src="/images/travail.jpg"
                alt="Équipe sur site industriel et minier équipée d'un casque, de lunettes et d'un gilet haute visibilité"
                className="about-photo"
              />
            </div>
            <div className="about-badge">
              <strong>Interlocuteur unique</strong>
              <span>Prestations techniques, logistiques & générales</span>
            </div>
          </div>

          <div className="about-text">
            <span className="eyebrow dark">WB MINING SERVICES SARL</span>
            <h2>Qui sommes-nous ?</h2>
            <p>
              WB MINING SERVICES SARL est une entreprise congolaise multiservices qui centralise
              des prestations techniques, logistiques, commerciales et générales au sein d'un
              interlocuteur unique. Elle répond aux besoins quotidiens et aux projets structurants
              des acteurs économiques, institutionnels, associatifs et particuliers.
            </p>
            <ul className="about-points">
              <li>
                <CheckCircle2 size={18} />
                <span>Équipes opérationnelles qualifiées et équipées selon les normes de sécurité</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Solutions flexibles pour missions ponctuelles ou contrats de longue durée</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Ancrage local en RDC et maîtrise des exigences de terrain</span>
              </li>
            </ul>
            <Link href="/about" className="secondary-link">
              En savoir plus sur l'entreprise
            </Link>
          </div>
        </div>
      </section>

      {/* NOS 12 DOMAINES D'INTERVENTION */}
      <section className="content-section muted" id="domaines-intervention">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow dark">NOS SERVICES</span>
            <h2>Nos domaines d'intervention</h2>
          </div>

          <div className="service-grid" aria-label="Galerie de nos 12 services">
            {domainCards.map((item) => {
              const IconComponent = item.icon;
              return (
                <Link key={item.num} href={item.href} className="domain-card">
                  <div className="domain-thumb">
                    <img src={item.image} alt={item.title} className="domain-img" />
                    <span className="domain-badge">{item.num}</span>
                    <span className="domain-icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                  </div>
                  <div className="domain-body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <span className="card-cta">
                      Voir la description <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="section-action-center">
            <Link href="/services" className="primary-btn">
              Découvrir nos services
            </Link>
          </div>
        </div>
      </section>

      {/* SECTEURS ACCOMPAGNÉS */}
      <section className="content-section" id="secteurs-accompagnes">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow dark">NOS SECTEURS</span>
            <h2>Secteurs accompagnés</h2>
            <p>
              Des interventions adaptées aux réalités des mines, de l'industrie, du commerce, des
              institutions, des organisations, de l'entrepreneuriat et des particuliers.
            </p>
          </div>
          <div className="sectors-grid">
            {sectors.map((sector) => (
              <div key={sector.name} className="sector-card">
                <strong>{sector.name}</strong>
                <span>{sector.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE ENGAGEMENT */}
      <section className="engagement-section" id="engagement">
        <div className="container">
          <div className="section-heading light">
            <span className="eyebrow">NOTRE ENGAGEMENT</span>
            <h2>Notre engagement</h2>
            <p>
              Qualité, sécurité, fiabilité, respect des délais et création de valeur durable au
              cœur de chaque mission.
            </p>
          </div>

          <div className="engagement-grid">
            {engagements.map((item, idx) => (
              <div key={item.title} className="engagement-card">
                <span className="engagement-num">0{idx + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOS RÉALISATIONS */}
      <section className="content-section" id="realisations">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow dark">NOS RÉALISATIONS</span>
            <h2>Nos réalisations</h2>
            <p>Aperçu de projets, interventions et références vérifiables sur le terrain.</p>
          </div>

          <div className="cards-three">
            {realisations.map((proj) => (
              <article key={proj.title} className="info-card">
                <div className="card-media">
                  <img src={proj.image} alt={proj.title} className="card-img" />
                </div>
                <div className="card-content">
                  <span className="meta-tag">
                    <MapPin size={13} /> {proj.zone}
                  </span>
                  <h3>{proj.title}</h3>
                  <p>{proj.detail}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="section-action-center">
            <Link href="/projects" className="secondary-link">
              Découvrir nos réalisations
            </Link>
          </div>
        </div>
      </section>

      {/* ACTUALITÉS */}
      <section className="content-section muted" id="actualites">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow dark">ACTUALITÉS</span>
            <h2>Actualités</h2>
            <p>Informations sur les activités, annonces et opportunités de l'entreprise.</p>
          </div>

          <div className="cards-three">
            {actualites.map((post) => (
              <article key={post.title} className="news-item">
                <div className="news-top">
                  <span className="news-pill">{post.tag}</span>
                  <span className="meta-date">{post.date}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <Link href={post.href} className="card-cta">
                  Lire l'actualité <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>

          <div className="section-action-center">
            <Link href="/news" className="secondary-link">
              Voir les actualités
            </Link>
          </div>
        </div>
      </section>

      {/* BANNIÈRE CTA + FOOTER */}
      <section className="cta-strip">
        <div className="container cta-strip-inner">
          <div>
            <span className="eyebrow">UN BESOIN OPÉRATIONNEL ?</span>
            <h2>Parlons de votre projet ou chiffrez votre demande</h2>
          </div>
          <div className="hero-actions">
            <Link href="/contact?type=devis" className="primary-btn">
              Demander un devis
            </Link>
            <Link href="/contact" className="outline-btn">
              Parler à notre équipe
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Image
              src="/logo/wb-mining-services.jpeg"
              alt="WB Mining Services SARL"
              width={170}
              height={58}
              className="footer-logo"
            />
            <p>
              Entreprise congolaise multiservices — Qualité, réactivité, fiabilité et excellence
              opérationnelle.
            </p>
          </div>
          <div className="footer-links">
            {navLinks.map((item) => (
              <Link key={item.name} href={item.href}>
                {item.name}
              </Link>
            ))}
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            © {new Date().getFullYear()} WB MINING SERVICES SARL. Tous droits réservés.
          </div>
        </div>
      </footer>

      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: #071b35;
          background: #fff;
          line-height: 1.6;
        }
        a { color: inherit; text-decoration: none; }
        img { display: block; max-width: 100%; }
        .wb-page { min-height: 100vh; overflow-x: hidden; }
        .container { max-width: 1240px; margin: 0 auto; }

        /* NAVBAR */
        .navbar {
          height: 82px;
          background: #fff;
          position: sticky;
          top: 0;
          z-index: 30;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.07);
        }
        .nav-inner {
          max-width: 1240px;
          height: 100%;
          margin: auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .brand { display: flex; align-items: center; flex-shrink: 0; }
        .logo { width: auto; max-height: 60px; object-fit: contain; }
        .nav-links { display: flex; align-items: center; gap: 26px; height: 100%; }
        .nav-links a {
          display: flex;
          align-items: center;
          height: 100%;
          color: #334155;
          font-size: 14px;
          font-weight: 600;
          border-bottom: 3px solid transparent;
          transition: color 0.2s ease;
        }
        .nav-links a:hover, .nav-links a.active {
          color: #071b35;
          border-bottom-color: #facc15;
        }
        .nav-devis-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 16px;
          background: #071b35;
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          border-radius: 6px;
          transition: 0.2s ease;
        }
        .nav-devis-btn:hover { background: #facc15; color: #071b35; }

        /* HERO */
        .hero {
          min-height: 590px;
          position: relative;
          display: flex;
          align-items: center;
          color: white;
          background: #071b35 url("/images/travail.png") center/cover no-repeat;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(95deg, rgba(2, 23, 49, 0.95), rgba(2, 23, 49, 0.8) 58%, rgba(2, 23, 49, 0.38));
        }
        .hero-inner {
          width: 100%;
          max-width: 1240px;
          margin: auto;
          padding: 84px 24px 70px;
          position: relative;
          z-index: 1;
        }
        .hero-copy { max-width: 760px; }
        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #facc15;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.4px;
          margin-bottom: 16px;
          text-transform: uppercase;
        }
        .eyebrow-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #facc15;
        }
        .hero h1 {
          max-width: 760px;
          margin: 0 0 22px;
          font-size: clamp(34px, 5vw, 54px);
          line-height: 1.12;
          letter-spacing: -0.8px;
        }
        .hero p {
          max-width: 720px;
          margin: 0 0 30px;
          color: #e2e8f0;
          font-size: 16px;
          line-height: 1.8;
        }
        .hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 14px; }
        .primary-btn, .outline-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          min-height: 46px;
          padding: 11px 22px;
          border-radius: 7px;
          font-size: 14px;
          font-weight: 750;
          transition: 0.2s ease;
        }
        .primary-btn { background: #facc15; color: #071b35; }
        .primary-btn:hover { background: #eab308; transform: translateY(-2px); }
        .outline-btn { border: 2px solid #facc15; color: #facc15; }
        .outline-btn:hover { background: rgba(250, 204, 21, 0.14); }
        .text-btn {
          color: white;
          font-size: 14px;
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 5px;
        }
        .text-btn:hover { color: #facc15; }

        .hero-metrics {
          margin-top: 48px;
          padding: 18px 24px;
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 24px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 10px;
          backdrop-filter: blur(8px);
        }
        .metric-box { display: flex; flex-direction: column; }
        .metric-box strong { color: #facc15; font-size: 22px; line-height: 1.1; }
        .metric-box span { color: #cbd5e1; font-size: 12.5px; margin-top: 3px; }
        .metric-sep { width: 1px; height: 32px; background: rgba(255, 255, 255, 0.2); }

        /* SECTIONS */
        .content-section { padding: 80px 24px; }
        .content-section.muted { background: #f8fafc; }
        .section-heading { max-width: 900px; margin: 0 auto 44px; text-align: center; }
        .eyebrow.dark { color: #b77905; margin-bottom: 8px; }
        .section-heading h2 { margin: 0 0 12px; font-size: clamp(25px, 3vw, 34px); line-height: 1.2; }
        .section-heading p { margin: 0 auto; max-width: 820px; color: #475569; font-size: 16px; }
        .section-heading.light h2 { color: #fff; }
        .section-heading.light p { color: #cbd5e1; }
        .section-action-center { text-align: center; margin-top: 36px; }

        /* QUI SOMMES-NOUS */
        .about-layout {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 48px;
          align-items: center;
        }
        .about-photo-wrap { position: relative; }
        .about-photo-box {
          border-radius: 12px;
          overflow: hidden;
          background: #071b35;
          aspect-ratio: 4 / 3;
          box-shadow: 0 18px 36px rgba(7, 27, 53, 0.12);
        }
        .about-photo { width: 100%; height: 100%; object-fit: cover; }
        .about-badge {
          position: absolute;
          bottom: -16px;
          right: -12px;
          background: #071b35;
          color: #fff;
          padding: 14px 18px;
          border-radius: 8px;
          border-left: 4px solid #facc15;
          box-shadow: 0 10px 24px rgba(7, 27, 53, 0.2);
        }
        .about-badge strong { display: block; color: #facc15; font-size: 14px; }
        .about-badge span { display: block; color: #e2e8f0; font-size: 12px; }
        .about-text h2 { margin: 0 0 14px; font-size: clamp(25px, 3vw, 34px); line-height: 1.2; }
        .about-text p { margin: 0 0 18px; color: #334155; font-size: 16px; }
        .about-points {
          list-style: none;
          padding: 0;
          margin: 0 0 8px;
          display: grid;
          gap: 10px;
        }
        .about-points li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14.5px;
          font-weight: 600;
          color: #071b35;
        }
        .about-points li svg { color: #b77905; flex-shrink: 0; }

        /* GRILLE DES 12 SERVICES */
        .service-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .domain-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .domain-card:hover {
          transform: translateY(-4px);
          border-color: #cbd5e1;
          box-shadow: 0 14px 28px rgba(7, 27, 53, 0.09);
        }
        .domain-thumb {
          position: relative;
          aspect-ratio: 16 / 10;
          background: #071b35;
          overflow: hidden;
        }
        .domain-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }
        .domain-card:hover .domain-img { transform: scale(1.04); }
        .domain-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: #facc15;
          color: #071b35;
          font-size: 12px;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 4px;
        }
        .domain-icon {
          position: absolute;
          bottom: 10px;
          right: 10px;
          width: 34px;
          height: 34px;
          border-radius: 7px;
          background: rgba(7, 27, 53, 0.9);
          color: #facc15;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .domain-body { padding: 18px; display: flex; flex-direction: column; flex-grow: 1; }
        .domain-body h3 { margin: 0 0 8px; font-size: 16px; line-height: 1.32; color: #071b35; }
        .domain-body p { margin: 0 0 14px; font-size: 13.5px; color: #475569; flex-grow: 1; }
        .card-cta {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          font-weight: 750;
          color: #8a5b00;
        }

        /* SECTEURS */
        .sectors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 14px;
        }
        .sector-card {
          background: #071b35;
          color: #fff;
          padding: 18px 20px;
          border-radius: 8px;
          border-bottom: 3px solid #facc15;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .sector-card strong { font-size: 16px; color: #fff; }
        .sector-card span { font-size: 13px; color: #cbd5e1; }

        /* ENGAGEMENT */
        .engagement-section {
          background: #071b35;
          color: #fff;
          padding: 80px 24px;
        }
        .engagement-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }
        .engagement-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-top: 3px solid #facc15;
          border-radius: 8px;
          padding: 22px 20px;
        }
        .engagement-num { font-size: 14px; font-weight: 800; color: #facc15; }
        .engagement-card h3 { margin: 8px 0 8px; font-size: 17px; color: #fff; }
        .engagement-card p { margin: 0; font-size: 13.5px; color: #cbd5e1; }

        /* RÉALISATIONS & ACTUALITÉS */
        .cards-three {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .info-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
        }
        .card-media { aspect-ratio: 16 / 10; background: #071b35; }
        .card-img { width: 100%; height: 100%; object-fit: cover; }
        .card-content { padding: 20px; }
        .meta-tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 750;
          color: #8a5b00;
          margin-bottom: 6px;
        }
        .card-content h3, .news-item h3 { margin: 0 0 8px; font-size: 17px; line-height: 1.35; }
        .card-content p, .news-item p { margin: 0; font-size: 14px; color: #475569; }
        .news-item {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .news-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .news-pill {
          background: #fef08a;
          color: #071b35;
          font-size: 11.5px;
          font-weight: 750;
          padding: 3px 8px;
          border-radius: 4px;
        }
        .meta-date { font-size: 12px; font-weight: 600; color: #64748b; }
        .news-item p { flex-grow: 1; margin-bottom: 10px; }

        .secondary-link {
          display: inline-block;
          margin-top: 14px;
          color: #8a5b00;
          font-weight: 750;
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        /* CTA STRIP & FOOTER */
        .cta-strip {
          background: #0b2447;
          color: #fff;
          padding: 48px 24px;
          border-top: 3px solid #facc15;
        }
        .cta-strip-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .cta-strip h2 { margin: 0; font-size: clamp(22px, 2.8vw, 28px); }
        .footer { background: #041122; color: #cbd5e1; padding-top: 48px; }
        .footer-inner {
          padding: 0 24px 36px;
          display: flex;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
        }
        .footer-brand { max-width: 440px; }
        .footer-logo { background: #fff; padding: 5px 8px; border-radius: 6px; margin-bottom: 12px; }
        .footer-brand p { margin: 0; font-size: 14px; color: #94a3b8; }
        .footer-links { display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: center; }
        .footer-links a { font-size: 14px; color: #cbd5e1; }
        .footer-links a:hover { color: #facc15; }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 16px 24px;
          font-size: 13px;
          color: #64748b;
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .service-grid { grid-template-columns: repeat(2, 1fr); }
          .engagement-grid { grid-template-columns: repeat(2, 1fr); }
          .about-layout { grid-template-columns: 1fr; }
          .about-badge { right: 12px; }
        }
        .nav-menu { display: flex; align-items: center; gap: 26px; }
        .mobile-menu-button {
          display: none;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border: 1px solid #e2e8f0;
          border-radius: 7px;
          background: #fff;
          color: #071b35;
          cursor: pointer;
        }
        @media (max-width: 850px) {
          .navbar { height: auto; min-height: 72px; }
          .nav-inner { padding: 10px 18px; flex-direction: row; gap: 12px; position: relative; }
          .mobile-menu-button { display: inline-flex; margin-left: auto; }
          .nav-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            z-index: 40;
            padding: 16px 20px 20px;
            background: #fff;
            box-shadow: 0 12px 18px rgba(0,0,0,.12);
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
          }
          .nav-menu.is-open { display: flex; }
          .nav-links {
            display: flex;
            width: 100%;
            height: auto;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }
          .nav-links a {
            min-height: 44px;
            justify-content: flex-start;
            font-size: 14px;
            border-bottom: 1px solid #e2e8f0;
          }
          .nav-links a:hover, .nav-links a.active { border-bottom-color: #facc15; }
          .nav-cta { display: block; }
          .nav-devis-btn { width: 100%; min-height: 44px; }
          .hero { min-height: 520px; }
          .hero-inner { padding: 70px 22px; }
          .hero p { font-size: 15px; }
          .cards-three { grid-template-columns: 1fr; }
        }
        @media (max-width: 520px) {
          .hero { min-height: 590px; }
          .hero-actions { align-items: stretch; flex-direction: column; }
          .hero-actions a { width: 100%; text-align: center; }
          .hero-metrics { flex-direction: column; align-items: flex-start; gap: 14px; }
          .metric-sep { display: none; }
          .content-section, .engagement-section { padding: 56px 20px; }
          .service-grid, .engagement-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}