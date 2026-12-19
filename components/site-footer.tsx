import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="footer-brand" href="/">orion<span>13</span> tools</Link>
          <p>Useful little tools. No unnecessary steps.</p>
        </div>
        <div className="footer-links">
          <Link href="/tools">All tools</Link>
          <a href="mailto:hello@orion13.us">Contact</a>
          <span>Privacy-first by design</span>
        </div>
        <small>© {new Date().getFullYear()} Orion13 Tools</small>
      </div>
    </footer>
  );
}
