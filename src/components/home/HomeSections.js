import { Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBolt,
  faCheck,
  faLayerGroup,
  faMobileScreenButton,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import Reveal from "../../motion/Reveal";

import showcaseImage from "../images/pexels-ron-lach-10638069.webp";
import galleryWorkspace from "../images/pexels-sejio402-6477212.webp";
import galleryEngineering from "../images/pexels-thisisengineering-3861951.webp";

// Lightgallery (JS + CSS) is split into its own chunk and loaded after paint.
const LightboxGallery = lazy(() => import("../LightboxGallery"));

const PUBLIC_URL = process.env.PUBLIC_URL || "";
const HERO_IMAGE_BASE = `${PUBLIC_URL}/media/hero-collaboration`;
const HERO_IMAGE_SRCSET = [
  `${HERO_IMAGE_BASE}-480.webp 480w`,
  `${HERO_IMAGE_BASE}-960.webp 960w`,
  `${HERO_IMAGE_BASE}-1578.webp 1578w`,
].join(", ");
const HERO_IMAGE_SIZES = "(max-width: 900px) 90vw, 520px";

const metrics = [
  { value: "99.9%", label: "Uptime by default" },
  { value: "2.4×", label: "Faster page loads" },
  { value: "24/7", label: "Support when you need it" },
  { value: "100%", label: "Responsive layouts" },
];

const features = [
  {
    icon: faLayerGroup,
    title: "Designed for clarity",
    copy: "A calm, structured layout that puts the important things first and keeps every section easy to scan.",
  },
  {
    icon: faMobileScreenButton,
    title: "Responsive by default",
    copy: "Layouts that adapt cleanly from small screens to wide desktops without losing hierarchy or rhythm.",
  },
  {
    icon: faShieldHalved,
    title: "Built to scale",
    copy: "A reliable React foundation with reusable patterns, ready for the pages and features that come next.",
  },
];

const testimonials = [
  {
    initials: "AM",
    name: "Alex Morgan",
    role: "Product Lead",
    quote:
      "The new direction feels calm and confident. It finally gives the content room to breathe.",
  },
  {
    initials: "JR",
    name: "Jamie Rivera",
    role: "Creative Director",
    quote:
      "A much clearer story from the first screen. The structure makes every next step obvious.",
  },
  {
    initials: "PS",
    name: "Priya Shah",
    role: "Founder, Studio North",
    quote:
      "Everything feels intentional — fast to scan, easy to navigate, and genuinely pleasant to use.",
  },
];

const galleryPreview = [
  { image: `${HERO_IMAGE_BASE}-1578.webp`, label: "Collaboration" },
  { image: galleryWorkspace, label: "Workspace" },
  { image: galleryEngineering, label: "Engineering" },
  { image: showcaseImage, label: "Studio" },
];

const HomeContent = () => {
  return (
    <>
      {/* Hero */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy-wrap">
            <Reveal as="span" className="eyebrow-pill" y={12}>
              <span className="eyebrow-dot" aria-hidden="true" />
              A modern React experience
            </Reveal>
            <Reveal as="h1" delay={60}>
              Build a faster,
              <br />
              <span className="accent">clearer</span> web presence.
            </Reveal>
            <Reveal as="p" className="home-hero-copy" delay={120}>
              A clean, responsive foundation for the next version of your site
              — thoughtful structure, confident typography, and room to grow.
            </Reveal>

            <Reveal as="div" className="home-hero-actions" delay={180}>
              <Link to="/about" className="btn btn-primary">
                Explore the site
                <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
              </Link>
              <Link to="/contact-us" className="btn btn-secondary">
                Get in touch
              </Link>
            </Reveal>

            <Reveal as="div" className="hero-trust" delay={240}>
              <span>
                <FontAwesomeIcon icon={faCheck} />
                Built with React
              </span>
              <span className="dot-sep" aria-hidden="true" />
              <span>Responsive by default</span>
              <span className="dot-sep" aria-hidden="true" />
              <span>Accessible</span>
            </Reveal>
          </div>

          <Reveal className="hero-visual" delay={120} y={18}>
            <div className="hero-glow" aria-hidden="true" />
            <div className="browser-card">
              <div className="browser-topbar" aria-hidden="true">
                <span className="browser-dot" />
                <span className="browser-dot" />
                <span className="browser-dot" />
                <span className="browser-address">newreactsite.com</span>
              </div>
              <div className="browser-screen">
                <img
                  src={`${HERO_IMAGE_BASE}-960.webp`}
                  srcSet={HERO_IMAGE_SRCSET}
                  sizes={HERO_IMAGE_SIZES}
                  width="1578"
                  height="1080"
                  fetchPriority="high"
                  decoding="async"
                  alt="Team collaborating on a new web experience"
                />
                <div className="browser-caption">
                  <div className="kicker">A considered foundation</div>
                  <div className="title">
                    Designed for clarity at every step.
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-stat">
              <div className="label">Performance</div>
              <div className="value">
                2.4× <span>faster</span>
              </div>
              <div className="bar">
                <i />
              </div>
            </div>

            <div className="floating-badge">
              <span aria-hidden="true">●</span> Ready to scale
            </div>
          </Reveal>
        </div>
      </section>

      {/* Metrics */}
      <section className="metrics-strip" aria-label="Key highlights">
        <div className="container metrics-grid">
          {metrics.map(({ value, label }, index) => (
            <Reveal
              className="metric"
              key={label}
              delay={index * 60}
              y={10}
            >
              <div className="metric-value">{value}</div>
              <div className="metric-label">{label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="section section-surface">
        <div className="container">
          <Reveal className="section-heading center" y={14}>
            <span className="section-kicker">What you get</span>
            <h2>Everything you need to launch with confidence.</h2>
            <p>
              A focused set of building blocks that keep the experience fast,
              consistent, and easy to extend.
            </p>
          </Reveal>

          <div className="feature-grid">
            {features.map(({ icon, title, copy }, index) => (
              <Reveal
                as="article"
                className="feature-card"
                key={title}
                delay={index * 60}
                y={14}
              >
                <div className="feature-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={icon} />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="section">
        <Reveal className="container showcase-grid" y={16}>
          <div className="showcase-visual">
            <div className="showcase-image">
              <img
                src={showcaseImage}
                loading="lazy"
                decoding="async"
                alt="Creative team working together in a bright studio"
              />
            </div>
            <div className="showcase-chip">
              <div className="chip-icon" aria-hidden="true">
                <FontAwesomeIcon icon={faCheck} />
              </div>
              <div>
                <div className="t">Ready for handoff</div>
                <div className="v">Clean, documented, maintainable</div>
              </div>
            </div>
          </div>

          <div className="showcase-copy">
            <span className="section-kicker">A better foundation</span>
            <h2>Designed to stay out of the way.</h2>
            <p>
              Less noise, more clarity. Every decision is made to help visitors
              understand the story and take the next step.
            </p>

            <ul className="check-list">
              <li>
                <span className="check" aria-hidden="true">
                  <FontAwesomeIcon icon={faCheck} />
                </span>
                A clear visual hierarchy from the first screen onward
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  <FontAwesomeIcon icon={faCheck} />
                </span>
                Consistent spacing, type, and color across the experience
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  <FontAwesomeIcon icon={faCheck} />
                </span>
                Fast, accessible interactions that feel considered
              </li>
            </ul>

            <Link to="/about" className="btn btn-primary">
              Learn more
              <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Testimonials */}
      <section className="section section-surface">
        <div className="container">
          <Reveal className="section-heading center" y={14}>
            <span className="section-kicker">Testimonials</span>
            <h2>Loved by teams who care about the details.</h2>
            <p>
              Short placeholder quotes for the concept — easy to swap for real
              client stories later.
            </p>
          </Reveal>

          <div className="testimonial-grid">
            {testimonials.map(({ initials, name, role, quote }, index) => (
              <Reveal
                as="article"
                className="testimonial-card"
                key={name}
                delay={index * 60}
                y={14}
              >
                <div className="stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <p className="quote">“{quote}”</p>
                <div className="person">
                  <span className="person-avatar" aria-hidden="true">
                    {initials}
                  </span>
                  <div>
                    <div className="person-name">{name}</div>
                    <div className="person-role">{role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="testimonials-more">
            <Link to="/testimonials" className="text-link">
              Read all reviews
              <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="section">
        <div className="container">
          <Reveal className="gallery-section-head" y={14}>
            <div>
              <span className="section-kicker">Selected work</span>
              <h2>A look at the work.</h2>
            </div>
            <Link to="/gallery" className="text-link">
              View gallery
              <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
            </Link>
          </Reveal>

          {(() => {
            const previewAnchors = galleryPreview.map(
              ({ image, label }, index) => (
                <Reveal
                  as="a"
                  href={image}
                  data-src={image}
                  target="_blank"
                  rel="noreferrer"
                  className="gallery-preview-item"
                  key={label}
                  delay={index * 60}
                  y={14}
                  scale={0.98}
                  aria-label={`View ${label} in the lightbox`}
                >
                  <img
                    src={image}
                    loading="lazy"
                    decoding="async"
                    alt={label}
                  />
                  <span className="gallery-preview-tag">{label}</span>
                </Reveal>
              ),
            );

            return (
              <Suspense
                fallback={
                  <div className="gallery-preview-grid">{previewAnchors}</div>
                }
              >
                <LightboxGallery elementClassNames="gallery-preview-grid">
                  {previewAnchors}
                </LightboxGallery>
              </Suspense>
            );
          })()}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-wrap">
        <div className="container">
          <Reveal className="cta-card" y={16}>
            <div className="cta-copy">
              <div className="kicker">Start the next chapter</div>
              <h2>Ready to build something better?</h2>
              <p>
                Bring the new direction to the rest of the site, one considered
                page at a time.
              </p>
            </div>
            <div className="cta-actions">
              <Link to="/contact-us" className="btn btn-light">
                Get in touch
                <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
              </Link>
              <Link to="/gallery" className="btn btn-outline-light">
                <FontAwesomeIcon icon={faBolt} />
                View gallery
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default HomeContent;
