import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Orion13 Tools home">
          <span className="brand-mark" aria-hidden="true">O</span>
          <span>orion<span className="brand-accent">13</span> tools</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/tools">All tools</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#about">About</Link>
        </nav>
        <Link className="header-cta" href="/tools">Explore tools <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
