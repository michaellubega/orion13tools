"use client";

import Link from "next/link";
import { useState } from "react";

const menus = [
  { label: "Services", href: "/services/", title: "WHAT WE BUILD", items: [
    ["Mobile applications", "Android & iOS apps for business and education", "/services/#mobile-apps"],
    ["Web platforms", "Websites, portals, dashboards and PWAs", "/services/#web-platforms"],
    ["Desktop software", "Windows, macOS and Linux applications", "/services/#desktop-software"],
    ["AI & automation", "Chatbots and intelligent workflows", "/services/#ai-automation"],
  ]},
  { label: "Projects", href: "/projects/", title: "SELECTED WORK", items: [
    ["SchoolNet", "School management platform", "/projects/#schoolnet"],
    ["LiveLearn", "Live online science classrooms", "/projects/#livelearn"],
    ["Orion13 Tools", "Free browser-based utilities", "/tools/"],
    ["ChazaApp", "Nearby businesses, products and services", "/projects/#chaza"],
  ]},
  { label: "Free Tools", href: "/tools/", title: "ORION13 TOOLS", items: [
    ["Document tools", "PDF and document utilities", "/tools/"],
    ["Image tools", "Compress and convert images", "/tools/"],
    ["Calculators", "Quick everyday calculations", "/tools/"],
    ["Text & developer tools", "Formatting and productivity helpers", "/tools/"],
  ]},
  { label: "About", href: "/#about", title: "ABOUT ORION13", items: [
    ["Our company", "Software for businesses, schools and institutions", "/#about"],
  ]},
  { label: "FAQs", href: "/#faqs", title: "QUICK ANSWERS", items: [
    ["What does Orion13 do?", "Our software and engineering services", "/#faqs"],
    ["Where do we operate?", "Uganda and across East Africa", "/#faqs"],
    ["How do I request a quote?", "Start a project conversation", "/#faqs"],
  ]},
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const close = () => { setMenuOpen(false); setActive(null); };
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Orion13 Technologies home" onClick={close}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">Orion13 Technologies</span><span className="brand-region">UG · EA</span>
        </Link>
        <nav id="main-nav" className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
          {menus.map((menu) => (
            <div className={`main-nav-item ${active === menu.label ? "is-submenu-open" : ""}`} key={menu.label}>
              <Link href={menu.href} aria-haspopup="true" aria-expanded={active === menu.label}
                onClick={(event) => { if (window.matchMedia("(max-width: 1000px)").matches) { event.preventDefault(); setActive(active === menu.label ? null : menu.label); } }}>
                {menu.label} <span className="nav-chevron">⌄</span>
              </Link>
              <div className="nav-preview">
                <span className="nav-preview-label">{menu.title}</span>
                {menu.items.map(([title, description, href]) => (
                  <Link href={href} key={title} onClick={close}><b>{title}</b><small>{description}</small></Link>
                ))}
                <Link className="nav-preview-all" href={menu.href} onClick={close}>Explore {menu.label.toLowerCase()} ↗</Link>
              </div>
            </div>
          ))}
        </nav>
        <Link className="header-cta" href="/#quote">Request a quote <span aria-hidden="true">↗</span></Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => { setMenuOpen(!menuOpen); setActive(null); }}>
          {menuOpen ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
