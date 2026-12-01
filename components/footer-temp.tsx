import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, ShieldCheck } from "lucide-react";

import "./Footer.css";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/about" },
  { name: "Nos services", href: "/services" },
  { name: "Nos réalisations", href: "/projects" },
  { name: "Actualités", href: "/news" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="wb-footer">
      <div className="wb-footer-container wb-footer-grid">
        {/* Colonne 1 : Présentation & Identification légale */}
        <div className="wb-footer-brand">
          <Link href="/" aria-label="WB Mining Services SARL - Accueil">
            <Image
              src="/logo/wb-mining-services.jpeg"
              alt="WB Mining Services SARL"
              width={180}
              height={60}
              className="wb-footer-logo"
            />
          </Link>
          <p className="wb-footer-desc">
            Entreprise congolaise multiservices — WB MINING SERVICES SARL
            accompagne les entreprises minières, industrielles et
            commerciales, les institutions, les organisations, les
            entrepreneurs et les particuliers.
          </p>

          <div className="wb-footer-legal-box">
            <div className="wb-footer-legal-title">
              <ShieldCheck size={16} />
              <span>Identification légale</span>
            </div>
            <ul className="wb-footer-legal-list">
              <li>
                <strong>ID NAT :</strong> 14-C3200-N18399Y
              </li>
              <li>
                <strong>RCCM :</strong> CD/KWZ/RCCM/26-B-01100
              </li>
              <li>
                <strong>NIF :</strong> A2663118L
              </li>
            </ul>
          </div>
        </div>

        {/* Colonne 2 : Navigation */}
        <div className="wb-footer-col">
          <h3>Navigation</h3>
          <ul className="wb-footer-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne 3 : Accès rapide */}
        <div className="wb-footer-col">
          <h3>Accès rapide</h3>
          <ul className="wb-footer-links">
            <li>
              <Link href="/services">Nos 12 domaines d'intervention</Link>
            </li>
            <li>
              <Link href="/about#valeurs-piliers">Nos valeurs PILIERS</Link>
            </li>
            <li>
              <Link href="/news#parcours-vi-ca">Parcours VI & CA</Link>
            </li>
            <li>
              <Link href="/contact?type=devis">Demander un devis</Link>
            </li>
          </ul>
        </div>

        {/* Colonne 4 : Contact officiel */}
        <div className="wb-footer-col">
          <h3>Nous contacter</h3>
          <ul className="wb-footer-contact">
            <li>
              <MapPin size={17} />
              <span>Kolwezi, Lualaba — République Démocratique du Congo</span>
            </li>
            <li>
              <Phone size={17} />
              <a href="tel:+243811203384">
                <strong>Appel :</strong> +243 811 203 384
              </a>
            </li>
            <li>
              <MessageCircle size={17} />
              <a
                href="https://wa.me/243979380002"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>WhatsApp :</strong> +243 979 380 002
              </a>
            </li>
            <li>
              <Mail size={17} />
              <a href="mailto:contact@wbminingservices.com">
                contact@wbminingservices.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bande inférieure */}
      <div className="wb-footer-bottom">
        <div className="wb-footer-container wb-footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} WB MINING SERVICES SARL. Tous droits
            réservés.
          </span>
          <span>
            ID NAT : 14-C3200-N18399Y • RCCM : CD/KWZ/RCCM/26-B-01100 • NIF :
            A2663118L
          </span>
        </div>
      </div>
    </footer>
  );
}