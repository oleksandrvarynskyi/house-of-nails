"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./Header.module.css";

import { assetPath } from "@/utils/assetPath";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Team", href: "#team" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          href="#home"
          className={styles.logo}
          onClick={() => setIsOpen(false)}
        >
          <img
            src={assetPath("/images/brand/logo.webp")}
            alt="House of Nails Boutique"
            className={styles.logoImage}
          />
        </a>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${styles.navigation} ${
            isOpen ? styles.navigationOpen : ""
          }`}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.navLink}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href="#contact"
            className={styles.bookingButton}
            onClick={() => setIsOpen(false)}
          >
            Book Now
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </a>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="main-navigation"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
    </header>
  );
}
