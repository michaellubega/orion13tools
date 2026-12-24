import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="footer-brand" href="/">Orion13 Technologies</Link>
          <p className="footer-copy">© {new Date().getFullYear()} Orion13 Technologies. All rights reserved.</p>
        </div>
        <div className="footer-links">
          <a href="mailto:contact@orion13.us">CONTACT</a>
          <a href="tel:+256758141994">CALL US</a>
          <Link href="/sitemap.html">SITEMAP</Link>
          <Link href="/">BACK TO TOP ↑</Link>
        </div>
      </div>
    </footer>
  );
}
