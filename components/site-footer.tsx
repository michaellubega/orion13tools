export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <a className="footer-brand" href="/">Orion13 Technologies</a>
          <p>Practical software. Thoughtful engineering. Built in Uganda for a connected world.</p>
        </div>
        <div className="footer-links">
          <a href="mailto:contact@orion13.us">Contact</a>
          <a href="tel:+256758141994">Call us</a>
          <a href="/sitemap.html">Sitemap</a>
          <a href="/">Main website</a>
        </div>
        <small>© {new Date().getFullYear()} Orion13 Technologies. All rights reserved.</small>
      </div>
    </footer>
  );
}
