"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/about" },
  { name: "Nos services", href: "/services" },
  { name: "Nos réalisations", href: "/projects" },
  { name: "Actualités", href: "/news" },
];

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link
          href="/"
          className="brand"
          aria-label="WB Mining Services - Accueil"
          onClick={closeMenu}
        >
          <Image
            src="/logo/wb-mining-services.jpeg"
            alt="WB Mining Services"
            width={190}
            height={64}
            priority
            className="logo"
          />
        </Link>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          aria-controls="navigation-principale"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <div className={`nav-menu${isOpen ? " is-open" : ""}`}>
          <nav
            id="navigation-principale"
            className="nav-links"
            aria-label="Navigation principale"
          >
            {navLinks.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={index === 0 ? "active" : ""}
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="nav-cta">
            <Link
              href="/contact?type=devis"
              className="nav-devis-btn"
              onClick={closeMenu}
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
