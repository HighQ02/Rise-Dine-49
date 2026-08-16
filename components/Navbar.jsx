"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Меню", href: "/menu" },
  { label: "О нас", href: "/#about" },
  { label: "Атмосфера", href: "/#atmosphere" },
  { label: "Контакты", href: "/#location" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="container nav-wrap">
        <Link href="/" className="brand">
          <span className="brand-mark">49</span>
          <span className="brand-copy">
            Rise & Dine<small>КОФЕ • ЕДА • MOOD</small>
          </span>
        </Link>

        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <a className="nav-cta" href="#" target="_blank" rel="noreferrer">
          Instagram ↗
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="mobile-panel">
          <div className="container">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              className="btn-sketch primary"
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
