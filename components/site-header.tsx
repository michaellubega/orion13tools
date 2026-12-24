import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Orion13 Technologies home">
          <span className="brand-mark" aria-hidden="true">O</span>
          <span>Orion13 Technologies</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="/services/">Services</a>
          <a href="/projects/">Projects</a>
          <Link href="/">Free tools</Link><Link href="/tools/">All tools</Link>
          <a href="/#about">About</a>
          <a href="/#faqs">FAQs</a>
        </nav>
        <a className="header-cta" href="/#quote">Request a quote <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
