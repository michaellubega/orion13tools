import Link from "next/link";
import ToolFinder from "@/components/tool-finder";
import { categories } from "@/lib/catalog";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <h1>Small tasks.<br /><span>Sorted.</span></h1>
          <p className="hero-copy">Free online tools that make everyday work easier. No account, no fuss — just useful results.</p>
          <div className="hero-actions">
            <Link className="primary-button" href="#tools">Find a tool <span aria-hidden="true">↗</span></Link>
            <a className="secondary-button" href="#categories">Explore categories</a>
          </div>
        </div>
      </section>


      <div className="page-content">
        <section className="category-section" id="categories">
          <div className="section-heading">
            <div><span className="eyebrow">BROWSE BY NEED</span><h2>What are you working on?</h2><p>Choose a category and find a shortcut to your next result.</p></div>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link className="category-card" href="/tools" key={category.name}>
                <span className="category-icon" aria-hidden="true">{category.icon}</span>
                <span className="category-info"><strong>{category.name}</strong><small>{category.description}</small></span>
                <span className="category-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>
        <ToolFinder />
        <section className="about-band" id="about">
          <div className="about-mark" aria-hidden="true">✳</div>
          <div><span className="eyebrow">OUR PROMISE</span><h2>Get in, get it done, get on with your day.</h2><p>Orion13 Tools is being built around one idea: everyday digital tasks should be quick, straightforward and accessible to everyone.</p></div>
          <Link className="about-link" href="/tools">See what’s coming <span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </>
  );
}
