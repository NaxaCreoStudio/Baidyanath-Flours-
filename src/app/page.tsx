import { ArrowDownRight, ArrowUpRight, Menu } from "lucide-react";

const products = [
  {
    number: "01",
    name: "Atta",
    descriptor: "For the everyday ritual",
    tone: "wheat",
    note: "A familiar foundation for everyday cooking.",
  },
  {
    number: "02",
    name: "Besan",
    descriptor: "For recipes with character",
    tone: "gold",
    note: "A versatile pantry staple for savoury and sweet recipes.",
  },
  {
    number: "03",
    name: "Maida",
    descriptor: "For lighter creations",
    tone: "cream",
    note: "A kitchen essential for a range of baking and cooking.",
  },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span>BAIDYANATH FLOURS</span>
        <span className="announcement-right">A pantry, thoughtfully considered <span>✳</span></span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Baidyanath Flours home">
          <span className="mark">B<span>✳</span></span>
          <span className="wordmark-text">BAIDYANATH<small>F L O U R S</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#range">Our range</a>
          <a href="#approach">Our approach</a>
          <a href="#contact">Get in touch</a>
        </nav>
        <a className="header-cta" href="#contact">Start an enquiry <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" aria-label="Menu"><Menu size={22} /></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE EVERYDAY, ELEVATED</div>
          <h1>Good food<br />begins <em>with</em><br /><span>good flour.</span></h1>
          <p className="hero-description">
            The quiet beginning of countless recipes. Explore the Baidyanath Flours range,
            made for the everyday rhythm of the kitchen.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#range">Explore the range <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#approach">Discover our approach <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-footnote"><span>01 / 03</span><span>ATT A · BESAN · MAIDA</span></div>
        </div>

        <div className="hero-art" aria-label="Abstract flour-inspired product artwork">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="sun-disc" />
          <div className="grain grain-a" />
          <div className="grain grain-b" />
          <div className="grain grain-c" />
          <div className="hero-plinth" />
          <div className="concept-pack">
            <div className="pack-top">BAIDYANATH <span>✳</span></div>
            <div className="pack-middle"><small>THE EVERYDAY COLLECTION</small><strong>ATTA</strong><i>Whole wheat flour</i></div>
            <div className="pack-bottom">A KITCHEN ESSENTIAL <span>01</span></div>
          </div>
          <div className="art-caption"><span>FORM STUDY / 001</span><span>THE GRAIN SERIES</span></div>
          <div className="art-side-note">A STUDY IN<br />SIMPLICITY</div>
        </div>
        <div className="hero-vertical">BAIDYANATH FLOURS — EVERYDAY ESSENTIALS</div>
      </section>

      <section className="ticker" aria-label="Product range">
        <div>ATTA <span>✳</span> BESAN <span>✳</span> MAIDA <span>✳</span> MADE FOR THE EVERYDAY <span>✳</span> ATTA <span>✳</span> BESAN <span>✳</span> MAIDA <span>✳</span></div>
      </section>

      <section className="intro-section" id="approach">
        <div className="section-kicker">01 — THE FOUNDATION</div>
        <div>
          <p className="intro-statement">Some of the best things in life begin with <em>the simplest ingredients.</em></p>
          <div className="intro-bottom"><span>THOUGHTFUL INGREDIENTS. EVERYDAY POSSIBILITIES.</span><p>From the first knead to the final serving, flour is part of the moments that bring people together. Baidyanath Flours brings three familiar kitchen essentials into one considered range.</p></div>
        </div>
      </section>

      <section className="range-section" id="range">
        <div className="range-heading">
          <div><div className="section-kicker">02 — THE COLLECTION</div><h2>Meet the <em>essentials.</em></h2></div>
          <p>Three versatile staples.<br />A world of possibilities.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className={`product-card ${product.tone}`} key={product.number}>
              <div className="product-visual">
                <span className="product-index">{product.number} / 03</span>
                <div className="mini-pack">
                  <div className="mini-brand">BAIDYANATH <span>✳</span></div>
                  <div className="mini-name">{product.name.toUpperCase()}</div>
                  <div className="mini-rule" />
                  <div className="mini-sub">THE EVERYDAY<br />COLLECTION</div>
                  <div className="mini-weight">PRODUCT CONCEPT</div>
                </div>
                <span className="visual-caption">PRODUCT STUDY</span>
              </div>
              <div className="product-info">
                <div><span className="product-descriptor">{product.descriptor}</span><h3>{product.name}</h3></div>
                <span className="round-arrow"><ArrowUpRight size={19} /></span>
              </div>
              <p className="product-note">{product.note}</p>
            </article>
          ))}
        </div>
        <p className="concept-disclaimer">Packaging visuals are design concepts, not approved retail packaging. Product specifications and claims will be added after confirmation.</p>
      </section>

      <section className="closing" id="contact">
        <div className="section-kicker">03 — THE NEXT STEP</div>
        <div className="closing-content">
          <h2>Let’s make<br /><em>something good.</em></h2>
          <p>For product enquiries, distribution conversations or more information about the range, get in touch.</p>
          <a className="button-light" href="mailto:hello@baidyanathflours.example">Start a conversation <ArrowUpRight size={17} /></a>
        </div>
        <div className="closing-stamp">GOOD THINGS<br />START HERE <span>✳</span></div>
      </section>

      <footer className="footer">
        <a className="footer-brand" href="#">BAIDYANATH <span>✳</span> FLOURS</a>
        <span>© {new Date().getFullYear()} BAIDYANATH FLOURS</span>
        <span>DESIGNED WITH INTENT BY <b>NAXACREO STUDIO</b></span>
      </footer>
    </main>
  );
}
